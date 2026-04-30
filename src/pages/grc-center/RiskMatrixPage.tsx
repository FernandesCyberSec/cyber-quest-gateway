import { lazy, Suspense, memo } from "react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";

const RiskHeatmap = lazy(() => import("./charts/RiskHeatmap"));

const LIKELIHOOD = [
  { v: 1, pt: "Raro", en: "Rare" },
  { v: 2, pt: "Improvável", en: "Unlikely" },
  { v: 3, pt: "Possível", en: "Possible" },
  { v: 4, pt: "Provável", en: "Likely" },
  { v: 5, pt: "Quase certo", en: "Almost certain" },
];

const IMPACT = [
  { v: 1, pt: "Insignificante", en: "Insignificant" },
  { v: 2, pt: "Menor", en: "Minor" },
  { v: 3, pt: "Moderado", en: "Moderate" },
  { v: 4, pt: "Maior", en: "Major" },
  { v: 5, pt: "Catastrófico", en: "Catastrophic" },
];

function sevLabel(score: number, lang: "pt" | "en" | "fr") {
  if (score >= 17) return lang === "pt" ? "Crítico" : "Critical";
  if (score >= 11) return lang === "pt" ? "Alto" : "High";
  if (score >= 6) return lang === "pt" ? "Médio" : "Medium";
  return lang === "pt" ? "Baixo" : "Low";
}

function sevClass(score: number) {
  if (score >= 17) return "bg-destructive/20 text-destructive border-destructive/30";
  if (score >= 11) return "bg-orange-500/15 text-orange-300 border-orange-500/30";
  if (score >= 6) return "bg-yellow-500/15 text-yellow-300 border-yellow-500/30";
  return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
}

function MatrixGrid() {
  const { lang } = useLang();
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr>
            <th className="p-2 text-left text-muted-foreground">
              {lang === "pt" ? "Probabilidade ↓ / Impacto →" : "Likelihood ↓ / Impact →"}
            </th>
            {IMPACT.map((i) => (
              <th key={i.v} className="p-2 text-center text-muted-foreground">
                {i.v} · {lang === "pt" ? i.pt : i.en}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {LIKELIHOOD.slice().reverse().map((l) => (
            <tr key={l.v}>
              <td className="p-2 text-muted-foreground whitespace-nowrap">
                {l.v} · {lang === "pt" ? l.pt : l.en}
              </td>
              {IMPACT.map((i) => {
                const score = l.v * i.v;
                return (
                  <td key={i.v} className="p-1">
                    <div className={`rounded-md border px-2 py-3 text-center font-mono ${sevClass(score)}`}>
                      {score}
                      <div className="text-[10px] mt-0.5 opacity-80">{sevLabel(score, lang)}</div>
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const MemoMatrix = memo(MatrixGrid);

export default function RiskMatrixPage() {
  const { t } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <PageHeader toolKey="risk-matrix"
        eyebrow="GRC · Risk Management"
        title={t("Matriz de Risco 5×5", "5×5 Risk Matrix")}
        description={t(
          "Modelo conceptual ISO 31000 para classificar riscos por probabilidade × impacto.",
          "ISO 31000 conceptual model to score risks by likelihood × impact.",
        )}
      />
      <div className="grid lg:grid-cols-2 gap-4">
        <Panel title={t("Matriz de classificação", "Classification matrix")}>
          <MemoMatrix />
        </Panel>
        <Panel title={t("Mapa de calor (exemplo)", "Heatmap (example)")}>
          <Suspense fallback={<div className="h-64 animate-pulse bg-muted/30 rounded" />}>
            <RiskHeatmap />
          </Suspense>
        </Panel>
      </div>
      <Panel title={t("Como interpretar", "How to interpret")} className="mt-4">
        <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
          <li>{t("Baixo (1-5): risco aceitável, monitorizar.", "Low (1-5): acceptable, monitor.")}</li>
          <li>{t("Médio (6-10): planear mitigação no próximo ciclo.", "Medium (6-10): plan mitigation next cycle.")}</li>
          <li>{t("Alto (11-16): mitigação imediata e dono atribuído.", "High (11-16): immediate mitigation with assigned owner.")}</li>
          <li>{t("Crítico (17-25): escalar à direção, plano de tratamento urgente.", "Critical (17-25): escalate to executives, urgent treatment plan.")}</li>
        </ul>
      </Panel>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
