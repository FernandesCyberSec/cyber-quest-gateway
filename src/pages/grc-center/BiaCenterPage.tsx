import { lazy, Suspense } from "react";
import { Building2 } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const BiaBars = lazy(() => import("./charts/BiaBars"));

const ROWS = [
  { p: "Autenticação", rto: "1h", rpo: "15min", crit: "Crítico",  critEn: "Critical" },
  { p: "Base de dados", rto: "2h", rpo: "30min", crit: "Crítico", critEn: "Critical" },
  { p: "Aplicação web", rto: "4h", rpo: "1h",   crit: "Alto",    critEn: "High" },
  { p: "Email",         rto: "8h", rpo: "4h",   crit: "Médio",   critEn: "Medium" },
];

export default function BiaCenterPage() {
  const { t, lang } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="Business Impact Analysis" />
      <PageHeader toolKey="bia" eyebrow="ISO 22301" title={t("Business Impact Analysis", "Business Impact Analysis")} description={t("Análise de impacto e tempos de recuperação por processo.", "Impact analysis and recovery times per process.")} />
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title={t("RTO vs RPO", "RTO vs RPO")} icon={<Building2 className="h-4 w-4" />} accent="accent">
          <div style={{ height: 240 }}>
            <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
              <BiaBars />
            </Suspense>
          </div>
        </Panel>
        <Panel title={t("Processos críticos", "Critical processes")} accent="accent">
          <table className="w-full font-mono text-[11px]" style={{ minHeight: 240 }}>
            <thead>
              <tr className="text-muted-foreground border-b border-border/40">
                <th className="text-left py-1">{t("Processo", "Process")}</th>
                <th className="text-left py-1">RTO</th>
                <th className="text-left py-1">RPO</th>
                <th className="text-left py-1">{t("Crítico", "Critical")}</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.p} className="border-b border-border/20">
                  <td className="py-1 text-foreground/85">{r.p}</td>
                  <td className="py-1 text-violet-300">{r.rto}</td>
                  <td className="py-1 text-violet-300">{r.rpo}</td>
                  <td className="py-1 text-warning">{lang === "pt" ? r.crit : r.critEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">{t("Simular falha", "Simulate failure")}</Button>}
              toolName="BIA · Failure simulation"
              actionPt="Simular falha do processo Autenticação (RTO 1h)"
              actionEn="Simulate Authentication process failure (RTO 1h)"
              command="bcm simulate --process auth --duration 60m"
              simulatedOutput={["[+] auth degraded — failover to secondary IdP", "[ok] recovered in 47m (under RTO)"]}
              references={["ISO 22301", "BCM Framework"]}
            />
          </div>
        </Panel>
      </div>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
