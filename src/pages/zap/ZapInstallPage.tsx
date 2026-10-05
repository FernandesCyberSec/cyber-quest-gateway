import { ZapShell, ZapPageHeader } from "./ZapLayout";
import { InstructionBlockCard } from "./components/InstructionBlockCard";
import { INSTALL_BLOCKS } from "./data/zapLab";

export default function ZapInstallPage() {
  return (
    <ZapShell>
      <ZapPageHeader
        kicker="ZAP · Setup"
        titlePt="Instalação, Contextos & Scans"
        titleEn="Install, Contexts & Scans"
        descPt="Instalação do ZAP na VLAN 90 (SECOPS), API protegida, contextos com autenticação, baseline/full/API scan em Docker e automação para CI/CD e SIEM. Cada bloco tem comandos reais e explicação passo-a-passo."
        descEn="ZAP install on VLAN 90 (SECOPS), protected API, authenticated contexts, baseline/full/API scans in Docker and automation for CI/CD and SIEM. Each block ships real commands and a step-by-step explanation."
      />
      <div className="space-y-4">
        {INSTALL_BLOCKS.map((b) => <InstructionBlockCard key={b.id} block={b} />)}
      </div>
    </ZapShell>
  );
}
