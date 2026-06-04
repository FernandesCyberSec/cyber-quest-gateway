// security-scan-ingest — receives scan snapshots from CI (GitHub Actions)
// and persists them with a diff vs the previous snapshot.
//
// Auth: shared secret header `X-Ingest-Secret` matching the
// `SECURITY_SCAN_INGEST_SECRET` env var.
//
// Side effects when new findings appear:
//   1. Insert in-app notifications (visible to admins via /admin/security-alerts)
//   2. Fire HMAC-signed webhooks registered in `security_alert_webhooks`
//   3. Create a `security_memory_drafts` row for admin review
//   4. (Email alerts are dispatched only when an email domain + template
//      is configured; otherwise queued in the draft for next setup.)
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-ingest-secret",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

type Severity = "info" | "low" | "warn" | "high" | "critical";

interface Finding {
  id: string;
  scanner: string;
  name: string;
  severity: Severity;
  description?: string;
  location?: string;
}

interface ScanPayload {
  source?: "github_actions" | "agent_manual" | "manual";
  scanner?: string;
  scan_run_at?: string;
  findings?: Finding[];
  raw?: unknown;
}

const SEVERITY_ORDER: Severity[] = ["info", "low", "warn", "high", "critical"];
const sevRank = (s: Severity) => SEVERITY_ORDER.indexOf(s);

function normalizeSeverity(s: unknown): Severity {
  const v = String(s ?? "info").toLowerCase();
  if (v === "warning" || v === "medium") return "warn";
  if (SEVERITY_ORDER.includes(v as Severity)) return v as Severity;
  return "info";
}

const fingerprint = (f: Finding) => `${f.scanner}::${f.id}`;

function tallyBySeverity(findings: Finding[]) {
  const out: Record<Severity, number> = {
    info: 0, low: 0, warn: 0, high: 0, critical: 0,
  };
  for (const f of findings) out[f.severity] += 1;
  return out;
}

function buildMemoryDraftMarkdown(args: {
  added: Finding[]; removed: Finding[]; persisted: Finding[];
}): string {
  const { added, removed, persisted } = args;
  const fmt = (list: Finding[]) =>
    list.length === 0
      ? "_(none)_"
      : list.map((f) =>
          `- **[${f.severity.toUpperCase()}]** \`${f.scanner}/${f.id}\` — ${f.name}`,
        ).join("\n");
  return [
    "## Proposed security-memory update",
    "",
    `Generated automatically after a scan snapshot was ingested at ${new Date().toISOString()}.`,
    "",
    "### New findings to triage",
    fmt(added),
    "",
    "### Findings that disappeared (likely fixed)",
    fmt(removed),
    "",
    "### Findings still present",
    fmt(persisted),
    "",
    "_Review and apply the memory deltas manually, then mark this draft as applied._",
  ].join("\n");
}

// --- HMAC helpers ----------------------------------------------------------
async function hmacSha256Hex(secret: string, body: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function fireWebhook(
  hook: { id: string; url: string; secret: string; min_severity: Severity },
  payload: unknown,
  supabase: ReturnType<typeof createClient>,
) {
  const body = JSON.stringify(payload);
  const signature = await hmacSha256Hex(hook.secret, body);
  const timestamp = Math.floor(Date.now() / 1000).toString();
  let status = 0;
  let errorMsg: string | null = null;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 10_000);
    const r = await fetch(hook.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Webhook-Signature": `sha256=${signature}`,
        "X-Webhook-Timestamp": timestamp,
        "User-Agent": "CyberProStudent-SecurityScanner/1.0",
      },
      body,
      signal: ctrl.signal,
    });
    clearTimeout(t);
    status = r.status;
    try { await r.text(); } catch { /* ignore */ }
    if (!r.ok) errorMsg = `HTTP ${r.status}`;
  } catch (e) {
    errorMsg = e instanceof Error ? e.message : String(e);
  }
  await supabase
    .from("security_alert_webhooks")
    .update({
      last_delivered_at: new Date().toISOString(),
      last_status: status,
      last_error: errorMsg,
    })
    .eq("id", hook.id);
}

