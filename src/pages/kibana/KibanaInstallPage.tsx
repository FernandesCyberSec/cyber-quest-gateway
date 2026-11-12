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
        descPt="Instalação do Kibana na VLAN 10 (SERVERS) ligado ao Elasticsearch, configuração de kibana.yml e TLS, enrollment token, criação de data views, Spaces e utilizadores com roles mínimos. Cada bloco tem comandos reais e explicação passo-a-passo."
        descEn="Kibana install on VLAN 10 (SERVERS) connected to Elasticsearch, kibana.yml and TLS setup, enrollment token, data views, Spaces and least-privilege roles. Each block ships real commands and a step-by-step explanation."
      />
      <div className="space-y-4">
        {INSTALL_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
    </KibanaShell>
  );
}
