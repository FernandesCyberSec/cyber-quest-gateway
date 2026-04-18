import { lazy, Suspense } from "react";
import { FileBarChart } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const RiskHeatmap = lazy(() => import("./charts/RiskHeatmap"));

const RISKS = [
  { id: "R01", pt: "Acesso não autorizado",  en: "Unauthorized access",  sev: "critical", treat: "Mitigar", treatEn: "Mitigate" },
  { id: "R02", pt: "Ransomware",             en: "Ransomware",           sev: "critical", treat: "Mitigar", treatEn: "Mitigate" },
  { id: "R03", pt: "Falha de fornecedor",    en: "Supplier failure",     sev: "high",     treat: "Transferir", treatEn: "Transfer" },
  { id: "R04", pt: "Perda de dados",         en: "Data loss",            sev: "high",     treat: "Mitigar", treatEn: "Mitigate" },
  { id: "R05", pt: "Indisponibilidade",      en: "Unavailability",       sev: "medium",   treat: "Aceitar", treatEn: "Accept" },
];

const sevC: Record<string, string> = {
  critical: "text-destructive border-destructive/40 bg-destructive/5",
  high: "text-warning border-warning/40 bg-warning/5",
  medium: "text-yellow-400 border-yellow-400/40 bg-yellow-400/5",
};

export default function RiskRegisterCenterPage() {
  const { t, lang } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="Risk Register" />
      <PageHeader toolKey="risk-register" eyebrow="ISO 31000 · NIST SP 800-30" title={t("Risk Register", "Risk Register")} description={t("Top 5 riscos com plano de tratamento e heat map 5x5.", "Top 5 risks with treatment plan and 5x5 heat map.")} />
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title={t("Heat map (Probabilidade × Impacto)", "Heat map (Probability × Impact)")} accent="accent">
          <div style={{ height: 240 }}>
            <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
              <RiskHeatmap />
            </Suspense>
          </div>
        </Panel>
        <Panel title={t("Top 5 riscos", "Top 5 risks")} icon={<FileBarChart className="h-4 w-4" />} accent="accent">
          <ul className="space-y-1.5 font-mono text-[12px]" style={{ minHeight: 240 }}>
            {RISKS.map((r) => (
              <li key={r.id} className="flex items-center gap-2 border-b border-border/30 pb-1.5">
                <span className="text-violet-300 shrink-0 w-10">{r.id}</span>
                <span className="flex-1 text-foreground/85 truncate">{lang === "pt" ? r.pt : r.en}</span>
                <span className={`inline-flex items-center rounded border px-1.5 ${sevC[r.sev]}`} style={{ height: 18 }}>{r.sev}</span>
                <span className="text-muted-foreground shrink-0">{lang === "pt" ? r.treat : r.treatEn}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">R02 → {t("Tratar", "Treat")}</Button>}
              toolName="Risk R02 · Ransomware"
              actionPt="Mitigar: backups offline + EDR + segmentação"
              actionEn="Mitigate: offline backups + EDR + segmentation"
              command="risk-mgr treat R02 --strategy mitigate --controls 'backup_3-2-1,edr,segmentation'"
              simulatedOutput={["[+] residual risk: medium", "[+] cost: 24k EUR/year", "[ok] approved by CISO"]}
              references={["ISO 31000", "NIST SP 800-30"]}
            />
          </div>
        </Panel>
      </div>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
