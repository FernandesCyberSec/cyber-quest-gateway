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
        descPt="Instalação de Suricatasearch e Kibana na VLAN 10 (SERVERS), Fleet Server, Suricata Agent em Linux e Windows com Suricata Defend, e ingestão de syslog de equipamentos de rede sem agente. Cada bloco tem comandos reais e explicação passo-a-passo."
        descEn="Suricatasearch and Kibana install on VLAN 10 (SERVERS), Fleet Server, Suricata Agent on Linux and Windows with Suricata Defend, and syslog ingestion for agentless network gear. Each block ships real commands and a step-by-step explanation."
      />
      <div className="space-y-4">
        {INSTALL_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
    </SuricataShell>
  );
}
