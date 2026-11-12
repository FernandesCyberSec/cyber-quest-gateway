import { SuricataShell, SuricataPageHeader } from "./SuricataLayout";
import { InstructionBlockCard } from "./components/InstructionBlockCard";
import { INSTALL_BLOCKS } from "./data/suricataLab";

export default function SuricataInstallPage() {
  return (
    <SuricataShell>
      <SuricataPageHeader
        kicker="Suricata · Setup"
        titlePt="Instalação & Agentes"
        titleEn="Install & Agents"
        descPt="Instalação do Suricata na VLAN de monitorização (SPAN/TAP), configuração de suricata.yaml e HOME_NET, atualização de regras com suricata-update (ET Open), modo IPS inline com NFQUEUE e envio do EVE JSON para o SIEM. Cada bloco tem comandos reais e explicação passo-a-passo."
        descEn="Suricata install on the monitoring VLAN (SPAN/TAP), suricata.yaml and HOME_NET setup, rule updates with suricata-update (ET Open), inline IPS mode with NFQUEUE and EVE JSON shipping to the SIEM. Each block ships real commands and a step-by-step explanation."
      />
      <div className="space-y-4">
        {INSTALL_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
    </SuricataShell>
  );
}
