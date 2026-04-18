import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";

const CLAUSES = [
  { c: "4", pt: "Contexto da organização", en: "Context of the organization" },
  { c: "5", pt: "Liderança", en: "Leadership" },
  { c: "6", pt: "Planeamento", en: "Planning" },
  { c: "7", pt: "Suporte (recursos, competências)", en: "Support (resources, competence)" },
  { c: "8", pt: "Operação (BIA, estratégia, planos)", en: "Operation (BIA, strategy, plans)" },
  { c: "9", pt: "Avaliação de desempenho", en: "Performance evaluation" },
  { c: "10", pt: "Melhoria contínua", en: "Continual improvement" },
];

const PDCA = [
  { k: "Plan", pt: "Estabelecer política, objetivos, BIA e análise de risco.", en: "Set policy, objectives, BIA and risk analysis." },
  { k: "Do", pt: "Implementar e operar planos de continuidade.", en: "Implement and operate continuity plans." },
  { k: "Check", pt: "Monitorizar, testar e auditar a eficácia.", en: "Monitor, test and audit effectiveness." },
  { k: "Act", pt: "Corrigir não-conformidades e melhorar.", en: "Correct non-conformities and improve." },
];

export default function Iso22301Page() {
  const { t, lang } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <PageHeader toolKey="iso22301"
        eyebrow="GRC · Business Continuity"
        title="ISO 22301:2019"
        description={t(
          "Norma internacional para Sistemas de Gestão da Continuidade de Negócio (BCMS).",
          "International standard for Business Continuity Management Systems (BCMS).",
        )}
      />
      <div className="grid lg:grid-cols-2 gap-3">
        <Panel title={t("Cláusulas (estrutura HLS)", "Clauses (HLS structure)")}>
          <ul className="text-sm divide-y divide-border/40">
            {CLAUSES.map((c) => (
              <li key={c.c} className="py-2 flex gap-3">
                <span className="font-mono text-xs text-violet-300 w-6">{c.c}</span>
                <span>{lang === "pt" ? c.pt : c.en}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title={t("Ciclo PDCA aplicado", "Applied PDCA cycle")}>
          <div className="grid grid-cols-2 gap-3">
            {PDCA.map((p) => (
              <div key={p.k} className="rounded-lg border border-border/60 bg-secondary/30 p-3">
                <div className="text-xs uppercase tracking-wider text-violet-300">{p.k}</div>
                <p className="text-xs text-muted-foreground mt-1">{lang === "pt" ? p.pt : p.en}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <Panel title={t("Benefícios da certificação", "Certification benefits")} className="mt-4">
        <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
          <li>{t("Demonstração de resiliência a clientes e reguladores.", "Demonstrates resilience to clients and regulators.")}</li>
          <li>{t("Alinhamento com NIS2, DORA e outros regimes setoriais.", "Aligns with NIS2, DORA and other sectoral regimes.")}</li>
          <li>{t("Redução do tempo de inatividade em incidentes reais.", "Reduces downtime during real incidents.")}</li>
          <li>{t("Cultura organizacional preparada para crises.", "Crisis-ready organizational culture.")}</li>
        </ul>
      </Panel>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
