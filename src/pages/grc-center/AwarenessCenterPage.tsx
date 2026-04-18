import { lazy, Suspense } from "react";
import { Users } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const AwarenessLine = lazy(() => import("./charts/AwarenessLine"));

const DEPTS = [
  { d: "TI",         pct: 2 },
  { d: "RH",         pct: 18 },
  { d: "Financeiro", pct: 24 },
  { d: "Outros",     pct: 11 },
];

export default function AwarenessCenterPage() {
  const { t } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="Security Awareness" />
      <PageHeader toolKey="awareness" eyebrow="Phishing Simulation · KnowBe4" title={t("Security Awareness", "Security Awareness")} description={t("Evolução da taxa de clique em phishing simulado nos últimos 6 meses.", "6-month evolution of click rate in simulated phishing.")} />
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title={t("Taxa de clique (6 meses)", "Click rate (6 months)")} icon={<Users className="h-4 w-4" />} accent="accent">
          <div style={{ height: 240 }}>
            <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
              <AwarenessLine />
            </Suspense>
          </div>
        </Panel>
        <Panel title={t("Por departamento", "Per department")} accent="accent">
          <ul className="space-y-2 font-mono text-[12px]" style={{ minHeight: 240 }}>
            {DEPTS.map((d) => (
              <li key={d.d}>
                <div className="flex items-center justify-between mb-1">
                  <span>{d.d}</span>
                  <span className="text-violet-300">{d.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-violet-500" style={{ width: `${Math.min(100, d.pct * 4)}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">{t("Lançar simulação", "Launch simulation")}</Button>}
              toolName="KnowBe4 · Phishing"
              actionPt="Lançar campanha de phishing simulado para departamento Financeiro"
              actionEn="Launch simulated phishing campaign for Finance department"
              command="knowbe4 campaign --target finance --template invoice_lure"
              simulatedOutput={["[+] 18 emails sent", "[+] 4 clicks reported (22%)", "[ok] training assigned to clickers"]}
              references={["KnowBe4 docs", "ENISA phishing guidance"]}
            />
          </div>
        </Panel>
      </div>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