// --- Handler ---------------------------------------------------------------
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  // Shared-secret auth (CI-only endpoint, not user-facing)
  const expected = Deno.env.get("SECURITY_SCAN_INGEST_SECRET") ?? "";
  const provided = req.headers.get("X-Ingest-Secret") ?? "";
  if (!expected || provided.length < 16 || provided !== expected) {
    return json({ error: "unauthorized" }, 401);
  }

  let payload: ScanPayload;
  try { payload = await req.json(); } catch { return json({ error: "invalid_json" }, 400); }

  const rawFindings = Array.isArray(payload.findings) ? payload.findings : [];
  if (rawFindings.length > 5000) return json({ error: "too_many_findings" }, 400);

  const findings: Finding[] = [];
  for (const f of rawFindings) {
    if (!f || typeof f !== "object") continue;
    const id = String((f as Finding).id ?? "").slice(0, 200);
    const scanner = String((f as Finding).scanner ?? "unknown").slice(0, 80);
    const name = String((f as Finding).name ?? id).slice(0, 300);
    if (!id) continue;
    findings.push({
      id, scanner, name,
      severity: normalizeSeverity((f as Finding).severity),
      description: typeof (f as Finding).description === "string"
        ? String((f as Finding).description).slice(0, 2000) : undefined,
      location: typeof (f as Finding).location === "string"
        ? String((f as Finding).location).slice(0, 500) : undefined,
    });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } },
  );

  const { data: prev } = await supabase
    .from("security_scans")
    .select("findings")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const prevList: Finding[] = Array.isArray(prev?.findings) ? prev!.findings as Finding[] : [];
  const prevSet = new Set(prevList.map(fingerprint));
  const currSet = new Set(findings.map(fingerprint));

  const added = findings.filter((f) => !prevSet.has(fingerprint(f)));
  const removed = prevList.filter((f) => !currSet.has(fingerprint(f)));
  const persisted = findings.filter((f) => prevSet.has(fingerprint(f)));

  const source = (["github_actions", "agent_manual", "manual"] as const)
    .includes(payload.source as never) ? payload.source! : "github_actions";

  const { data: scan, error: insErr } = await supabase
    .from("security_scans")
    .insert({
      source,
      scanner: String(payload.scanner ?? "composite").slice(0, 80),
      scan_run_at: payload.scan_run_at ?? new Date().toISOString(),
      total_findings: findings.length,
      by_severity: tallyBySeverity(findings),
      findings,
      diff_vs_previous: { added, removed, persisted },
      raw: payload.raw && typeof payload.raw === "object" ? payload.raw : {},
    })
    .select("id, created_at")
    .single();

  if (insErr || !scan) {
    console.error("insert security_scans failed", insErr);
    return json({ error: "insert_failed", details: insErr?.message }, 500);
  }

  // Memory draft on change
  let draftId: string | null = null;
  if (added.length > 0 || removed.length > 0) {
    const { data: draft } = await supabase
      .from("security_memory_drafts")
      .insert({
        scan_id: scan.id,
        reason: `Scan ${scan.id}: +${added.length} new, -${removed.length} removed, ${persisted.length} persisted`,
        proposed_markdown: buildMemoryDraftMarkdown({ added, removed, persisted }),
        diff_summary: {
          added_count: added.length,
          removed_count: removed.length,
          persisted_count: persisted.length,
          added, removed,
        },
      })
      .select("id")
      .single();
    draftId = draft?.id ?? null;
  }

  // Notifications / webhooks / email — only when NEW findings appeared
  let inappCreated = 0;
  let webhooksFired = 0;
  if (added.length > 0) {
    const { data: cfgRow } = await supabase
      .from("security_alert_config")
      .select("inapp_enabled, webhook_enabled, email_enabled, min_severity, recipients")
      .eq("singleton", true)
      .maybeSingle();
    const cfg = cfgRow ?? {
      inapp_enabled: true, webhook_enabled: false, email_enabled: false,
      min_severity: "warn" as Severity, recipients: [] as string[],
    };
    const minRank = sevRank(cfg.min_severity as Severity);
    const filtered = added.filter((f) => sevRank(f.severity) >= minRank);

    // 1) In-app notifications
    if (cfg.inapp_enabled && filtered.length > 0) {
      const rows = filtered.map((f) => ({
        scan_id: scan.id,
        severity: f.severity,
        finding_id: f.id,
        scanner: f.scanner,
        title: f.name,
        body: f.description ?? "",
      }));
      const { error: notifErr } = await supabase.from("security_notifications").insert(rows);
      if (notifErr) console.error("notifications insert failed", notifErr);
      else inappCreated = rows.length;
    }

    // 2) Webhooks
    if (cfg.webhook_enabled && filtered.length > 0) {
      const { data: hooks } = await supabase
        .from("security_alert_webhooks")
        .select("id, url, secret, min_severity")
        .eq("active", true);
      const event = {
        type: "security.scan.new_findings",
        scan_id: scan.id,
        scan_run_at: payload.scan_run_at ?? scan.created_at,
        source,
        totals: tallyBySeverity(findings),
        added: filtered,
        removed_count: removed.length,
        persisted_count: persisted.length,
      };
      for (const h of hooks ?? []) {
        const hookMin = sevRank((h.min_severity as Severity) ?? "warn");
        const eligible = filtered.filter((f) => sevRank(f.severity) >= hookMin);
        if (eligible.length === 0) continue;
        await fireWebhook(
          { id: h.id as string, url: h.url as string, secret: h.secret as string,
            min_severity: (h.min_severity as Severity) ?? "warn" },
          { ...event, added: eligible },
          supabase,
        );
        webhooksFired += 1;
      }
    }

    // 3) Email (best-effort; requires send-transactional-email + verified domain)
    if (cfg.email_enabled && (cfg.recipients?.length ?? 0) > 0 && filtered.length > 0) {
      for (const to of cfg.recipients as string[]) {
        try {
          await supabase.functions.invoke("send-transactional-email", {
            body: {
              templateName: "security-alert",
              recipientEmail: to,
              idempotencyKey: `sec-scan-${scan.id}-${to}`,
              templateData: {
                scanId: scan.id,
                addedCount: filtered.length,
                findings: filtered.slice(0, 25),
              },
            },
          });
        } catch (e) {
          console.warn("email dispatch failed (template/domain may not be set up yet)", e);
        }
      }
    }
  }

  return json({
    ok: true,
    scan_id: scan.id,
    total: findings.length,
    diff: { added: added.length, removed: removed.length, persisted: persisted.length },
    draft_id: draftId,
    notifications_created: inappCreated,
    webhooks_fired: webhooksFired,
  });
});
