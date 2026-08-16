import { WazuhShell, WazuhPageHeader } from "./WazuhLayout";
import { InstructionBlockCard } from "./components/InstructionBlockCard";
import { INSTALL_BLOCKS } from "./data/wazuhLab";

export default function WazuhInstallPage() {
  return (
    <WazuhShell>
      <WazuhPageHeader
        kicker="Wazuh · Setup"
        titlePt="Instalação & Agentes"
        titleEn="Install & Agents"
        descPt="Instalação da stack all-in-one na VLAN 10 (SERVERS), agentes Linux e Windows, e ingestão de syslog de equipamentos de rede sem agente. Cada bloco tem comandos reais e explicação passo-a-passo."
        descEn="All-in-one stack install on VLAN 10 (SERVERS), Linux and Windows agents, and syslog ingestion for agentless network gear. Each block ships real commands and a step-by-step explanation."
      />
      <div className="space-y-4">
        {INSTALL_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
    </WazuhShell>
  );
}
