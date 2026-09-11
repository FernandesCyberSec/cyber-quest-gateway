import { ElasticShell, ElasticPageHeader } from "./ElasticLayout";
import { InstructionBlockCard } from "./components/InstructionBlockCard";
import { INSTALL_BLOCKS } from "./data/elasticLab";

export default function ElasticInstallPage() {
  return (
    <ElasticShell>
      <ElasticPageHeader
        kicker="Elastic · Setup"
        titlePt="Instalação & Agentes"
        titleEn="Install & Agents"
        descPt="Instalação de Elasticsearch e Kibana na VLAN 10 (SERVERS), Fleet Server, Elastic Agent em Linux e Windows com Elastic Defend, e ingestão de syslog de equipamentos de rede sem agente. Cada bloco tem comandos reais e explicação passo-a-passo."
        descEn="Elasticsearch and Kibana install on VLAN 10 (SERVERS), Fleet Server, Elastic Agent on Linux and Windows with Elastic Defend, and syslog ingestion for agentless network gear. Each block ships real commands and a step-by-step explanation."
      />
      <div className="space-y-4">
        {INSTALL_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
    </ElasticShell>
  );
}
