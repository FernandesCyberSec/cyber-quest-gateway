import ToolPhasesPage, { type Phase } from "../components/ToolPhasesPage";
import { Swords, ShieldCheck, GitCompareArrows, BarChart3 } from "lucide-react";
import { PT_ } from "../components/phaseExplanations";

const PHASES: Phase[] = [
  {
    id: "emulate", pt: "Emulação adversária", en: "Adversary emulation",
    icon: Swords, accent: "accent",
    items: [
      { tool: "atomic-red-team", cmd: "Invoke-AtomicTest T1003.001 -CheckPrereqs", pt: "Atomic Red Team — testes ligeiros por TTP", en: "Atomic Red Team — lightweight tests per TTP", level: "basico", explain: PT_.atomic },
      { tool: "caldera", cmd: "# server.py + agente Sandcat → operação automatizada", pt: "MITRE Caldera — emulação automatizada", en: "MITRE Caldera — automated emulation", level: "intermedio", explain: PT_.calderaP },
      { tool: "stratus-red-team", cmd: "stratus warmup aws.credential-access.ec2-get-password-data", pt: "Emulação de TTPs em ambientes cloud", en: "Cloud-native TTP emulation", level: "avancado", explain: PT_.stratus },
      { tool: "prelude-operator", cmd: "# Prelude Operator Community (sucessor do Caldera p/ CI)", pt: "Emulação adversária contínua (open-source)", en: "Continuous adversary emulation (open-source)", level: "avancado", explain: PT_.prelude },
      { tool: "infection-monkey", cmd: "# Infection Monkey (Akamai/Guardicore) — testa segmentação", pt: "Testa segmentação de rede sem destruir dados", en: "Tests network segmentation without destroying data", level: "intermedio", explain: PT_.infection },
      { tool: "metta", cmd: "metta playbook.yml", pt: "Framework Uber: simulação simples por playbook YAML", en: "Uber framework: simple per-playbook YAML simulation", level: "intermedio", explain: PT_.metta },
    ],
  },
  {
    id: "detect", pt: "Validação de deteções", en: "Detection validation",
    icon: ShieldCheck, accent: "primary",
    items: [
      { tool: "sigma", cmd: "# Confirma se a regra Sigma dispara para a TTP emulada", pt: "Mapeia ataque ↔ deteção e mede coverage", en: "Map attack ↔ detection and measure coverage", level: "intermedio", explain: PT_.sigmaP },
      { tool: "atomic-test-harnesses", cmd: "# Harness PowerShell para repetir o teste com variações", pt: "Variações da TTP para evitar overfitting da regra", en: "TTP variations to avoid rule overfitting", level: "avancado", explain: PT_.harness },
    ],
  },
  {
    id: "map", pt: "Mapeamento MITRE ATT&CK", en: "MITRE ATT&CK mapping",
    icon: GitCompareArrows, accent: "accent",
    items: [
      { tool: "attack-navigator", cmd: "# Heatmap de cobertura por tática/técnica", pt: "Visualização da cobertura defensiva", en: "Visualise defensive coverage", level: "basico", explain: PT_.navigator },
      { tool: "vects", cmd: "# VECTR — gestão open-source de exercícios purple", pt: "Acompanha resultados de cada cenário", en: "Track each scenario's results", level: "intermedio", explain: PT_.vectr },
    ],
  },
  {
    id: "metrics", pt: "Métricas & melhoria contínua", en: "Metrics & continuous improvement",
    icon: BarChart3, accent: "primary",
    items: [
      { tool: "kpi", cmd: "# MTTD · MTTR · % de TTPs detetadas", pt: "KPIs típicos de purple teaming", en: "Typical purple teaming KPIs", level: "basico", explain: PT_.kpi },
      { tool: "report", cmd: "# Após cada exercício: gap → ação → owner → prazo", pt: "Loop fechado de melhoria detetiva/preventiva", en: "Closed-loop detection/prevention improvement", level: "basico", explain: PT_.report },
    ],
  },
];

export default function PurpleTeamingPage() {
  return (
    <ToolPhasesPage
      toolKey="purple-teaming"
      eyebrow="Blue Team · Purple"
      titlePt="Purple Teaming & Adversary Emulation"
      titleEn="Purple Teaming & Adversary Emulation"
      descriptionPt="Exercícios colaborativos red↔blue para validar e melhorar deteções. Atomic Red Team, Caldera, Prelude Operator, Infection Monkey, Metta, ATT&CK Navigator e VECTR."
      descriptionEn="Collaborative red↔blue exercises to validate and improve detections. Atomic Red Team, Caldera, Prelude Operator, Infection Monkey, Metta, ATT&CK Navigator and VECTR."
      phases={PHASES}
    />
  );
}
