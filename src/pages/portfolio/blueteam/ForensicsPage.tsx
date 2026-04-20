import ToolPhasesPage, { type Phase } from "../components/ToolPhasesPage";
import { HardDrive, MemoryStick, FileSearch, Lock } from "lucide-react";
import { FX } from "../components/phaseExplanations";

const PHASES: Phase[] = [
  {
    id: "acquisition", pt: "Aquisição & cadeia de custódia", en: "Acquisition & chain of custody",
    icon: Lock, accent: "primary",
    items: [
      { tool: "dd", cmd: "dd if=/dev/sdb of=/case/img.dd bs=4M status=progress conv=noerror,sync", pt: "Imagem bit-a-bit (sempre com hash SHA-256 antes/depois)", en: "Bit-by-bit image (always SHA-256 hash before/after)", level: "basico", explain: FX.dd },
      { tool: "sha256sum", cmd: "sha256sum /case/img.dd > img.sha256", pt: "Garante integridade — base da cadeia de custódia", en: "Ensures integrity — basis of chain of custody", level: "basico", explain: FX.hash },
      { tool: "guymager", cmd: "# GUI livre para aquisição forense (E01/dd)", pt: "Alternativa gráfica open-source ao dd/FTK Imager", en: "Open-source GUI alternative to dd/FTK Imager", level: "basico", explain: FX.guymager },
    ],
  },
  {
    id: "memory", pt: "Análise de memória", en: "Memory analysis",
    icon: MemoryStick, accent: "accent",
    items: [
      { tool: "volatility3", cmd: "vol -f mem.raw windows.pslist", pt: "Lista processos a partir de dump de RAM", en: "List processes from a RAM dump", level: "intermedio", explain: FX.volPslist },
      { tool: "volatility3", cmd: "vol -f mem.raw windows.malfind", pt: "Procura código injectado em processos", en: "Find injected code inside processes", level: "intermedio", explain: FX.volMalfind },
      { tool: "volatility3", cmd: "vol -f mem.raw windows.netscan", pt: "Conexões de rede ativas no momento do dump", en: "Network connections active at dump time", level: "intermedio", explain: FX.volNetscan },
    ],
  },
  {
    id: "disk", pt: "Análise de disco & artefactos", en: "Disk & artefact analysis",
    icon: HardDrive, accent: "primary",
    items: [
      { tool: "autopsy", cmd: "# Autopsy 4.x — GUI para Sleuth Kit", pt: "Triage forense de discos (timeline, keyword, hash)", en: "Forensic disk triage (timeline, keyword, hash)", level: "basico", explain: FX.autopsy },
      { tool: "plaso", cmd: "log2timeline.py timeline.plaso /evidence", pt: "Super-timeline de eventos forense (Plaso)", en: "Forensic super-timeline (Plaso)", level: "avancado", explain: FX.plaso },
      { tool: "regripper", cmd: "rip.pl -r SOFTWARE -f software", pt: "Extracção de plugins do registo Windows", en: "Windows registry plugin extraction", level: "intermedio", explain: FX.regripper },
    ],
  },
  {
    id: "logs", pt: "Análise de logs Windows / Linux", en: "Windows / Linux log analysis",
    icon: FileSearch, accent: "accent",
    items: [
      { tool: "evtxecmd", cmd: "EvtxECmd.exe -d C:\\Logs --csv ./out", pt: "Converte EVTX para CSV (Eric Zimmerman)", en: "Convert EVTX to CSV (Eric Zimmerman)", level: "intermedio", explain: FX.evtxecmd },
      { tool: "chainsaw", cmd: "chainsaw hunt evtx/ -s sigma/ -m mapping.yml", pt: "Hunting rápido em EVTX com regras Sigma", en: "Fast EVTX hunting with Sigma rules", level: "intermedio", explain: FX.chainsaw },
      { tool: "auditd", cmd: "ausearch -k execve -ts today", pt: "Pesquisa eventos execve em logs auditd Linux", en: "Search execve events in Linux auditd logs", level: "basico", explain: FX.auditd },
    ],
  },
];

export default function ForensicsPage() {
  return (
    <ToolPhasesPage
      toolKey="forensics-memory"
      eyebrow="Blue Team · DFIR"
      titlePt="Forensics & Memory Analysis"
      titleEn="Forensics & Memory Analysis"
      descriptionPt="Aquisição forense, análise de memória (Volatility), disco (Autopsy/Plaso) e logs Windows/Linux. 100% open-source."
      descriptionEn="Forensic acquisition, memory analysis (Volatility), disk (Autopsy/Plaso) and Windows/Linux logs. 100% open-source."
      phases={PHASES}
    />
  );
}
