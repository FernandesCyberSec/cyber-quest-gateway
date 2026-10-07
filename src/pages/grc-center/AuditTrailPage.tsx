import { useMemo, useState } from "react";
import { FileText, Search, Download, ShieldCheck } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLang } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { downloadCsv, Pill } from "@/pages/osint-center/components/OsintSubPage";
type AuditOutcome = "success" | "warning" | "failure";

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

export default function AuditTrailPage() {
  const { t } = useLang();
  const { toast } = useToast();
  const [q, setQ] = useState("");
  const [oc, setOc] = useState<AuditOutcome | "all">("all");
  const source: Row[] = DEMO;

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
          "Registo de ações sobre riscos, controlos, políticas e exportações. Dados de demonstração — nenhum evento real é guardado.",
          "Record of actions over risks, controls, policies and exports. Demo data — no real events are stored.",
        )}
      />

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
