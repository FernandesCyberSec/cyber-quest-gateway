import { ZapShell, ZapPageHeader } from "./ZapLayout";
import { InstructionBlockCard } from "./components/InstructionBlockCard";
import { RULE_BLOCKS } from "./data/zapLab";
import { useLang } from "@/contexts/LanguageContext";

export default function ZapConfigsPage() {
  const { t } = useLang();
  return (
    <ZapShell>
      <ZapPageHeader
        kicker="ZAP · Deteção"
        titlePt="Scan Configs, NVTs & Afinação"
        titleEn="Scan Configs, NVTs & Tuning"
        descPt="Que configuração de scan usar em cada zona, como interpretar CVSS e QoD, tratar falsos positivos com overrides e notas, escrever um NVT próprio em NASL e fechar o ciclo até à remediação validada."
        descEn="Which scan config to use per zone, how to read CVSS and QoD, handle false positives with overrides and notes, write your own NASL NVT and close the loop through validated remediation."
      />
      <div className="space-y-4">
        {RULE_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
      <div className="mt-6 rounded-xl border border-border/60 bg-card/40 p-4 text-sm text-muted-foreground leading-relaxed">
        {t(
          "Ordem de trabalho: clonar a config adequada → validar credenciais num host → correr a tarefa da VLAN → filtrar qod>=70 → validar manualmente os High → documentar overrides → atribuir prazos de SLA (com override KEV) → aplicar patches → Delta report como prova de fecho.",
          "Working order: clone the right config → validate credentials on one host → run the VLAN task → filter qod>=70 → manually validate the Highs → document overrides → assign SLA deadlines (with KEV override) → apply patches → Delta report as closure evidence.",
        )}
      </div>
    </ZapShell>
  );
}
