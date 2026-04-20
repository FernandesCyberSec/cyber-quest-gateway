import ToolPhasesPage, { type Phase } from "../components/ToolPhasesPage";
import { Search, Database, GitBranch, ListChecks } from "lucide-react";
import { TH } from "../components/phaseExplanations";

const PHASES: Phase[] = [
  {
    id: "hypothesis", pt: "Formulação de hipóteses", en: "Hypothesis formulation",
    icon: GitBranch, accent: "primary",
    items: [
      { tool: "MITRE ATT&CK", cmd: "# Mapeia hipótese a TTP, ex.: T1059.001 PowerShell", pt: "Define hipótese baseada em TTP MITRE conhecido", en: "Define hypothesis based on a known MITRE TTP", level: "basico", explain: TH.mitre },
      { tool: "diamond-model", cmd: "# Adversário · Capacidade · Infra · Vítima", pt: "Modelo Diamond para enquadrar a hipótese", en: "Diamond Model to frame the hypothesis", level: "intermedio", explain: TH.diamond },
    ],
  },
  {
    id: "queries", pt: "Queries de hunting (Sigma/KQL)", en: "Hunting queries (Sigma/KQL)",
    icon: Search, accent: "accent",
    items: [
      { tool: "sigma", cmd: "title: Suspicious PowerShell EncodedCommand\ndetection:\n  selection:\n    Image|endswith: \\powershell.exe\n    CommandLine|contains: -enc\n  condition: selection", pt: "Regra Sigma genérica para PowerShell encoded", en: "Generic Sigma rule for encoded PowerShell", level: "intermedio", explain: TH.sigma },
      { tool: "kql", cmd: "DeviceProcessEvents\n| where FileName =~ \"powershell.exe\"\n| where ProcessCommandLine has \"-enc\"\n| project Timestamp, DeviceName, AccountName, ProcessCommandLine", pt: "Equivalente em KQL (Defender / Sentinel)", en: "Equivalent in KQL (Defender / Sentinel)", level: "intermedio", explain: TH.kql },
      { tool: "spl", cmd: "index=wineventlog EventCode=4688\n| search CommandLine=\"*-enc *\"\n| stats count by host, user, CommandLine", pt: "Equivalente em SPL (Splunk)", en: "Equivalent in SPL (Splunk)", level: "intermedio", explain: TH.spl },
    ],
  },
  {
    id: "datasets", pt: "Fontes de dados (open-source)", en: "Data sources (open-source)",
    icon: Database, accent: "primary",
    items: [
      { tool: "wazuh", cmd: "# Wazuh agents → manager → Kibana", pt: "Open-source XDR/SIEM ideal para hunting em laboratório", en: "Open-source XDR/SIEM ideal for lab hunting", level: "basico", explain: TH.wazuh },
      { tool: "elk", cmd: "# Elasticsearch + Logstash + Kibana (free tier)", pt: "Stack ELK para indexar logs Sysmon/Auditbeat", en: "ELK stack to index Sysmon/Auditbeat logs", level: "intermedio", explain: TH.elk },
      { tool: "sysmon", cmd: "sysmon -accepteula -i sysmonconfig.xml", pt: "Telemetria Windows detalhada (config @SwiftOnSecurity)", en: "Detailed Windows telemetry (@SwiftOnSecurity config)", level: "basico", explain: TH.sysmon },
    ],
  },
  {
    id: "tracking", pt: "Documentação & repetição", en: "Documentation & repeatability",
    icon: ListChecks, accent: "accent",
    items: [
      { tool: "huntpedia", pt: "Catálogo aberto de hipóteses de hunting", en: "Open catalogue of hunting hypotheses", cmd: "# Consulta playbooks comunitários (TaHiTI, PEAK)", level: "basico", explain: TH.huntpedia },
      { tool: "jupyter", cmd: "jupyter lab  # notebooks com pandas + msticpy", pt: "Notebooks reproduzíveis para análise forense", en: "Reproducible notebooks for forensic analysis", level: "intermedio", explain: TH.jupyter },
      { tool: "hayabusa", cmd: "hayabusa csv-timeline -d evtx/ -o timeline.csv", pt: "Hunter rápido em Rust com 3000+ regras Sigma", en: "Fast Rust hunter with 3000+ bundled Sigma rules", level: "intermedio", explain: TH.hayabusa },
      { tool: "velociraptor", cmd: "# velociraptor server + agentes em endpoints", pt: "DFIR & hunting em massa baseado em VQL", en: "Fleet-wide DFIR & hunting based on VQL", level: "avancado", explain: TH.velociraptor },
      { tool: "thehive", cmd: "# Cria caso, importa observables, liga ao Cortex", pt: "SIRP open-source para gerir cases de hunt", en: "Open-source SIRP to manage hunt cases", level: "intermedio", explain: TH.thehive },
    ],
  },
];

export default function ThreatHuntingPage() {
  return (
    <ToolPhasesPage
      toolKey="threat-hunting"
      eyebrow="Blue Team · Hunting"
      titlePt="Threat Hunting"
      titleEn="Threat Hunting"
      descriptionPt="Caça proativa a ameaças usando hipóteses baseadas em MITRE ATT&CK e queries Sigma/KQL/SPL. Apenas ferramentas open-source / freeware."
      descriptionEn="Proactive threat hunting using MITRE ATT&CK hypotheses and Sigma/KQL/SPL queries. Open-source / freeware tools only."
      phases={PHASES}
    />
  );
}
