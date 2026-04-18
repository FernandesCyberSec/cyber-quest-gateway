import { lazy, Suspense } from "react";
import { ClipboardCheck } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const NistRadar = lazy(() => import("./charts/NistRadar"));

const FUNCS = [
  { fn: "Govern", v: 3.2, gapPt: "Definir métricas de risco aceitáveis e RACI",          gapEn: "Define acceptable risk metrics and RACI" },
  { fn: "Identify", v: 3.8, gapPt: "Atualizar inventário de fornecedores críticos",       gapEn: "Update critical supplier inventory" },
  { fn: "Protect", v: 3.5, gapPt: "MFA universal + segmentação de rede",                  gapEn: "Universal MFA + network segmentation" },
  { fn: "Detect",  v: 2.9, gapPt: "Deploy de detection rules MITRE ATT&CK no SIEM",       gapEn: "Deploy MITRE ATT&CK detection rules in SIEM" },
  { fn: "Respond", v: 3.1, gapPt: "Playbooks SOAR automatizados para Top 5 incidentes",   gapEn: "Automated SOAR playbooks for Top 5 incidents" },
  { fn: "Recover", v: 2.7, gapPt: "Testes regulares de restauro a partir de backups",     gapEn: "Regular restore tests from backups" },
];

export default function NistCenterPage() {
  const { t, lang } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="NIST CSF 2.0" />
      <PageHeader toolKey="nist-csf" eyebrow="NIST CSF 2.0" title={t("NIST CSF 2.0 — Maturidade", "NIST CSF 2.0 — Maturity")} description={t("Avaliação por função (Govern → Recover) e gap analysis.", "Per-function assessment (Govern → Recover) and gap analysis.")} />
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title={t("Radar de maturidade", "Maturity radar")} accent="accent">
          <div style={{ height: 260 }}>
            <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
              <NistRadar />
            </Suspense>
          </div>
        </Panel>
        <Panel title={t("Gap analysis", "Gap analysis")} icon={<ClipboardCheck className="h-4 w-4" />} accent="accent">
          <ul className="space-y-2 font-mono text-[12px]" style={{ minHeight: 260 }}>
            {FUNCS.map((f) => (
              <li key={f.fn} className="border-b border-border/30 pb-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-violet-300">{f.fn}</span>
                  <span className="text-muted-foreground">{f.v.toFixed(1)} / 5</span>
                </div>
                <p className="text-foreground/80 mt-0.5">{lang === "pt" ? f.gapPt : f.gapEn}</p>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">Recover → {t("Plano", "Plan")}</Button>}
              toolName="NIST CSF · Recover"
              actionPt="Estabelecer testes trimestrais de restauro"
              actionEn="Establish quarterly restore tests"
              command="nist-csf plan --function Recover --target-maturity 4"
              simulatedOutput={["[+] gap: 1.3 levels", "[ok] roadmap: 6 months · owner: BCM"]}
              references={["NIST CSF 2.0", "SP 800-34"]}
            />
          </div>
        </Panel>
      </div>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
