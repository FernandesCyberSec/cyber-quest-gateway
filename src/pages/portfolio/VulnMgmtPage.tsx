import { lazy, Suspense } from "react";
import { Bug, ShieldAlert } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { LiveHeader } from "./components/LiveHeader";
import { LegalNotice } from "./components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const SeverityBars = lazy(() => import("./components/charts/SeverityBars"));

const STATS = [
  { labelPt: "Hosts", labelEn: "Hosts", value: "127", color: "text-primary" },
  { labelPt: "CVEs", labelEn: "CVEs", value: "23", color: "text-warning" },
  { labelPt: "Críticos", labelEn: "Critical", value: "4", color: "text-destructive" },
  { labelPt: "Patched", labelEn: "Patched", value: "14", color: "text-accent" },
];

const TOP_CVES = [
  { id: "CVE-2024-21413", host: "EXCH-01", cvss: 9.8, sev: "critical", title: "Microsoft Outlook RCE" },
  { id: "CVE-2024-3094", host: "LIN-DEV-05", cvss: 10.0, sev: "critical", title: "XZ Utils backdoor" },
  { id: "CVE-2023-46604", host: "JMS-PROD-02", cvss: 10.0, sev: "critical", title: "Apache ActiveMQ RCE" },
  { id: "CVE-2024-23897", host: "CI-JENK-01", cvss: 9.8, sev: "critical", title: "Jenkins file read" },
  { id: "CVE-2023-50164", host: "WEB-APP-12", cvss: 9.8, sev: "high", title: "Apache Struts upload" },
  { id: "CVE-2024-1709", host: "RMM-CW-03", cvss: 10.0, sev: "high", title: "ConnectWise auth bypass" },
];

const sevColor: Record<string, string> = {
  critical: "text-destructive border-destructive/40 bg-destructive/5",
  high: "text-warning border-warning/40 bg-warning/5",
  medium: "text-yellow-400 border-yellow-400/40 bg-yellow-400/5",
  low: "text-accent border-accent/40 bg-accent/5",
};

export default function VulnMgmtPage() {
  const { t, lang } = useLang();
  return (
    <PortfolioShell>
      <LiveHeader centerName="Vulnerability Management" />
      <PageHeader toolKey="vuln-mgmt"
        eyebrow="VulnMgmt"
        title={t("Gestão de Vulnerabilidades", "Vulnerability Management")}
        description={t(
          "Pipeline OpenVAS / Nessus / Nikto: scan, triage por CVSS e plano de remediação por host.",
          "OpenVAS / Nessus / Nikto pipeline: scan, CVSS triage and per-host remediation plan.",
        )}
      />

      <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-3" style={{ minHeight: 88 }}>
        {STATS.map((s) => (
          <div key={s.labelEn} className="rounded-xl border border-border/60 bg-card/60 px-4 py-3 flex flex-col justify-center" style={{ minHeight: 84 }}>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
              {lang === "pt" ? s.labelPt : s.labelEn}
            </div>
            <div className={`mt-1 text-2xl font-bold font-mono tabular-nums ${s.color}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title={t("Distribuição por severidade", "Severity distribution")} icon={<Bug className="h-4 w-4" />}>
          <div style={{ minHeight: 220, height: 220 }}>
            <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
              <SeverityBars />
            </Suspense>
          </div>
        </Panel>

        <Panel title={t("Top CVEs", "Top CVEs")} icon={<ShieldAlert className="h-4 w-4" />}>
          <ul className="space-y-1.5 font-mono text-[11px]" style={{ minHeight: 220 }}>
            {TOP_CVES.map((c) => (
              <li key={c.id} className="flex items-center gap-2 border-b border-border/30 pb-1.5 last:border-0">
                <span className={`shrink-0 inline-flex items-center justify-center rounded border px-1 ${sevColor[c.sev]}`} style={{ minWidth: 56, height: 16, lineHeight: "14px" }}>
                  {c.sev}
                </span>
                <span className="text-primary shrink-0">{c.id}</span>
                <span className="text-muted-foreground shrink-0">CVSS {c.cvss}</span>
                <span className="text-foreground/80 truncate">{c.title}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title={t("Ações de remediação", "Remediation actions")} className="mt-4">
        <div className="flex flex-wrap gap-2">
          <RemediationDialog
            trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">OpenVAS → {t("Re-scan", "Re-scan")}</Button>}
            toolName="OpenVAS"
            actionPt="Executar novo scan autenticado em sub-rede 10.10.0.0/24"
            actionEn="Run new authenticated scan on subnet 10.10.0.0/24"
            command="omp -u admin -w '****' --xml='<create_task><name>Auth Scan 10.10.0.0/24</name>...'"
            simulatedOutput={[
              "[+] task created: id=a8e2-...",
              "[+] scan started — 254 hosts queued",
              "[ok] estimated completion: 47 min",
            ]}
            references={["OpenVAS / GVM 22.4"]}
          />
          <RemediationDialog
            trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">Nessus → {t("Exportar relatório", "Export report")}</Button>}
            toolName="Nessus"
            actionPt="Exportar relatório PDF para CVEs críticos"
            actionEn="Export PDF report for critical CVEs"
            command='curl -X POST https://nessus:8834/scans/{id}/export -d "format=pdf"'
            simulatedOutput={[
              '{ "file": 84121, "status": "ready" }',
              "[ok] report ready: critical_cves_2026-04-18.pdf",
            ]}
            references={["Nessus API v8"]}
          />
          <RemediationDialog
            trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">Nikto → {t("Scan web", "Web scan")}</Button>}
            toolName="Nikto"
            actionPt="Scan de aplicação web em alvo controlado"
            actionEn="Web app scan against controlled target"
            command="nikto -h https://lab-app.local -Format json -output nikto.json"
            simulatedOutput={[
              "+ Server: nginx/1.24.0",
              "+ /admin/: Admin login page found",
              "+ OSVDB-3092: /test/ may be a test directory",
              "[ok] 17 findings written to nikto.json",
            ]}
            references={["Nikto2"]}
          />
        </div>
      </Panel>

      <LegalNotice variant="secops" />
    </PortfolioShell>
  );
}
