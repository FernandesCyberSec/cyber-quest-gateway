import { CopyCode } from "./CopyCode";

export function InstallGuide() {
  return (
    <section id="instalar" aria-labelledby="cs-install" className="scroll-mt-20 space-y-4">
      <h2 id="cs-install" className="text-lg font-semibold text-foreground">Como instalar</h2>
      <div role="note" className="rounded-lg border border-warning/40 bg-warning/10 p-3 text-sm font-medium text-foreground">Testa sempre numa máquina virtual.</div>
      <h3 className="font-semibold text-foreground">Linux (Ubuntu/Debian/Mint)</h3>
      <CopyCode code={"git clone https://github.com/FernandesCyberSec/cybershield-dfir.git && cd cybershield-dfir\nsha256sum -c SHA256SUMS.txt\nsudo bash linux/install-linux.sh"} />
      <p className="text-sm text-muted-foreground">Opcional (consola e relatórios PDF):</p>
      <CopyCode code="sudo apt install python3-tk python3-reportlab" />
      <p className="text-sm text-muted-foreground">Uso diário:</p>
      <CopyCode code={"sudo cybershield --verify\ncybershield --list\ncybershield --triage\ncybershield --demo\nsudo cybershield --block 1.2.3.4\ncybershield --notify"} />
      <h3 className="font-semibold text-foreground">Windows 10/11/Server (como Administrador)</h3>
      <CopyCode code={"windows\\install-windows.bat"} />
      <p className="text-sm text-muted-foreground">Depois, numa PowerShell elevada:</p>
      <CopyCode code={'& "$env:ProgramFiles\\CyberShield\\cybershield_win.ps1" -Verify\n& "$env:ProgramFiles\\CyberShield\\cybershield_win.ps1" -List\n& "$env:ProgramFiles\\CyberShield\\cybershield_win.ps1" -Triage\n& "$env:ProgramFiles\\CyberShield\\cybershield_win.ps1" -Demo\n& "$env:ProgramFiles\\CyberShield\\cybershield_win.ps1" -Block <IP>'} />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border/60 bg-card/50 p-3 text-sm"><strong className="text-foreground">Perfil LAB</strong><p className="text-muted-foreground">Todos os alertas vão para triagem — ideal para aprender.</p></div>
        <div className="rounded-lg border border-border/60 bg-card/50 p-3 text-sm"><strong className="text-foreground">Perfil PROD</strong><p className="text-muted-foreground">Só alertas com score ≥ 7.0 vão para triagem.</p></div>
      </div>
    </section>
  );
}
