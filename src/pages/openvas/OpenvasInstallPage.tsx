import { OpenvasShell, OpenvasPageHeader } from "./OpenvasLayout";
import { InstructionBlockCard } from "./components/InstructionBlockCard";
import { INSTALL_BLOCKS } from "./data/openvasLab";

export default function OpenvasInstallPage() {
  return (
    <OpenvasShell>
      <OpenvasPageHeader
        kicker="OpenVAS · Setup"
        titlePt="Instalação, Feeds, Alvos & Tarefas"
        titleEn="Install, Feeds, Targets & Tasks"
        descPt="Instalação do Greenbone Community Edition na VLAN 90 (SECOPS), sincronização dos feeds NVT/SCAP/CERT, criação de alvos por VLAN, credenciais para scan autenticado, agendamentos e automação via GMP. Cada bloco tem comandos reais e explicação passo-a-passo."
        descEn="Greenbone Community Edition install on VLAN 90 (SECOPS), NVT/SCAP/CERT feed sync, per-VLAN targets, credentials for authenticated scanning, schedules and GMP automation. Each block ships real commands and a step-by-step explanation."
      />
      <div className="space-y-4">
        {INSTALL_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
    </OpenvasShell>
  );
}
