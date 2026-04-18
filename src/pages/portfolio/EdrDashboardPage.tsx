import { lazy, Suspense } from "react";
import { Activity, AlertTriangle, ShieldCheck, Cpu, Clock } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { LiveHeader } from "./components/LiveHeader";
import { LegalNotice } from "./components/LegalNotice";
import { CountUp } from "./components/CountUp";
import { useLang } from "@/contexts/LanguageContext";
import { LazyOnVisible } from "@/shared/components/LazyOnVisible";

const SiemChart = lazy(() => import("./components/charts/SiemLineChart"));
const SeverityBars = lazy(() => import("./components/charts/SeverityBars"));

const KPIS = [
  { labelPt: "Alertas (24h)",  labelEn: "Alerts (24h)",  value: 1247, color: "text-primary",      icon: AlertTriangle },
  { labelPt: "Críticos",       labelEn: "Critical",      value: 8,    color: "text-destructive",  icon: ShieldCheck },
  { labelPt: "MTTD (min)",     labelEn: "MTTD (min)",    value: 4,    color: "text-warning",      icon: Clock },
  { labelPt: "MTTR (min)",     labelEn: "MTTR (min)",    value: 23,   color: "text-accent",       icon: Cpu },
];

const ENDPOINTS = [
  { host: "WIN-FIN-07",  status: "isolated",   risk: 96 },
  { host: "WIN-DEV-12",  status: "monitored",  risk: 81 },
  { host: "LIN-WEB-03",  status: "monitored",  risk: 74 },
  { host: "WIN-HR-22",   status: "healthy",    risk: 22 },
  { host: "MAC-CEO-01",  status: "healthy",    risk: 18 },
];

const statusBadge: Record<string, string> = {
  isolated:  "text-destructive border-destructive/40 bg-destructive/5",
  monitored: "text-warning border-warning/40 bg-warning/5",
  healthy:   "text-accent border-accent/40 bg-accent/5",
};

export default function EdrDashboardPage() {
  const { t, lang } = useLang();
  return (
    <PortfolioShell>
      <LiveHeader centerName="EDR / XDR Dashboard" />
      <PageHeader toolKey="edr-dashboard"
        eyebrow="EDR / XDR"
        title={t("EDR/XDR Dashboard — KPIs Operacionais", "EDR/XDR Dashboard — Operational KPIs")}
        description={t(
          "Métricas de alertas, MTTD, MTTR e estado de endpoints. Workflow de Resposta acessível em separador dedicado.",
          "Alert metrics, MTTD, MTTR and endpoint state. Response Workflow available in a dedicated tab.",
        )}
      />

      {/* KPIs */}
      <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-3" style={{ minHeight: 88 }}>
        {KPIS.map((k) => (
          <div
            key={k.labelEn}
            className="rounded-xl border border-border/60 bg-card/60 px-4 py-3 flex flex-col justify-center"
            style={{ minHeight: 84 }}
          >
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
              <k.icon className="h-3 w-3" aria-hidden="true" />
              {lang === "pt" ? k.labelPt : k.labelEn}
            </div>
            <div className={`mt-1 text-2xl font-bold font-mono tabular-nums ${k.color}`}>
              <CountUp value={k.value} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title={t("Eventos últimas 24h", "Events last 24h")} icon={<Activity className="h-4 w-4" />}>
          <div style={{ minHeight: 220, height: 220 }}>
            <LazyOnVisible minHeight={220}>
              <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
                <SiemChart />
              </Suspense>
            </LazyOnVisible>
          </div>
        </Panel>

        <Panel title={t("Severidade dos Alertas", "Alert Severity")} icon={<AlertTriangle className="h-4 w-4" />}>
          <div style={{ minHeight: 220, height: 220 }}>
            <LazyOnVisible minHeight={220}>
              <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
                <SeverityBars />
              </Suspense>
            </LazyOnVisible>
          </div>
        </Panel>
      </div>

      <Panel
        title={t("Endpoints Monitorizados", "Monitored Endpoints")}
        icon={<ShieldCheck className="h-4 w-4" />}
        className="mt-4"
      >
        <div className="overflow-x-auto" style={{ minHeight: 200 }}>
          <table className="w-full text-[11px] font-mono">
            <thead>
              <tr className="text-left text-muted-foreground border-b border-border/40">
                <th className="py-1.5 pr-4 font-medium">Host</th>
                <th className="py-1.5 pr-4 font-medium">Status</th>
                <th className="py-1.5 font-medium">Risk</th>
              </tr>
            </thead>
            <tbody>
              {ENDPOINTS.map((e) => (
                <tr key={e.host} className="border-b border-border/20 last:border-0">
                  <td className="py-1.5 pr-4 text-foreground/90">{e.host}</td>
                  <td className="py-1.5 pr-4">
                    <span
                      className={`inline-flex items-center rounded border px-1.5 ${statusBadge[e.status]}`}
                      style={{ minWidth: 80, height: 18, lineHeight: "16px" }}
                    >
                      {e.status}
                    </span>
                  </td>
                  <td className="py-1.5">
                    <div className="flex items-center gap-2 w-40">
                      <div className="flex-1 h-1.5 rounded bg-secondary overflow-hidden">
                        <div
                          className={e.risk > 70 ? "h-full bg-destructive" : e.risk > 40 ? "h-full bg-warning" : "h-full bg-accent"}
                          style={{ width: `${e.risk}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-muted-foreground tabular-nums w-7 text-right">{e.risk}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <LegalNotice variant="secops" />
    </PortfolioShell>
  );
}
