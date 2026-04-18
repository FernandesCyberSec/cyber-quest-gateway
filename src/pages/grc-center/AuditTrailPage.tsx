import { useEffect, useMemo, useState } from "react";
import { FileText, Search, Download, ShieldCheck, Cloud, Database, RefreshCw, Plus, Loader2 } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLang } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { downloadCsv, Pill } from "@/pages/osint-center/components/OsintSubPage";
import { supabase } from "@/integrations/supabase/client";
import { fetchAuditEvents, logAuditEvent, type AuditEventRow, type AuditOutcome } from "@/shared/lib/auditLog";

type Row = {
  ts: string;
  actor: string;
  action: string;
  target: string;
  outcome: AuditOutcome;
  ip: string;
};

const DEMO: Row[] = [
  { ts: "2026-04-18 10:42:18", actor: "ana.silva@org.pt",   action: "risk.update",       target: "R-014 Ransomware",      outcome: "success", ip: "10.20.4.21" },
  { ts: "2026-04-18 10:38:02", actor: "joao.costa@org.pt",  action: "control.evidence",  target: "ISO A.8.16 Monitoring", outcome: "success", ip: "10.20.4.55" },
  { ts: "2026-04-18 10:31:47", actor: "system",             action: "policy.published",  target: "Acceptable Use v3.2",   outcome: "success", ip: "127.0.0.1" },
  { ts: "2026-04-18 10:24:09", actor: "maria.lopes@org.pt", action: "user.login",        target: "GRC Portal",            outcome: "success", ip: "10.20.7.10" },
  { ts: "2026-04-18 10:22:55", actor: "unknown",            action: "user.login",        target: "GRC Portal",            outcome: "failure", ip: "203.0.113.45" },
  { ts: "2026-04-18 10:18:31", actor: "ana.silva@org.pt",   action: "report.export",     target: "Executive PDF",         outcome: "success", ip: "10.20.4.21" },
  { ts: "2026-04-18 09:55:12", actor: "rui.pinto@org.pt",   action: "bia.update",        target: "BU-Finance RTO=4h",     outcome: "success", ip: "10.20.5.12" },
  { ts: "2026-04-18 09:41:20", actor: "system",             action: "audit.snapshot",    target: "Quarterly Q2",          outcome: "success", ip: "127.0.0.1" },
  { ts: "2026-04-18 09:30:08", actor: "maria.lopes@org.pt", action: "permission.grant",  target: "auditor → read-only",   outcome: "warning", ip: "10.20.7.10" },
  { ts: "2026-04-17 18:11:44", actor: "joao.costa@org.pt",  action: "risk.create",       target: "R-019 Supply chain",    outcome: "success", ip: "10.20.4.55" },
];

const OUTCOMES: Array<AuditOutcome | "all"> = ["all", "success", "warning", "failure"];

function rowFromCloud(e: AuditEventRow): Row {
  return {
    ts: new Date(e.created_at).toISOString().replace("T", " ").slice(0, 19),
    actor: e.actor,
    action: e.action,
    target: e.target,
    outcome: e.outcome,
    ip: e.ip ?? "",
  };
}

