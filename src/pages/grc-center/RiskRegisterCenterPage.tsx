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
  { id: "R01", pt: "Falha do kill switch WireGuard expõe tráfego do Range (VLAN 99)", en: "WireGuard kill-switch failure exposes Range traffic (VLAN 99)", sev: "critical", treat: "Mitigar", treatEn: "Mitigate" },
  { id: "R02", pt: "Compromisso do honeypot (Conpot/OpenPLC, VLAN 30) com movimento lateral para VLAN 90", en: "Honeypot compromise (Conpot/OpenPLC, VLAN 30) with lateral movement to VLAN 90", sev: "critical", treat: "Mitigar", treatEn: "Mitigate" },
  { id: "R03", pt: "Injeção de prompt contra o motor de decisão SOAR (VLAN 98)", en: "Prompt injection against the SOAR decision engine (VLAN 98)", sev: "high", treat: "Mitigar", treatEn: "Mitigate" },
];


const sevC: Record<string, string> = {
  critical: "text-destructive border-destructive/40 bg-destructive/5",
  high: "text-warning border-warning/40 bg-warning/5",
  medium: "text-yellow-400 border-yellow-400/40 bg-yellow-400/5",
};

export default function RiskRegisterCenterPage() {
  const { t, lang, pick } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="Risk Register" />
      <PageHeader toolKey="risk-register" eyebrow="ISO 31000 · NIST SP 800-30" title={t("Risk Register", "Risk Register")} description={t("Riscos reais do laboratório com plano de tratamento e heat map 5x5.", "Real home-lab risks with treatment plan and 5x5 heat map.")} />
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title={t("Heat map (Probabilidade × Impacto)", "Heat map (Probability × Impact)")} accent="accent">
          <div style={{ height: 240 }}>
            <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
              <RiskHeatmap />
            </Suspense>
          </div>
        </Panel>
        <Panel title={t("Riscos do laboratório", "Home-lab risks")} icon={<FileBarChart className="h-4 w-4" />} accent="accent">
          <ul className="space-y-1.5 font-mono text-[12px]" style={{ minHeight: 240 }}>
            {RISKS.map((r) => (
              <li key={r.id} className="flex items-center gap-2 border-b border-border/30 pb-1.5">
                <span className="text-violet-300 shrink-0 w-10">{r.id}</span>
                <span className="flex-1 text-foreground/85 truncate">{pick(r.pt, r.en)}</span>
                <span className={`inline-flex items-center rounded border px-1.5 ${sevC[r.sev]}`} style={{ height: 18 }}>{r.sev}</span>
                <span className="text-muted-foreground shrink-0">{pick(r.treat, r.treatEn)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">R02 → {t("Tratar", "Treat")}</Button>}
              toolName="Risk R02 · Honeypot → VLAN 90"
              actionPt="Mitigar: honeypot em VLAN dedicada, regras MikroTik deny VLAN30→VLAN90, alerta Wazuh em qualquer tentativa"
              actionEn="Mitigate: honeypot in dedicated VLAN, MikroTik deny VLAN30→VLAN90, Wazuh alert on any attempt"
              command="/ip firewall filter add chain=forward in-interface=vlan30 out-interface=vlan90 action=drop comment='honeypot containment'"
              simulatedOutput={["[+] rule added: forward vlan30 -> vlan90 drop", "[+] wazuh rule 100210 armed (lateral movement attempt)", "[ok] residual risk: medium"]}
              references={["ISO 31000", "NIST SP 800-30", "IEC 62443-3-2"]}
            />
          </div>
        </Panel>
      </div>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
