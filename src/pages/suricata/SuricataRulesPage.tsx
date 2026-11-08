import { SuricataShell, SuricataPageHeader } from "./SuricataLayout";
import { InstructionBlockCard } from "./components/InstructionBlockCard";
import { RULE_BLOCKS } from "./data/suricataLab";
import { useLang } from "@/contexts/LanguageContext";

export default function SuricataRulesPage() {
  const { t } = useLang();
  return (
    <SuricataShell>
      <SuricataPageHeader
        kicker="Suricata · Deteção"
        titlePt="Regras de Deteção & Interpretação de Eventos"
        titleEn="Detection Rules & Event Interpretation"
        descPt="Tipos de regra do Detection Engine, escrita de regras threshold e EQL, exceções e afinação de falsos positivos, e ações ligadas ao motor SOAR do laboratório."
        descEn="Detection Engine rule types, writing threshold and EQL rules, exceptions and false-positive tuning, and actions wired into the lab SOAR engine."
      />
      <div className="space-y-4">
        {RULE_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
      <div className="mt-6 rounded-xl border border-border/60 bg-card/40 p-4 text-sm text-muted-foreground leading-relaxed">
        {t(
          "Ordem de trabalho: validar a query no Discover → escolher o tipo de regra certo (query, threshold, EQL, indicator match) → mapear a técnica MITRE → ativar em severidade baixa → reproduzir o ataque a partir da VLAN 99 → afinar com exceções → só então ligar as ações de resposta.",
          "Working order: validate the query in Discover → pick the right rule type (query, threshold, EQL, indicator match) → map the MITRE technique → enable at low severity → replay the attack from VLAN 99 → tune with exceptions → only then wire up response actions.",
        )}
      </div>
    </SuricataShell>
  );
}
