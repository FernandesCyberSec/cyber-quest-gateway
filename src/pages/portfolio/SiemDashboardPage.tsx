import { lazy, Suspense } from "react";
import { Activity, Shield, AlertTriangle } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { LiveHeader } from "./components/LiveHeader";
import { LegalNotice } from "./components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { LazyOnVisible } from "@/shared/components/LazyOnVisible";

// Lazy-load chart to keep initial bundle small
const SiemChart = lazy(() => import("./components/charts/SiemLineChart"));

const STATS = [
  { labelPt: "Eventos/min", labelEn: "Events/min", value: "847", color: "text-primary" },
  { labelPt: "Críticos", labelEn: "Critical", value: "3", color: "text-destructive" },
  { labelPt: "Médios", labelEn: "Medium", value: "12", color: "text-warning" },
  { labelPt: "Baixos", labelEn: "Low", value: "47", color: "text-accent" },
];

const RECENT_LOGS = [
  { ts: "10:42:18", src: "wazuh-agent-07", lvl: "high", msg: "Multiple failed sudo attempts (user=root)" },
  { ts: "10:42:05", src: "elastic-edr", lvl: "critical", msg: "Ransomware behavior detected: file encryption surge" },
  { ts: "10:41:52", src: "splunk-fwd-12", lvl: "medium", msg: "Outbound DNS queries to known DGA pattern" },
  { ts: "10:41:33", src: "wazuh-agent-22", lvl: "low", msg: "Scheduled task created (T1053.005)" },
  { ts: "10:41:09", src: "elastic-edr", lvl: "high", msg: "LSASS memory access from non-system process" },
  { ts: "10:40:47", src: "splunk-fwd-03", lvl: "medium", msg: "Anomalous user-agent string in HTTP traffic" },
];

const lvlColor: Record<string, string> = {
  critical: "text-destructive border-destructive/40 bg-destructive/5",
  high: "text-warning border-warning/40 bg-warning/5",
  medium: "text-yellow-400 border-yellow-400/40 bg-yellow-400/5",
  low: "text-accent border-accent/40 bg-accent/5",
};

export default function SiemDashboardPage() {
  const { t, lang } = useLang();
  return (
    <PortfolioShell>
      <LiveHeader centerName="SIEM Dashboard" />
      <PageHeader toolKey="siem-dashboard"
        eyebrow="SIEM"
        title={t("SIEM Dashboard — Visão Operacional", "SIEM Dashboard — Operational View")}
        description={t(
          "Centralização de eventos de segurança via Elastic SIEM, Wazuh e Splunk com correlação em tempo real.",
          "Centralized security events via Elastic SIEM, Wazuh and Splunk with real-time correlation.",
        )}
      />

      {/* Stats — fixed grid heights */}
      <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-3" style={{ minHeight: 88 }}>
        {STATS.map((s) => (
          <div
            key={s.labelEn}
            className="rounded-xl border border-border/60 bg-card/60 px-4 py-3 flex flex-col justify-center"
            style={{ minHeight: 84 }}
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
              {lang === "pt" ? s.labelPt : s.labelEn}
            </div>
            <div className={`mt-1 text-2xl font-bold font-mono tabular-nums ${s.color}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Chart */}
        <Panel title={t("Eventos últimas 24h", "Events last 24h")} icon={<Activity className="h-4 w-4" />}>
          <div style={{ minHeight: 220, height: 220 }}>
            <LazyOnVisible minHeight={220}>
              <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
                <SiemChart />
              </Suspense>
            </LazyOnVisible>
          </div>
        </Panel>

        {/* Top alerts */}
        <Panel title={t("Alertas Recentes", "Recent Alerts")} icon={<AlertTriangle className="h-4 w-4" />}>
          <ul className="space-y-1.5 font-mono text-[11px]" style={{ minHeight: 220 }}>
            {RECENT_LOGS.map((l, i) => (
              <li key={i} className="flex items-start gap-2 border-b border-border/30 pb-1.5 last:border-0">
                <span className="text-muted-foreground tabular-nums shrink-0 w-[60px]">{l.ts}</span>
                <span
                  className={`shrink-0 inline-flex items-center justify-center rounded border px-1 ${lvlColor[l.lvl]}`}
                  style={{ minWidth: 56, height: 16, lineHeight: "14px" }}
                >
                  {l.lvl}
                </span>
                <span className="text-foreground/80 truncate">{l.msg}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Logs table */}
      <Panel title={t("Logs simulados", "Simulated logs")} icon={<Shield className="h-4 w-4" />} className="mt-4">
        <div className="overflow-x-auto" style={{ minHeight: 200 }}>
          <table className="w-full text-[11px] font-mono">
            <thead>
              <tr className="text-left text-muted-foreground border-b border-border/40">
                <th className="py-1.5 pr-4">Timestamp</th>
                <th className="py-1.5 pr-4">Source</th>
                <th className="py-1.5 pr-4">Level</th>
                <th className="py-1.5">Message</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_LOGS.map((l, i) => (
                <tr key={i} className="border-b border-border/20 last:border-0">
                  <td className="py-1.5 pr-4 text-muted-foreground tabular-nums">{l.ts}</td>
                  <td className="py-1.5 pr-4 text-foreground/80">{l.src}</td>
                  <td className="py-1.5 pr-4">
                    <span className={`inline-flex items-center rounded border px-1 ${lvlColor[l.lvl]}`} style={{ height: 16, lineHeight: "14px" }}>
                      {l.lvl}
                    </span>
                  </td>
                  <td className="py-1.5 text-foreground/85">{l.msg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <RemediationDialog
            trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">Splunk → {t("Correlacionar", "Correlate")}</Button>}
            toolName="Splunk"
            actionPt="Correlacionar eventos por host nos últimos 60 minutos"
            actionEn="Correlate events by host over the last 60 minutes"
            command='index=main earliest=-60m | stats count by host, signature | sort -count'
            simulatedOutput={[
              "host                signature                            count",
              "WIN-FIN-07          ransomware_behavior                  124",
              "LIN-WEB-03          dga_dns_query                         87",
              "WIN-DEV-12          encoded_powershell                    41",
              "[ok] correlation completed in 2.4s",
            ]}
            references={["Splunk SPL Docs"]}
          />
          <RemediationDialog
            trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">Elastic → {t("Criar regra", "Create rule")}</Button>}
            toolName="Elastic SIEM"
            actionPt="Criar detection rule para LSASS access anormal"
            actionEn="Create detection rule for abnormal LSASS access"
            command='POST kbn:/api/detection_engine/rules { "name": "Suspicious LSASS Access", "type": "eql", ... }'
            simulatedOutput={[
              '{ "id": "rule-7f3a", "enabled": true, "risk_score": 73 }',
              "[ok] rule deployed to 12 agents",
            ]}
            references={["Elastic Detection Engine"]}
          />
        </div>
      </Panel>

      <LegalNotice variant="secops" />
    </PortfolioShell>
  );
}
