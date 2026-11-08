import { KibanaShell, KibanaPageHeader } from "./KibanaLayout";
import { InstructionBlockCard } from "./components/InstructionBlockCard";
import { INSTALL_BLOCKS } from "./data/kibanaData";

export default function KibanaInstallPage() {
  return (
    <KibanaShell>
      <KibanaPageHeader
        kicker="Kibana · Setup"
        titlePt="Instalação & Agentes"
        titleEn="Install & Agents"
        descPt="Instalação de Kibanasearch e Kibana na VLAN 10 (SERVERS), Fleet Server, Kibana Agent em Linux e Windows com Kibana Defend, e ingestão de syslog de equipamentos de rede sem agente. Cada bloco tem comandos reais e explicação passo-a-passo."
        descEn="Kibanasearch and Kibana install on VLAN 10 (SERVERS), Fleet Server, Kibana Agent on Linux and Windows with Kibana Defend, and syslog ingestion for agentless network gear. Each block ships real commands and a step-by-step explanation."
      />
      <div className="space-y-4">
        {INSTALL_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
    </KibanaShell>
  );
}
