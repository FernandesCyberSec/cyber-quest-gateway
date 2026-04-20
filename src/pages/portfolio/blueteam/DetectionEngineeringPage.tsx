import ToolPhasesPage, { type Phase } from "../components/ToolPhasesPage";
import { FileCode, ShieldCheck, GitMerge, TestTube } from "lucide-react";
import { DE } from "../components/phaseExplanations";

const PHASES: Phase[] = [
  {
    id: "sigma", pt: "Regras Sigma (vendor-neutral)", en: "Sigma rules (vendor-neutral)",
    icon: FileCode, accent: "primary",
    items: [
      { tool: "sigma", cmd: "title: Suspicious WMIC Process Call Create\nlogsource:\n  product: windows\n  category: process_creation\ndetection:\n  selection:\n    Image|endswith: \\wmic.exe\n    CommandLine|contains: process call create\n  condition: selection\nlevel: high", pt: "Estrutura YAML Sigma para deteção de WMIC abuse", en: "Sigma YAML structure to detect WMIC abuse", level: "intermedio", explain: DE.sigmaRule },
      { tool: "sigma-cli", cmd: "sigma convert -t splunk regra.yml", pt: "Converte regra Sigma para SPL/KQL/Elastic", en: "Convert Sigma rule to SPL/KQL/Elastic", level: "basico", explain: DE.sigmaCli },
    ],
  },
  {
    id: "yara", pt: "Regras YARA (ficheiros & memória)", en: "YARA rules (files & memory)",
    icon: ShieldCheck, accent: "accent",
    items: [
      { tool: "yara", cmd: "rule Suspicious_PS_Loader {\n  strings:\n    $a = \"FromBase64String\" wide\n    $b = \"Reflection.Assembly\" wide\n  condition:\n    all of them\n}", pt: "Regra YARA mínima para loaders PowerShell", en: "Minimal YARA rule for PowerShell loaders", level: "intermedio", explain: DE.yara },
      { tool: "yara", cmd: "yara -r regras/ /amostras/", pt: "Scan recursivo de amostras (lab isolado)", en: "Recursive sample scan (isolated lab)", level: "basico", explain: DE.yaraScan },
    ],
  },
  {
    id: "lifecycle", pt: "Ciclo de vida de regras", en: "Detection lifecycle",
    icon: GitMerge, accent: "primary",
    items: [
      { tool: "git", cmd: "git commit -m 'detect(t1059.001): PS encoded'", pt: "Detection-as-code: versiona regras em Git", en: "Detection-as-code: version rules in Git", level: "basico", explain: DE.git },
      { tool: "ci", cmd: "# pytest + sigma test framework", pt: "Pipelines CI para testar regras automaticamente", en: "CI pipelines to automatically test rules", level: "intermedio", explain: DE.ci },
    ],
  },
  {
    id: "validate", pt: "Validação & alerting", en: "Validation & alerting",
    icon: TestTube, accent: "accent",
    items: [
      { tool: "atomic-red-team", cmd: "Invoke-AtomicTest T1059.001-1", pt: "Atomic Red Team simula a TTP para validar a regra", en: "Atomic Red Team simulates the TTP to validate the rule", level: "intermedio", explain: DE.atomicValidate },
      { tool: "caldera", cmd: "# MITRE Caldera — agentes para emulação adversária", pt: "Plataforma open-source de emulação adversária", en: "Open-source adversary emulation platform", level: "avancado", explain: DE.caldera },
      { tool: "panther", cmd: "# detection-as-code Python (Panther Community)", pt: "Detection-as-code para SIEMs cloud-native", en: "Detection-as-code for cloud-native SIEMs", level: "avancado", explain: DE.panther },
      { tool: "elastalert", cmd: "elastalert-test-rule rule.yml", pt: "Alerting open-source sobre Elasticsearch", en: "Open-source alerting over Elasticsearch", level: "intermedio", explain: DE.elastalert },
      { tool: "ossec", cmd: "/var/ossec/bin/ossec-control restart", pt: "HIDS open-source com FIM e rootkit-check", en: "Open-source HIDS with FIM and rootkit-check", level: "basico", explain: DE.ossec },
    ],
  },
];

export default function DetectionEngineeringPage() {
  return (
    <ToolPhasesPage
      toolKey="detection-engineering"
      eyebrow="Blue Team · Detect Eng"
      titlePt="Detection Engineering"
      titleEn="Detection Engineering"
      descriptionPt="Engenharia de deteções com regras Sigma e YARA, ciclo de vida em Git e validação com Atomic Red Team / Caldera."
      descriptionEn="Detection engineering with Sigma and YARA rules, Git-based lifecycle and validation with Atomic Red Team / Caldera."
      phases={PHASES}
    />
  );
}
