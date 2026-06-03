// security-scan-ingest — receives scan snapshots from CI (GitHub Actions)
// and persists them with a diff vs the previous snapshot. Auth: shared secret
// header `X-Ingest-Secret` matching the `SECURITY_SCAN_INGEST_SECRET` env var.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-ingest-secret",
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

function normalizeSeverity(s: unknown): Severity {
  const v = String(s ?? "info").toLowerCase();
  if (v === "warning") return "warn";
  if (v === "medium") return "warn";
  if (SEVERITY_ORDER.includes(v as Severity)) return v as Severity;
  return "info";
}

function fingerprint(f: Finding): string {
  return `${f.scanner}::${f.id}`;
}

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
      : list.map((f) => `- **[${f.severity.toUpperCase()}]** \`${f.scanner}/${f.id}\` — ${f.name}`).join("\n");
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

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  // --- Shared-secret auth (this endpoint is called by CI, not by users) ---
  const expected = Deno.env.get("SECURITY_SCAN_INGEST_SECRET") ?? "";
  const provided = req.headers.get("X-Ingest-Secret") ?? "";
  if (!expected || provided.length < 16 || provided !== expected) {
    return json({ error: "unauthorized" }, 401);
  }

  let payload: ScanPayload;
  try { payload = await req.json(); } catch { return json({ error: "invalid_json" }, 400); }

  // --- Validate findings shape (defensive) ---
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
      id,
      scanner,
      name,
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

  // --- Compute diff vs the most recent snapshot from the same scanner ---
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

  // --- Insert the snapshot ---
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

  // --- Auto-create a memory draft when something changed ---
  let draftId: string | null = null;
  if (added.length > 0 || removed.length > 0) {
    const reason = `Scan ${scan.id}: +${added.length} new, -${removed.length} removed, ${persisted.length} persisted`;
    const { data: draft, error: draftErr } = await supabase
      .from("security_memory_drafts")
      .insert({
        scan_id: scan.id,
        reason,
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
    if (draftErr) console.error("draft insert failed", draftErr);
    draftId = draft?.id ?? null;
  }

  return json({
    ok: true,
    scan_id: scan.id,
    total: findings.length,
    diff: { added: added.length, removed: removed.length, persisted: persisted.length },
    draft_id: draftId,
  });
});