export default function AuditTrailPage() {
  const { t } = useLang();
  const { toast } = useToast();
  const [q, setQ] = useState("");
  const [oc, setOc] = useState<AuditOutcome | "all">("all");
  const [mode, setMode] = useState<"demo" | "live">("demo");
  const [authed, setAuthed] = useState<boolean>(false);
  const [cloudRows, setCloudRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);
  const [logging, setLogging] = useState(false);

  // Track auth so we can enable Live mode only when signed in
  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
      setAuthed(!!session?.user);
    });
    supabase.auth.getSession().then(({ data }) => setAuthed(!!data.session?.user));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function loadCloud() {
    setLoading(true);
    try {
      const data = await fetchAuditEvents(500);
      setCloudRows(data.map(rowFromCloud));
    } catch (err) {
      toast({
        title: t("Erro a carregar audit trail", "Failed to load audit trail"),
        description: String((err as Error).message ?? err),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (mode === "live" && authed) loadCloud();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, authed]);

  async function logSample() {
    setLogging(true);
    try {
      await logAuditEvent({
        action: "audit.test_event",
        target: "Audit Trail page",
        outcome: "success",
        metadata: { source: "manual_button" },
      });
      toast({
        title: t("Evento registado", "Event logged"),
        description: t("Adicionado ao Audit Trail no Cloud.", "Added to the Audit Trail in Cloud."),
      });
      await loadCloud();
    } catch (err) {
      toast({
        title: t("Falha ao registar", "Failed to log"),
        description: String((err as Error).message ?? err),
        variant: "destructive",
      });
    } finally {
      setLogging(false);
    }
  }

  const source: Row[] = mode === "live" ? cloudRows : DEMO;

  const rows = useMemo(
    () =>
      source.filter(
        (e) =>
          (oc === "all" || e.outcome === oc) &&
          (!q ||
            e.actor.toLowerCase().includes(q.toLowerCase()) ||
            e.action.toLowerCase().includes(q.toLowerCase()) ||
            e.target.toLowerCase().includes(q.toLowerCase())),
      ),
    [source, q, oc],
  );

  return (
    <GrcShell>
      <LiveHeader centerName="GRC · Audit Trail" />
      <PageHeader toolKey="audit-trail"
        eyebrow="Reporting"
        title={t("Audit Trail", "Audit Trail")}
        description={t(
          "Registo de ações sobre riscos, controlos, políticas e exportações. Alterna entre dados de demonstração e eventos reais persistidos no Cloud.",
          "Record of actions over risks, controls, policies and exports. Toggle between demo data and real events persisted in Cloud.",
        )}
      />

      {/* Mode toggle */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center rounded-md border border-border bg-card/60 p-0.5" role="tablist" aria-label={t("Fonte de dados", "Data source")}>
          <button
            role="tab"
            aria-selected={mode === "demo"}
            onClick={() => setMode("demo")}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors ${
              mode === "demo" ? "bg-violet-500/15 text-violet-300" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Database className="h-3 w-3" /> {t("Demo", "Demo")}
          </button>
          <button
            role="tab"
            aria-selected={mode === "live"}
            onClick={() => setMode("live")}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors ${
              mode === "live" ? "bg-violet-500/15 text-violet-300" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Cloud className="h-3 w-3" /> {t("Cloud (real)", "Cloud (live)")}
          </button>
        </div>

        {mode === "live" && (
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="outline" onClick={loadCloud} disabled={loading || !authed}>
              {loading ? <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5 mr-1.5" />}
              {t("Recarregar", "Reload")}
            </Button>
            <Button size="sm" onClick={logSample} disabled={logging || !authed}>
              {logging ? <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" /> : <Plus className="h-3.5 w-3.5 mr-1.5" />}
              {t("Registar evento de teste", "Log test event")}
            </Button>
          </div>
        )}
      </div>

      {mode === "live" && !authed && (
        <div
          role="alert"
          className="mb-3 rounded-md border border-warning/30 bg-warning/5 px-3 py-2 text-[12px] font-mono text-warning"
        >
          {t(
            "Inicia sessão para ver e registar eventos reais. As políticas RLS garantem que cada utilizador só vê os seus próprios eventos (admins veem todos).",
            "Sign in to view and log real events. RLS policies ensure each user only sees their own events (admins see all).",
          )}
        </div>
      )}

      <Panel
        title={t("Eventos auditáveis", "Auditable events")}
        subtitle={`${rows.length}/${source.length}`}
        icon={<FileText className="h-4 w-4" />}
        accent="accent"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative max-w-xs">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t("Filtrar ator, ação ou alvo…", "Filter actor, action or target…")}
                className="pl-7 h-8 text-xs w-64"
                aria-label={t("Filtrar eventos", "Filter events")}
              />
            </div>
            <div className="flex items-center gap-1" role="group" aria-label={t("Filtro de resultado", "Outcome filter")}>
              {OUTCOMES.map((s) => (
                <button
                  key={s}
                  onClick={() => setOc(s)}
                  className={`h-7 px-2 rounded text-[11px] uppercase tracking-wider border transition-colors ${
                    oc === s
                      ? "bg-violet-500/15 border-violet-400/40 text-violet-300"
                      : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={() => downloadCsv("audit-trail.csv", rows)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>

        <div className="overflow-x-auto" style={{ minHeight: 240 }}>
          <table className="w-full text-[11px] font-mono">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr>
                <th className="py-2 pr-3">Timestamp</th>
                <th className="py-2 pr-3">Actor</th>
                <th className="py-2 pr-3">Action</th>
                <th className="py-2 pr-3">Target</th>
                <th className="py-2 pr-3">Outcome</th>
                <th className="py-2">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {rows.map((e, i) => (
                <tr key={i} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 tabular-nums text-muted-foreground">{e.ts}</td>
                  <td className="py-1.5 pr-3 text-foreground/90">{e.actor}</td>
                  <td className="py-1.5 pr-3 text-violet-300">{e.action}</td>
                  <td className="py-1.5 pr-3 text-foreground/85">{e.target}</td>
                  <td className="py-1.5 pr-3">
                    <Pill
                      text={e.outcome}
                      level={e.outcome === "failure" ? "high" : e.outcome === "warning" ? "warning" : "ok"}
                    />
                  </td>
                  <td className="py-1.5 tabular-nums text-muted-foreground">{e.ip || "—"}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-muted-foreground">
                    <ShieldCheck className="inline h-3.5 w-3.5 mr-1" />
                    {mode === "live"
                      ? t("Sem eventos registados ainda. Usa o botão acima para registar um.",
                          "No events logged yet. Use the button above to log one.")
                      : t("Sem eventos para os filtros aplicados", "No events for applied filters")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
