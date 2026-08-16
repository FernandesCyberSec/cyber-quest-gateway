import { WazuhShell, WazuhPageHeader } from "./WazuhLayout";
import { InstructionBlockCard } from "./components/InstructionBlockCard";
import { RULE_BLOCKS } from "./data/wazuhLab";
import { useLang } from "@/contexts/LanguageContext";

export default function WazuhRulesPage() {
  const { t } = useLang();
  return (
    <WazuhShell>
      <WazuhPageHeader
        kicker="Wazuh · Deteção"
        titlePt="Regras & Interpretação de Eventos"
        titleEn="Rules & Event Interpretation"
        descPt="Níveis de severidade, escrita de regras de correlação em local_rules.xml, afinação de falsos positivos e Active Response ligado ao motor SOAR do laboratório."
        descEn="Severity levels, writing correlation rules in local_rules.xml, false-positive tuning and Active Response wired into the lab SOAR engine."
      />
      <div className="space-y-4">
        {RULE_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
      <div className="mt-6 rounded-xl border border-border/60 bg-card/40 p-4 text-sm text-muted-foreground leading-relaxed">
        {t(
          "Ordem de trabalho: identificar o rule.id base → validar com wazuh-logtest → escrever a regra local com ID ≥ 100000 → reiniciar o manager → reproduzir o ataque a partir da VLAN 99 → confirmar nível, MITRE e Active Response.",
          "Working order: find the base rule.id → validate with wazuh-logtest → write the local rule with ID ≥ 100000 → restart the manager → replay the attack from VLAN 99 → confirm level, MITRE and Active Response.",
        )}
      </div>
    </WazuhShell>
  );
}
