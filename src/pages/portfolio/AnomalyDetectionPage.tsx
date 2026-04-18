import { useMemo, useState } from "react";
import { Activity, Search, Download, AlertTriangle } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { LiveHeader } from "./components/LiveHeader";
import { LegalNotice } from "./components/LegalNotice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLang } from "@/contexts/LanguageContext";
import { downloadCsv, Pill } from "@/pages/osint-center/components/OsintSubPage";

type Anomaly = {
  ts: string;
  host: string;
  type: string;
  zscore: number;
  severity: "critical" | "high" | "medium" | "low";
  detail: string;
};

const ANOMALIES: Anomaly[] = [
  { ts: "10:41:09", host: "WIN-FIN-07", type: "Process",  zscore: 6.2, severity: "critical", detail: "lsass.exe accessed by non-system process" },
  { ts: "10:39:52", host: "LIN-WEB-03", type: "Network",  zscore: 5.8, severity: "critical", detail: "Outbound traffic to known C2 ASN" },
  { ts: "10:35:14", host: "WIN-DEV-12", type: "Auth",     zscore: 4.7, severity: "high",     detail: "12 failed kerberos pre-auth in 60s" },
  { ts: "10:31:02", host: "FW-EDGE-01", type: "Network",  zscore: 4.1, severity: "high",     detail: "DNS volume +480% over baseline" },
  { ts: "10:24:48", host: "WIN-HR-09",  type: "FileSys",  zscore: 3.6, severity: "medium",   detail: "Mass file rename pattern (.locked)" },
  { ts: "10:18:33", host: "LIN-DB-02",  type: "Process",  zscore: 3.2, severity: "medium",   detail: "Encoded base64 powershell-like cmd" },
  { ts: "10:11:07", host: "WIN-MKT-04", type: "Auth",     zscore: 2.9, severity: "low",      detail: "Off-hours admin login (03:42)" },
  { ts: "10:04:18", host: "LIN-CI-05",  type: "Process",  zscore: 2.6, severity: "low",      detail: "New scheduled task created" },
];

const SEV_LEVELS: Array<Anomaly["severity"] | "all"> = ["all", "critical", "high", "medium", "low"];

export default function AnomalyDetectionPage() {
  const { t } = useLang();
  const [q, setQ] = useState("");
  const [sev, setSev] = useState<Anomaly["severity"] | "all">("all");

  const filtered = useMemo(
    () =>
      ANOMALIES.filter(
        (a) =>
          (sev === "all" || a.severity === sev) &&
          (!q || a.host.toLowerCase().includes(q.toLowerCase()) || a.detail.toLowerCase().includes(q.toLowerCase())),
      ),
    [q, sev],
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { critical: 0, high: 0, medium: 0, low: 0 };
    ANOMALIES.forEach((a) => { c[a.severity]++; });
    return c;
  }, []);

  return (
    <PortfolioShell>
      <LiveHeader centerName="Anomaly Detection" />
      <PageHeader toolKey="siem-dashboard"
        eyebrow="SECOPS · UEBA"
        title={t("Detecção de Anomalias", "Anomaly Detection")}
        description={t(
          "Comportamentos fora do baseline detetados via Z-score em janelas de 5 min. Foco em acessos LSASS, picos DNS e padrões de ransomware.",
          "Out-of-baseline behaviors detected via Z-score over 5-min windows. Focus on LSASS access, DNS spikes and ransomware patterns.",
        )}
      />

      <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-3">
        {(["critical", "high", "medium", "low"] as const).map((k) => (
          <div key={k} className="rounded-xl border border-border/60 bg-card/60 px-4 py-3" style={{ minHeight: 84 }}>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">{k}</div>
            <div className={`mt-1 text-2xl font-bold font-mono tabular-nums ${
              k === "critical" ? "text-destructive" : k === "high" ? "text-warning" : k === "medium" ? "text-yellow-400" : "text-accent"
            }`}>{counts[k]}</div>
          </div>
        ))}
      </div>

      <Panel
        title={t("Anomalias detetadas", "Detected anomalies")}
        subtitle={`${filtered.length}/${ANOMALIES.length}`}
        icon={<Activity className="h-4 w-4" />}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative max-w-xs">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t("Filtrar host ou detalhe…", "Filter host or detail…")}
                className="pl-7 h-8 text-xs w-56"
                aria-label={t("Filtrar anomalias", "Filter anomalies")}
              />
            </div>
            <div className="flex items-center gap-1" role="group" aria-label={t("Filtro de severidade", "Severity filter")}>
              {SEV_LEVELS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSev(s)}
                  className={`h-7 px-2 rounded text-[11px] uppercase tracking-wider border transition-colors ${
                    sev === s
                      ? "bg-primary/15 border-primary/40 text-primary"
                      : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={() => downloadCsv("anomalies.csv", filtered)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[11px] font-mono">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr>
                <th className="py-2 pr-3">Time</th>
                <th className="py-2 pr-3">Host</th>
                <th className="py-2 pr-3">Type</th>
                <th className="py-2 pr-3">Z-score</th>
                <th className="py-2 pr-3">Severity</th>
                <th className="py-2">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filtered.map((a, i) => (
                <tr key={i} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 tabular-nums text-muted-foreground">{a.ts}</td>
                  <td className="py-1.5 pr-3 text-foreground/90">{a.host}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{a.type}</td>
                  <td className="py-1.5 pr-3 tabular-nums text-foreground/90">{a.zscore.toFixed(1)}</td>
                  <td className="py-1.5 pr-3"><Pill text={a.severity} level={a.severity} /></td>
                  <td className="py-1.5 text-foreground/85">{a.detail}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="py-6 text-center text-muted-foreground">
                  <AlertTriangle className="inline h-3.5 w-3.5 mr-1" />
                  {t("Sem anomalias para os filtros aplicados", "No anomalies for applied filters")}
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>

      <LegalNotice variant="secops" />
    </PortfolioShell>
  );
}
