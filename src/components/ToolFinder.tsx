import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

type Entry = { name: string; route: string; areaPt: string; areaEn: string; aliases?: string[] };

const INDEX: Entry[] = [
  { name: "CyberShield DFIR", route: "/projetos/cybershield-dfir", areaPt: "Projetos · DFIR", areaEn: "Projects · DFIR", aliases: ["cybershield", "dfir", "sigma", "triagem", "forense"] },
  { name: "Quiz · CyberShield DFIR", route: "/projetos/cybershield-dfir#estudo", areaPt: "Quiz", areaEn: "Quiz", aliases: ["cybershield", "quiz", "flashcards"] },
  { name: "Cyber Risk Assessment", route: "/gestao-risco/cyber-risk-assessment", areaPt: "Avaliação de Risco", areaEn: "Risk Assessment", aliases: ["risco", "avaliação", "assessment", "matriz", "ale", "fair", "27005"] },
  { name: "Cyber Risk Management", route: "/gestao-risco/cyber-risk-management", areaPt: "Gestão de Risco", areaEn: "Risk Management", aliases: ["risco", "gestão", "management", "risk register", "kri", "tratamento", "govern"] },
  { name: "Quiz · Cyber Risk Assessment", route: "/gestao-risco/cyber-risk-assessment", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "risco", "assessment"] },
  { name: "Quiz · Cyber Risk Management", route: "/gestao-risco/cyber-risk-management", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "risco", "management"] },
  // Pentest / Tools
  { name: "Nmap", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools" },
  { name: "Wireshark", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools" },
  { name: "Burp Suite", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["burpsuite", "burp"] },
  { name: "Metasploit", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["msfconsole"] },
  { name: "Hashcat", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["john"] },
  // SIEM / EDR / XDR
  { name: "Splunk", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "Wazuh", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "CrowdStrike", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM", aliases: ["falcon"] },
  { name: "Elastic Security", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM", aliases: ["elastic", "elk"] },
  { name: "Microsoft Defender XDR", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM", aliases: ["defender", "mde"] },
  { name: "Cortex XDR", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM", aliases: ["palo alto"] },
  { name: "SentinelOne", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "QRadar", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM", aliases: ["ibm"] },
  { name: "Trend Micro", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "Fidelis", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "OSSEC", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "OpenXDR", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "TheHive", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "n8n", route: "/siem", areaPt: "SOAR", areaEn: "SOAR" },
  // OSINT
  { name: "Maltego", route: "/osint", areaPt: "OSINT", areaEn: "OSINT" },
  { name: "Shodan", route: "/osint", areaPt: "OSINT", areaEn: "OSINT" },
  { name: "theHarvester", route: "/osint", areaPt: "OSINT", areaEn: "OSINT", aliases: ["harvester"] },
  { name: "Recon-ng", route: "/osint", areaPt: "OSINT", areaEn: "OSINT", aliases: ["reconng"] },
  { name: "SpiderFoot", route: "/osint", areaPt: "OSINT", areaEn: "OSINT" },
  // GRC
  { name: "CISO Assistant", route: "/grc", areaPt: "GRC", areaEn: "GRC" },
  { name: "DefectDojo", route: "/grc", areaPt: "GRC", areaEn: "GRC" },
  { name: "Eramba", route: "/grc", areaPt: "GRC", areaEn: "GRC" },
  { name: "OpenRMF", route: "/grc", areaPt: "GRC", areaEn: "GRC" },
  { name: "SimpleRisk", route: "/grc", areaPt: "GRC", areaEn: "GRC" },
  // Programming
  { name: "Bash", route: "/programacao", areaPt: "Programação", areaEn: "Programming" },
  { name: "Python", route: "/programacao", areaPt: "Programação", areaEn: "Programming" },
  { name: "PowerShell", route: "/programacao", areaPt: "Programação", areaEn: "Programming" },
  { name: "Go", route: "/programacao", areaPt: "Programação", areaEn: "Programming", aliases: ["golang"] },
  { name: "Rust", route: "/programacao", areaPt: "Programação", areaEn: "Programming" },
  { name: "SQL", route: "/programacao", areaPt: "Programação", areaEn: "Programming" },
  // Networks
  { name: "Cisco IOS", route: "/redes", areaPt: "Redes", areaEn: "Networks", aliases: ["cisco", "vlan"] },
  // Distros
  { name: "Kali Linux", route: "/kali-parrot", areaPt: "Distros", areaEn: "Distros", aliases: ["kali"] },
  { name: "Parrot OS", route: "/kali-parrot", areaPt: "Distros", areaEn: "Distros", aliases: ["parrot"] },
  // Centers
  { name: "SOC Dashboard", route: "/soc", areaPt: "Operações", areaEn: "Operations" },
  { name: "Junior Edge", route: "/portfolio/junior-edge", areaPt: "Toolkit", areaEn: "Toolkit" },
  { name: "Smart Cities", route: "/portfolio/smart-cities", areaPt: "Toolkit", areaEn: "Toolkit", aliases: ["iot", "ot", "ics", "modbus", "lorawan", "mqtt", "fiware"] },
  { name: "SecOps Center", route: "/portfolio", areaPt: "Centro", areaEn: "Center" },
  { name: "GRC Center", route: "/grc-center", areaPt: "Centro", areaEn: "Center" },
  { name: "OSINT Center", route: "/osint-center", areaPt: "Centro", areaEn: "Center" },
  { name: "ITSM Center", route: "/itsm-center", areaPt: "Centro", areaEn: "Center" },
  { name: "CVSS Calculator", route: "/portfolio/junior-edge", areaPt: "Junior Edge", areaEn: "Junior Edge", aliases: ["cvss"] },
  { name: "NIST CSF 2.0", route: "/portfolio/junior-edge", areaPt: "Junior Edge", areaEn: "Junior Edge", aliases: ["csf", "nist"] },
  { name: "Phishing Header Analyzer", route: "/portfolio/junior-edge", areaPt: "Junior Edge", areaEn: "Junior Edge", aliases: ["spf", "dkim", "dmarc"] },
  { name: "CISA KEV", route: "/portfolio/junior-edge", areaPt: "Junior Edge", areaEn: "Junior Edge", aliases: ["kev", "cisa"] },
  // Disambiguation: "comandos"
  { name: "Comandos — Linux (Redes)", route: "/redes", areaPt: "Redes", areaEn: "Networks", aliases: ["comandos", "comandos linux", "linux"] },
  { name: "Comandos — Windows (Redes)", route: "/redes", areaPt: "Redes", areaEn: "Networks", aliases: ["comandos", "comandos windows", "windows"] },
  { name: "Comandos — Bash", route: "/programacao", areaPt: "Programação", areaEn: "Programming", aliases: ["comandos", "bash"] },
  { name: "Comandos — PowerShell", route: "/programacao", areaPt: "Programação", areaEn: "Programming", aliases: ["comandos", "powershell", "ps"] },
  { name: "Comandos — Nmap", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["comandos", "nmap"] },
  { name: "Comandos — Wireshark", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["comandos", "wireshark", "tshark"] },
  { name: "Comandos — Metasploit", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["comandos", "msf", "metasploit"] },
  { name: "Comandos — Cisco IOS", route: "/redes", areaPt: "Redes", areaEn: "Networks", aliases: ["comandos", "cisco", "ios"] },

  // Legislação / Normas
  { name: "Legislação · NIS2", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["nis2", "diretiva", "lei"] },
  { name: "Legislação · DORA", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["dora", "fintech"] },
  { name: "Legislação · RGPD / GDPR", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["rgpd", "gdpr", "privacidade"] },
  { name: "Legislação · ISO 27001", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["iso", "27001", "isms"] },
  { name: "Legislação · ISO 20000", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["iso", "20000", "itsm"] },
  { name: "Legislação · ISO 27013", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["iso", "27013"] },
  { name: "Legislação · NIST CSF 2.0", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["nist", "csf"] },
  { name: "Legislação · ISA/IEC 62443 (OT)", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["iec", "62443", "isa", "ot", "iacs"] },
  { name: "Legislação · COBIT", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["cobit", "governance"] },
  { name: "Legislação · ITIL 4/5", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["itil"] },
  { name: "Legislação · FitSM", route: "/legislacao", areaPt: "Legislação", areaEn: "Legislation", aliases: ["fitsm"] },

  // Quizzes
  { name: "Quiz · NIS2", route: "/legislacao", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "nis2"] },
  { name: "Quiz · ISO 27001", route: "/legislacao", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "iso", "27001"] },
  { name: "Quiz · RGPD", route: "/legislacao", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "rgpd", "gdpr"] },
  { name: "Quiz · NIST CSF", route: "/legislacao", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "nist"] },
  { name: "Quiz · ISA/IEC 62443", route: "/legislacao", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "62443", "ot"] },
  { name: "Quiz · STRIDE", route: "/grc-center/threat-modeling", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "stride", "threat"] },
  { name: "Quiz · TPRM", route: "/grc-center/tprm", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "tprm", "vendor"] },
  { name: "Quiz · Phishing", route: "/grc-center/phishing", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "phishing"] },
  { name: "Quiz · Revisão Final", route: "/legislacao", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "revisao", "final"] },

  // Flashcards
  { name: "Flashcards · NIS2", route: "/legislacao", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "nis2"] },
  { name: "Flashcards · DORA", route: "/legislacao", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "dora"] },
  { name: "Flashcards · ISO 27001", route: "/legislacao", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "iso", "27001"] },
  { name: "Flashcards · RGPD", route: "/legislacao", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "rgpd", "gdpr"] },
  { name: "Flashcards · NIST CSF", route: "/legislacao", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "nist"] },
  { name: "Flashcards · ISA/IEC 62443", route: "/legislacao", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "62443", "ot"] },
  { name: "Flashcards · EDR / XDR", route: "/legislacao", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "edr", "xdr"] },
  { name: "Flashcards · STRIDE", route: "/grc-center/threat-modeling", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "stride"] },
  { name: "Flashcards · SOAR", route: "/legislacao", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "soar"] },
  { name: "Flashcards · TPRM", route: "/grc-center/tprm", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "tprm"] },
  { name: "Flashcards · Phishing", route: "/grc-center/phishing", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "phishing"] },

  // Relatórios
  { name: "Hub de Relatórios", route: "/reports", areaPt: "Relatórios", areaEn: "Reports", aliases: ["relatorios", "reports", "templates", "pdf"] },
  { name: "Estatísticas de Relatórios", route: "/reports/stats", areaPt: "Relatórios", areaEn: "Reports", aliases: ["stats", "relatorios"] },
  { name: "Relatório · RGPD DPIA", route: "/reports/rgpd-dpia", areaPt: "Relatórios", areaEn: "Reports", aliases: ["dpia", "rgpd", "gdpr"] },
  { name: "Relatório · ISO 27001 SoA", route: "/reports/iso27001-soa", areaPt: "Relatórios", areaEn: "Reports", aliases: ["soa", "iso", "27001"] },
  { name: "Relatório · NIS2 Incident", route: "/reports/nis2-incident", areaPt: "Relatórios", areaEn: "Reports", aliases: ["nis2", "incident"] },
  { name: "Relatório · BIA", route: "/reports/bia", areaPt: "Relatórios", areaEn: "Reports", aliases: ["bia", "impact"] },
  { name: "Relatório · Incident Response", route: "/reports/incident-response", areaPt: "Relatórios", areaEn: "Reports", aliases: ["ir", "incident"] },
  { name: "Relatório · Pentest", route: "/reports/pentest-engagement", areaPt: "Relatórios", areaEn: "Reports", aliases: ["pentest"] },
  { name: "Relatório · Threat Hunt", route: "/reports/threat-hunt", areaPt: "Relatórios", areaEn: "Reports", aliases: ["hunt"] },
  { name: "Relatório · DFIR Forensics", route: "/reports/dfir-forensics", areaPt: "Relatórios", areaEn: "Reports", aliases: ["dfir", "forensics"] },
  { name: "Relatório · Vulnerability Assessment", route: "/reports/vulnerability-assessment", areaPt: "Relatórios", areaEn: "Reports", aliases: ["vuln", "vulnerability"] },
  { name: "Relatório · SOC SLA & KPI", route: "/reports/soc-sla", areaPt: "Relatórios", areaEn: "Reports", aliases: ["soc", "sla", "kpi", "mttd", "mttr"] },
  { name: "Relatório · IEC 62443 Risk Assessment (3-2)", route: "/reports/iec62443-risk-assessment", areaPt: "Relatórios", areaEn: "Reports", aliases: ["62443", "zcr", "ot"] },
  { name: "Relatório · IEC 62443 System Security (3-3)", route: "/reports/iec62443-system-security", areaPt: "Relatórios", areaEn: "Reports", aliases: ["62443", "sr", "ot"] },
  { name: "Relatório · IEC 62443 Component (4-2)", route: "/reports/iec62443-component-requirements", areaPt: "Relatórios", areaEn: "Reports", aliases: ["62443", "cr", "componente"] },

  { name: "Relatório · OT Risk Assessment", route: "/reports/ot-risk-assessment", areaPt: "Relatórios", areaEn: "Reports", aliases: ["ot", "risco", "scada"] },
  { name: "Relatório · CIS Benchmark Audit", route: "/reports/cis-benchmark-audit", areaPt: "Relatórios", areaEn: "Reports", aliases: ["cis", "benchmark", "hardening"] },
  { name: "Relatório · Patch Management", route: "/reports/patch-management", areaPt: "Relatórios", areaEn: "Reports", aliases: ["patch"] },
  { name: "Relatório · SOAR Playbook", route: "/reports/soar-playbook", areaPt: "Relatórios", areaEn: "Reports", aliases: ["soar", "playbook"] },
  { name: "Relatório · MITRE ATT&CK Coverage", route: "/reports/mitre-attack-coverage", areaPt: "Relatórios", areaEn: "Reports", aliases: ["mitre", "cobertura"] },
  { name: "Relatório · DORA Assessment", route: "/reports/dora-assessment", areaPt: "Relatórios", areaEn: "Reports", aliases: ["dora"] },
  { name: "Relatório · PCI DSS v4", route: "/reports/pci-dss-v4", areaPt: "Relatórios", areaEn: "Reports", aliases: ["pci", "dss"] },
  { name: "Relatório · Red Team Engagement", route: "/reports/red-team-engagement", areaPt: "Relatórios", areaEn: "Reports", aliases: ["red team"] },
  { name: "Relatório · Purple Team Exercise", route: "/reports/purple-team-exercise", areaPt: "Relatórios", areaEn: "Reports", aliases: ["purple team"] },

  // ITSM
  { name: "ITSM · Ferramentas SLA", route: "/itsm-center/sla-tools", areaPt: "ITSM", areaEn: "ITSM", aliases: ["sla", "playbook", "severidade"] },
  { name: "ITSM · Ferramentas KPI", route: "/itsm-center/kpi-tools", areaPt: "ITSM", areaEn: "ITSM", aliases: ["kpi", "mttd", "mttr"] },
  { name: "ITSM · Dashboard SOC KPI", route: "/itsm-center/soc-dashboard", areaPt: "ITSM", areaEn: "ITSM", aliases: ["soc", "kpi", "dashboard"] },
  { name: "ITSM · Flashcards", route: "/itsm-center/flashcards", areaPt: "ITSM", areaEn: "ITSM", aliases: ["flashcards", "itil"] },
  { name: "ITSM · Quizzes", route: "/itsm-center/quizzes", areaPt: "ITSM", areaEn: "ITSM", aliases: ["quiz", "itil"] },
  { name: "ITSM · Grafana", route: "/itsm-center/grafana", areaPt: "ITSM", areaEn: "ITSM", aliases: ["grafana", "dashboards"] },
  { name: "ITSM · Zabbix", route: "/itsm-center/zabbix", areaPt: "ITSM", areaEn: "ITSM", aliases: ["zabbix", "monitorizacao"] },

  // Calculadoras SLA
  { name: "SLA · SOC (triagem)", route: "/itsm-center/sla/soc", areaPt: "SLA", areaEn: "SLA", aliases: ["sla", "soc", "calculadora", "triagem"] },
  { name: "SLA · Vulnerabilidades / KEV", route: "/itsm-center/sla/vuln", areaPt: "SLA", areaEn: "SLA", aliases: ["sla", "vuln", "kev", "cvss"] },
  { name: "SLA · Phishing", route: "/itsm-center/sla/phish", areaPt: "SLA", areaEn: "SLA", aliases: ["sla", "phishing", "takedown"] },
  { name: "SLA · Patch Management", route: "/itsm-center/sla/patch", areaPt: "SLA", areaEn: "SLA", aliases: ["sla", "patch"] },
  { name: "SLA · NIS2 (24h/72h)", route: "/itsm-center/sla/nis2", areaPt: "SLA", areaEn: "SLA", aliases: ["sla", "nis2", "24h", "72h"] },
  { name: "SLA · Incident Response", route: "/itsm-center/sla/ir", areaPt: "SLA", areaEn: "SLA", aliases: ["sla", "ir", "incidente"] },
  { name: "SLA · Estudo (quiz & flashcards)", route: "/itsm-center/sla/study", areaPt: "SLA", areaEn: "SLA", aliases: ["sla", "estudo", "quiz", "flashcards"] },

  // Wazuh
  { name: "Wazuh · Visão Geral", route: "/wazuh", areaPt: "Wazuh", areaEn: "Wazuh", aliases: ["wazuh", "xdr", "siem"] },
  { name: "Wazuh · Instalação & Agentes", route: "/wazuh/instalacao", areaPt: "Wazuh", areaEn: "Wazuh", aliases: ["wazuh", "instalacao", "agentes", "install"] },
  { name: "Wazuh · Dashboards & Alertas", route: "/wazuh/dashboards", areaPt: "Wazuh", areaEn: "Wazuh", aliases: ["wazuh", "dashboards", "alertas"] },
  { name: "Wazuh · Regras & Eventos", route: "/wazuh/regras", areaPt: "Wazuh", areaEn: "Wazuh", aliases: ["wazuh", "regras", "rules", "decoders"] },
  { name: "Wazuh · Checklist do Laboratório", route: "/wazuh/checklist", areaPt: "Wazuh", areaEn: "Wazuh", aliases: ["wazuh", "checklist", "lab"] },
  { name: "Wazuh · Estudo (quiz & flashcards)", route: "/wazuh/estudo", areaPt: "Wazuh", areaEn: "Wazuh", aliases: ["wazuh", "estudo", "quiz", "flashcards"] },

  // Suricata / Kibana
  { name: "Suricata · Visão Geral", route: "/suricata", areaPt: "Suricata", areaEn: "Suricata", aliases: ["suricata", "ids", "ips", "nids"] },
  { name: "Suricata · Instalação", route: "/suricata/instalacao", areaPt: "Suricata", areaEn: "Suricata", aliases: ["suricata", "ids", "ips", "nids"] },
  { name: "Suricata · Dashboards", route: "/suricata/dashboards", areaPt: "Suricata", areaEn: "Suricata", aliases: ["suricata", "ids", "ips", "nids"] },
  { name: "Suricata · Regras", route: "/suricata/regras", areaPt: "Suricata", areaEn: "Suricata", aliases: ["suricata", "ids", "ips", "nids"] },
  { name: "Suricata · Checklist do Laboratório", route: "/suricata/checklist", areaPt: "Suricata", areaEn: "Suricata", aliases: ["suricata", "ids", "ips", "nids"] },
  { name: "Suricata · Estudo (quiz & flashcards)", route: "/suricata/estudo", areaPt: "Suricata", areaEn: "Suricata", aliases: ["suricata", "ids", "ips", "nids"] },
  { name: "Kibana · Visão Geral", route: "/kibana", areaPt: "Kibana", areaEn: "Kibana", aliases: ["kibana", "kql", "lens", "dashboards"] },
  { name: "Kibana · Instalação", route: "/kibana/instalacao", areaPt: "Kibana", areaEn: "Kibana", aliases: ["kibana", "kql", "lens", "dashboards"] },
  { name: "Kibana · Dashboards", route: "/kibana/dashboards", areaPt: "Kibana", areaEn: "Kibana", aliases: ["kibana", "kql", "lens", "dashboards"] },
  { name: "Kibana · Regras", route: "/kibana/regras", areaPt: "Kibana", areaEn: "Kibana", aliases: ["kibana", "kql", "lens", "dashboards"] },
  { name: "Kibana · Checklist do Laboratório", route: "/kibana/checklist", areaPt: "Kibana", areaEn: "Kibana", aliases: ["kibana", "kql", "lens", "dashboards"] },
  { name: "Kibana · Estudo (quiz & flashcards)", route: "/kibana/estudo", areaPt: "Kibana", areaEn: "Kibana", aliases: ["kibana", "kql", "lens", "dashboards"] },
  // Elastic Stack
  { name: "OpenVAS · Visão Geral / Overview", route: "/openvas", areaPt: "OpenVAS", areaEn: "OpenVAS", aliases: ["openvas", "greenbone", "gvm", "vulnerabilidades", "vulnerability scanner"] },
  { name: "OpenVAS · Instalação / Install", route: "/openvas/instalacao", areaPt: "OpenVAS", areaEn: "OpenVAS", aliases: ["openvas", "greenbone", "gvm", "vulnerabilidades", "vulnerability scanner", "instalacao", "install"] },
  { name: "OpenVAS · Relatórios / Reports", route: "/openvas/relatorios", areaPt: "OpenVAS", areaEn: "OpenVAS", aliases: ["openvas", "greenbone", "gvm", "vulnerabilidades", "vulnerability scanner", "relatorios", "reports", "alertas"] },
  { name: "OpenVAS · Configurações / Configs", route: "/openvas/configuracoes", areaPt: "OpenVAS", areaEn: "OpenVAS", aliases: ["openvas", "greenbone", "gvm", "vulnerabilidades", "vulnerability scanner", "configuracoes", "policies", "nvt", "scripts"] },
  { name: "OpenVAS · Checklist", route: "/openvas/checklist", areaPt: "OpenVAS", areaEn: "OpenVAS", aliases: ["openvas", "greenbone", "gvm", "vulnerabilidades", "vulnerability scanner", "checklist", "laboratorio", "lab"] },
  { name: "OpenVAS · Estudo / Study", route: "/openvas/estudo", areaPt: "OpenVAS", areaEn: "OpenVAS", aliases: ["openvas", "greenbone", "gvm", "vulnerabilidades", "vulnerability scanner", "quiz", "flashcards", "estudo"] },
  { name: "Gestão de Risco · Visão Geral / Overview", route: "/gestao-risco", areaPt: "Gestão de Risco", areaEn: "Risk Management", aliases: ["risco","risk","iso 31000","27005","fair","rtp", "visão geral", "overview"] },
  { name: "Gestão de Risco · Normas / Standards", route: "/gestao-risco/normas", areaPt: "Gestão de Risco", areaEn: "Risk Management", aliases: ["risco","risk","iso 31000","27005","fair","rtp", "normas", "standards"] },
  { name: "Gestão de Risco · Modelos de Relatório / Report Templates", route: "/gestao-risco/templates", areaPt: "Gestão de Risco", areaEn: "Risk Management", aliases: ["risco","risk","iso 31000","27005","fair","rtp", "modelos de relatório", "report templates"] },
  { name: "Gestão de Risco · Checklists / Checklists", route: "/gestao-risco/checklists", areaPt: "Gestão de Risco", areaEn: "Risk Management", aliases: ["risco","risk","iso 31000","27005","fair","rtp", "checklists", "checklists"] },
  { name: "Gestão de Risco · Estudo / Study", route: "/gestao-risco/estudo", areaPt: "Gestão de Risco", areaEn: "Risk Management", aliases: ["risco","risk","iso 31000","27005","fair","rtp", "estudo", "study"] },
  { name: "Continuidade de Negócio · Visão Geral / Overview", route: "/continuidade-negocio", areaPt: "Continuidade de Negócio", areaEn: "Business Continuity", aliases: ["continuidade","bcm","bcp","drp","bia","22301","rto","rpo", "visão geral", "overview"] },
  { name: "Continuidade de Negócio · Normas / Standards", route: "/continuidade-negocio/normas", areaPt: "Continuidade de Negócio", areaEn: "Business Continuity", aliases: ["continuidade","bcm","bcp","drp","bia","22301","rto","rpo", "normas", "standards"] },
  { name: "Continuidade de Negócio · Modelos de Relatório / Report Templates", route: "/continuidade-negocio/templates", areaPt: "Continuidade de Negócio", areaEn: "Business Continuity", aliases: ["continuidade","bcm","bcp","drp","bia","22301","rto","rpo", "modelos de relatório", "report templates"] },
  { name: "Continuidade de Negócio · Checklists / Checklists", route: "/continuidade-negocio/checklists", areaPt: "Continuidade de Negócio", areaEn: "Business Continuity", aliases: ["continuidade","bcm","bcp","drp","bia","22301","rto","rpo", "checklists", "checklists"] },
  { name: "Continuidade de Negócio · Estudo / Study", route: "/continuidade-negocio/estudo", areaPt: "Continuidade de Negócio", areaEn: "Business Continuity", aliases: ["continuidade","bcm","bcp","drp","bia","22301","rto","rpo", "estudo", "study"] },
  { name: "Auditoria & Resposta · Visão Geral / Overview", route: "/auditoria", areaPt: "Auditoria & Resposta", areaEn: "Audit & Response", aliases: ["auditoria","audit","checklist auditoria","plano de acao","action plan","capa","resposta a incidentes","incident response","irp","19011","visão geral","overview"] },
  { name: "Auditoria & Resposta · Normas / Standards", route: "/auditoria/normas", areaPt: "Auditoria & Resposta", areaEn: "Audit & Response", aliases: ["auditoria","audit","checklist auditoria","plano de acao","action plan","capa","resposta a incidentes","incident response","irp","19011","normas","standards"] },
  { name: "Auditoria & Resposta · Modelos e Planos / Templates & Plans", route: "/auditoria/templates", areaPt: "Auditoria & Resposta", areaEn: "Audit & Response", aliases: ["auditoria","audit","checklist auditoria","plano de acao","action plan","capa","resposta a incidentes","incident response","irp","19011","modelos e planos","templates & plans"] },
  { name: "Auditoria & Resposta · Checklists / Checklists", route: "/auditoria/checklists", areaPt: "Auditoria & Resposta", areaEn: "Audit & Response", aliases: ["auditoria","audit","checklist auditoria","plano de acao","action plan","capa","resposta a incidentes","incident response","irp","19011","checklists","checklists"] },
  { name: "Auditoria & Resposta · Estudo / Study", route: "/auditoria/estudo", areaPt: "Auditoria & Resposta", areaEn: "Audit & Response", aliases: ["auditoria","audit","checklist auditoria","plano de acao","action plan","capa","resposta a incidentes","incident response","irp","19011","estudo","study"] },
  { name: "OWASP ZAP · Visão Geral / Overview", route: "/zap", areaPt: "OWASP ZAP", areaEn: "OWASP ZAP", aliases: ["zap", "owasp", "dast", "web app", "zaproxy"] },
  { name: "OWASP ZAP · Instalação / Install", route: "/zap/instalacao", areaPt: "OWASP ZAP", areaEn: "OWASP ZAP", aliases: ["zap", "owasp", "dast", "web app", "zaproxy", "instalacao", "install"] },
  { name: "OWASP ZAP · Relatórios / Reports", route: "/zap/relatorios", areaPt: "OWASP ZAP", areaEn: "OWASP ZAP", aliases: ["zap", "owasp", "dast", "web app", "zaproxy", "relatorios", "reports", "alertas"] },
  { name: "OWASP ZAP · Configurações / Configs", route: "/zap/configuracoes", areaPt: "OWASP ZAP", areaEn: "OWASP ZAP", aliases: ["zap", "owasp", "dast", "web app", "zaproxy", "configuracoes", "policies", "nvt", "scripts"] },
  { name: "OWASP ZAP · Checklist", route: "/zap/checklist", areaPt: "OWASP ZAP", areaEn: "OWASP ZAP", aliases: ["zap", "owasp", "dast", "web app", "zaproxy", "checklist", "laboratorio", "lab"] },
  { name: "OWASP ZAP · Estudo / Study", route: "/zap/estudo", areaPt: "OWASP ZAP", areaEn: "OWASP ZAP", aliases: ["zap", "owasp", "dast", "web app", "zaproxy", "quiz", "flashcards", "estudo"] },
  { name: "Elastic Stack · Visão Geral", route: "/elastic", areaPt: "Elastic", areaEn: "Elastic", aliases: ["elastic", "elk", "elasticsearch", "kibana"] },
  { name: "Elastic · Instalação & Agentes", route: "/elastic/instalacao", areaPt: "Elastic", areaEn: "Elastic", aliases: ["elastic", "fleet", "agent", "instalacao", "install"] },
  { name: "Elastic · Dashboards & Alertas", route: "/elastic/dashboards", areaPt: "Elastic", areaEn: "Elastic", aliases: ["elastic", "kibana", "dashboards", "alertas"] },
  { name: "Elastic · Regras & Eventos", route: "/elastic/regras", areaPt: "Elastic", areaEn: "Elastic", aliases: ["elastic", "regras", "rules", "eql", "kql"] },
  { name: "Elastic · Checklist do Laboratório", route: "/elastic/checklist", areaPt: "Elastic", areaEn: "Elastic", aliases: ["elastic", "checklist", "lab"] },
  { name: "Elastic · Estudo (quiz & flashcards)", route: "/elastic/estudo", areaPt: "Elastic", areaEn: "Elastic", aliases: ["elastic", "estudo", "quiz", "flashcards"] },

  // SIEM Centers
  { name: "SIEM Center · Wazuh", route: "/siem-center/wazuh", areaPt: "SIEM Center", areaEn: "SIEM Center", aliases: ["wazuh", "center"] },
  { name: "SIEM Center · Splunk", route: "/siem-center/splunk", areaPt: "SIEM Center", areaEn: "SIEM Center", aliases: ["splunk", "spl"] },
  { name: "SIEM Center · QRadar", route: "/siem-center/qradar", areaPt: "SIEM Center", areaEn: "SIEM Center", aliases: ["qradar", "aql", "ibm"] },
  { name: "SIEM Center · OSSEC", route: "/siem-center/ossec", areaPt: "SIEM Center", areaEn: "SIEM Center", aliases: ["ossec", "hids"] },
  { name: "SIEM Center · OpenXDR", route: "/siem-center/openxdr", areaPt: "SIEM Center", areaEn: "SIEM Center", aliases: ["openxdr", "stellar"] },
  { name: "SIEM Center · Elastic SIEM", route: "/siem-center/elastic-siem", areaPt: "SIEM Center", areaEn: "SIEM Center", aliases: ["elastic", "siem"] },
  { name: "SIEM Center · Elastic Security", route: "/siem-center/elastic-security", areaPt: "SIEM Center", areaEn: "SIEM Center", aliases: ["elastic", "security", "endpoint"] },

  // Windows Server
  { name: "Windows Server · AD DS, DNS, DHCP, IIS, GPO", route: "/windows-server", areaPt: "Windows Server", areaEn: "Windows Server", aliases: ["windows", "server", "active directory", "ad ds", "dns", "dhcp", "iis", "gpo", "ou", "powershell"] },

  // GRC Centers
  { name: "GRC · ISO 27001 Center", route: "/grc-center/iso27001", areaPt: "GRC", areaEn: "GRC", aliases: ["iso", "27001"] },
  { name: "GRC · ISO 27001 Audit Kit", route: "/grc-center/iso27001-audit-kit", areaPt: "GRC", areaEn: "GRC", aliases: ["audit", "iso"] },
  { name: "GRC · NIS2 Center", route: "/grc-center/nis2", areaPt: "GRC", areaEn: "GRC", aliases: ["nis2"] },
  { name: "GRC · NIS2 Lead Implementer (PECB)", route: "/grc-center/nis2-lead-implementer", areaPt: "GRC", areaEn: "GRC", aliases: ["nis2", "lead implementer", "pecb", "sebenta", "exame", "46 artigos"] },
  { name: "GRC · NIST Center", route: "/grc-center/nist", areaPt: "GRC", areaEn: "GRC", aliases: ["nist", "csf"] },
  { name: "GRC · GDPR Center", route: "/grc-center/gdpr", areaPt: "GRC", areaEn: "GRC", aliases: ["gdpr", "rgpd"] },
  { name: "GRC · ISA/IEC 62443 Center", route: "/grc-center/iec62443", areaPt: "GRC", areaEn: "GRC", aliases: ["iec", "62443", "ot", "iacs"] },
  { name: "GRC · IEC 62443 Audit Kit", route: "/grc-center/iec62443-audit-kit", areaPt: "GRC", areaEn: "GRC", aliases: ["audit", "62443", "ot"] },
  { name: "GRC · Risk Matrix", route: "/grc-center/risk-matrix", areaPt: "GRC", areaEn: "GRC", aliases: ["risk", "matriz"] },
  { name: "GRC · Risk Register", route: "/grc-center/risk-register", areaPt: "GRC", areaEn: "GRC", aliases: ["risk", "registo"] },
  { name: "GRC · Plano de Tratamento (RTP)", route: "/grc-center/treatment", areaPt: "GRC", areaEn: "GRC", aliases: ["rtp", "tratamento", "treatment"] },
  { name: "GRC · TPRM", route: "/grc-center/tprm", areaPt: "GRC", areaEn: "GRC", aliases: ["tprm", "vendor"] },
  { name: "GRC · STRIDE", route: "/grc-center/threat-modeling", areaPt: "GRC", areaEn: "GRC", aliases: ["stride", "threat"] },
  { name: "GRC · BIA Center", route: "/grc-center/bia", areaPt: "GRC", areaEn: "GRC", aliases: ["bia"] },
  { name: "GRC · DRP Center", route: "/grc-center/drp", areaPt: "GRC", areaEn: "GRC", aliases: ["drp", "dr"] },
  { name: "GRC · ISO 22301 (BCM)", route: "/grc-center/iso22301", areaPt: "GRC", areaEn: "GRC", aliases: ["iso", "22301", "bcm"] },
  { name: "GRC · Awareness Center", route: "/grc-center/awareness", areaPt: "GRC", areaEn: "GRC", aliases: ["awareness", "training"] },
  { name: "GRC · Phishing Simulator", route: "/grc-center/phishing", areaPt: "GRC", areaEn: "GRC", aliases: ["phishing"] },
  { name: "GRC · Audit Trail", route: "/grc-center/audit", areaPt: "GRC", areaEn: "GRC", aliases: ["audit", "log"] },
  { name: "GRC · Framework Comparator", route: "/grc-center/comparator", areaPt: "GRC", areaEn: "GRC", aliases: ["framework", "comparador"] },
  { name: "GRC · Cybercrime Law", route: "/grc-center/cybercrime", areaPt: "GRC", areaEn: "GRC", aliases: ["cybercrime", "lei"] },
  { name: "GRC · CIS Controls", route: "/grc-center/cis", areaPt: "GRC", areaEn: "GRC", aliases: ["cis", "controls", "benchmark"] },
  { name: "GRC · Compliance Checker", route: "/grc-center/checker", areaPt: "GRC", areaEn: "GRC", aliases: ["checker", "conformidade", "compliance"] },
  { name: "GRC · Master Auditor", route: "/grc-center/master-auditor", areaPt: "GRC", areaEn: "GRC", aliases: ["master auditor", "auditor", "ferramentas"] },
  { name: "GRC · Resumo Executivo", route: "/grc-center/executive", areaPt: "GRC", areaEn: "GRC", aliases: ["executivo", "executive", "board"] },
  { name: "GRC · Relatório GRC", route: "/grc-center/report", areaPt: "GRC", areaEn: "GRC", aliases: ["relatorio", "report", "grc"] },

  // Portfolio / SecOps
  { name: "Portfolio · SIEM Dashboard", route: "/portfolio/siem/dashboard", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["siem", "dashboard"] },
  { name: "Portfolio · EDR/XDR Dashboard", route: "/portfolio/edr/dashboard", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["edr", "xdr", "dashboard"] },
  { name: "Portfolio · Workflow de Resposta", route: "/portfolio/edr/workflow", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["workflow", "resposta", "response"] },
  { name: "Portfolio · Deteção de Ameaças", route: "/portfolio/edr/threats", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["ameacas", "threats"] },
  { name: "Portfolio · Gestão de Vulnerabilidades", route: "/portfolio/vulnmgmt", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["vuln", "vulnerabilidades"] },
  { name: "Portfolio · Timeline de IR", route: "/portfolio/ir/timeline", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["timeline", "incident", "ir"] },
  { name: "Portfolio · Laboratório de CVEs", route: "/portfolio/arsenal/cve-lab", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["cve", "lab"] },
  { name: "Portfolio · Arsenal de Pentest", route: "/portfolio/arsenal/pentest", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["arsenal", "pentest"] },
  { name: "Portfolio · Análise de Logs", route: "/portfolio/arsenal/logs", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["logs", "analise"] },
  { name: "Portfolio · Deteção de Anomalias", route: "/portfolio/anomaly", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["anomaly", "anomalias"] },
  { name: "Portfolio · Hardening de Portas", route: "/portfolio/network/portsec", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["hardening", "port security"] },
  { name: "Portfolio · VLANs & Subnets", route: "/portfolio/network/vlans", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["vlan", "subnet"] },
  { name: "Portfolio · Segurança de Redes (CLI)", route: "/portfolio/network/cli", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["cli", "redes", "cisco"] },
  { name: "Portfolio · O Meu Laboratório", route: "/portfolio/homelab", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["homelab", "laboratorio", "vlans", "hardware", "soar", "honeypot"] },
  { name: "Portfolio · Threat Hunting", route: "/portfolio/blueteam/threat-hunting", areaPt: "Blue Team", areaEn: "Blue Team", aliases: ["hunting", "hunt"] },
  { name: "Portfolio · Detection Engineering", route: "/portfolio/blueteam/detection-engineering", areaPt: "Blue Team", areaEn: "Blue Team", aliases: ["detection", "sigma"] },
  { name: "Portfolio · Forensics & Memory", route: "/portfolio/blueteam/forensics", areaPt: "Blue Team", areaEn: "Blue Team", aliases: ["forensics", "memoria", "volatility"] },
  { name: "Portfolio · Purple Teaming & Atomic RT", route: "/portfolio/blueteam/purple-teaming", areaPt: "Purple Team", areaEn: "Purple Team", aliases: ["purple", "atomic"] },
  { name: "Portfolio · Threat Intel (Recon)", route: "/portfolio/recon/threat-intel", areaPt: "Recon", areaEn: "Recon", aliases: ["threat intel", "cti"] },
  { name: "Portfolio · OSINT Domínios", route: "/portfolio/osint/domains", areaPt: "OSINT", areaEn: "OSINT", aliases: ["dominios", "domains"] },
  { name: "Portfolio · OSINT Metadata", route: "/portfolio/osint/metadata", areaPt: "OSINT", areaEn: "OSINT", aliases: ["metadata", "exif"] },
  { name: "Portfolio · GRC ISO 27001", route: "/portfolio/grc/iso27001", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["iso", "27001"] },
  { name: "Portfolio · GRC NIST", route: "/portfolio/grc/nist", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["nist"] },
  { name: "Portfolio · GRC Risk Register", route: "/portfolio/grc/risk-register", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["risk", "registo"] },
  { name: "Portfolio · AD Attacks", route: "/portfolio/offsec/ad-attacks", areaPt: "OffSec", areaEn: "OffSec", aliases: ["ad", "kerberos", "ldap"] },
  { name: "Portfolio · Web Pentest", route: "/portfolio/offsec/web-pentest", areaPt: "OffSec", areaEn: "OffSec", aliases: ["web", "pentest", "owasp"] },
  { name: "Portfolio · Mobile/API Pentest", route: "/portfolio/offsec/mobile-api", areaPt: "OffSec", areaEn: "OffSec", aliases: ["mobile", "api"] },
  { name: "Portfolio · Wireless Pentest", route: "/portfolio/offsec/wireless", areaPt: "OffSec", areaEn: "OffSec", aliases: ["wifi", "wireless", "rf"] },

  // OSINT subpáginas
  { name: "OSINT · Shodan", route: "/osint-center/shodan", areaPt: "OSINT", areaEn: "OSINT" },
  { name: "OSINT · DNS / WHOIS", route: "/osint-center/dns", areaPt: "OSINT", areaEn: "OSINT", aliases: ["dns", "whois"] },
  { name: "OSINT · Subdomains", route: "/osint-center/subdomains", areaPt: "OSINT", areaEn: "OSINT", aliases: ["subdominios"] },
  { name: "OSINT · ASN / BGP", route: "/osint-center/asn", areaPt: "OSINT", areaEn: "OSINT", aliases: ["asn", "bgp"] },
  { name: "OSINT · SSL Certs", route: "/osint-center/ssl", areaPt: "OSINT", areaEn: "OSINT", aliases: ["ssl", "tls", "ct"] },
  { name: "OSINT · MITRE ATT&CK", route: "/osint-center/mitre", areaPt: "OSINT", areaEn: "OSINT", aliases: ["mitre", "attck"] },
  { name: "OSINT · Email Harvesting", route: "/osint-center/email", areaPt: "OSINT", areaEn: "OSINT", aliases: ["email"] },
  { name: "OSINT · Breach Data", route: "/osint-center/breach", areaPt: "OSINT", areaEn: "OSINT", aliases: ["breach", "leak"] },
  { name: "OSINT · IOC", route: "/osint-center/ioc", areaPt: "OSINT", areaEn: "OSINT", aliases: ["ioc"] },
  { name: "OSINT · Dorks", route: "/osint-center/dorks", areaPt: "OSINT", areaEn: "OSINT", aliases: ["dork", "google"] },
  { name: "OSINT · Metadata", route: "/osint-center/metadata", areaPt: "OSINT", areaEn: "OSINT", aliases: ["exif"] },
  { name: "OSINT · Social Networks", route: "/osint-center/social", areaPt: "OSINT", areaEn: "OSINT", aliases: ["social"] },
  { name: "OSINT · Exposure Map", route: "/osint-center/exposure", areaPt: "OSINT", areaEn: "OSINT", aliases: ["exposure", "exposicao"] },
  { name: "OSINT · MISP Feeds", route: "/osint-center/misp", areaPt: "OSINT", areaEn: "OSINT", aliases: ["misp", "feeds"] },
  { name: "OSINT · Executive Summary", route: "/osint-center/exec", areaPt: "OSINT", areaEn: "OSINT", aliases: ["resumo", "executivo"] },
  { name: "OSINT · Relatório", route: "/osint-center/report", areaPt: "OSINT", areaEn: "OSINT", aliases: ["relatorio", "report"] },

  // Outras páginas
  { name: "Cursos", route: "/cursos", areaPt: "Aprender", areaEn: "Learn", aliases: ["cursos", "courses"] },
  { name: "Certificações", route: "/certificacoes", areaPt: "Aprender", areaEn: "Learn", aliases: ["certs", "certificacoes"] },
  { name: "Ferramentas Gratuitas", route: "/ferramentas-gratuitas", areaPt: "Aprender", areaEn: "Learn", aliases: ["gratis", "free"] },
  { name: "Gestor de Carreira", route: "/carreira", areaPt: "Carreira", areaEn: "Career", aliases: ["carreira", "career", "cv", "candidaturas", "empresa"] },
  { name: "Kordelio (AI)", route: "/kordelio", areaPt: "AI", areaEn: "AI", aliases: ["ai", "chat", "assistant", "explicador"] },
  { name: "Kordelio · Estudar NIS2 Lead Implementer", route: "/kordelio", areaPt: "AI", areaEn: "AI", aliases: ["nis2", "lead implementer", "pecb", "estudar"] },
  { name: "Kordelio · Estudar ISO 27001 LA", route: "/kordelio", areaPt: "AI", areaEn: "AI", aliases: ["iso 27001", "lead auditor", "la", "estudar"] },
  { name: "Kordelio · Estudar ISO 22301", route: "/kordelio", areaPt: "AI", areaEn: "AI", aliases: ["iso 22301", "bcm", "continuidade", "estudar"] },
  { name: "Kordelio · Estudar ISO 27005 RM", route: "/kordelio", areaPt: "AI", areaEn: "AI", aliases: ["iso 27005", "risk manager", "rm", "estudar"] },
  { name: "Instalar App (PWA)", route: "/install", areaPt: "App", areaEn: "App", aliases: ["pwa", "install"] },

  // Certificações (índice individual — todos abrem /certificacoes)
  { name: "Cert · CompTIA Security+", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["security+", "comptia", "sec+"] },
  { name: "Cert · CompTIA CySA+", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["cysa", "comptia"] },
  { name: "Cert · CompTIA PenTest+", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["pentest+", "comptia"] },
  { name: "Cert · Google Cybersecurity", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["google", "coursera"] },
  { name: "Cert · Microsoft SC-200", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["sc-200", "sc200", "microsoft", "soc analyst"] },
  { name: "Cert · Microsoft SC-900", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["sc-900", "sc900", "microsoft", "fundamentals"] },
  { name: "Cert · (ISC)² CC", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["isc2", "cc", "certified"] },
  { name: "Cert · Blue Team Level 1 (BTL1)", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["btl1", "blue team"] },
  { name: "Cert · eJPT", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["ejpt", "ine", "elearnsecurity"] },
  { name: "Cert · ISO 27001 Lead Implementer", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["iso", "27001", "implementer", "pecb"] },
  { name: "Cert · ISO 27001 Lead Auditor", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["iso", "27001", "auditor", "pecb"] },
  { name: "Cert · NIS2 Lead Implementer (PECB)", route: "/grc-center/nis2-lead-implementer", areaPt: "Certificações", areaEn: "Certifications", aliases: ["nis2", "lead implementer", "pecb"] },
  { name: "Cert · ITIL 5 Foundation", route: "/certificacoes", areaPt: "Certificações", areaEn: "Certifications", aliases: ["itil", "peoplecert"] },

  // Cursos (entradas por provider — todos abrem /cursos)
  { name: "Cursos · Cisco Networking Academy", route: "/cursos", areaPt: "Cursos", areaEn: "Courses", aliases: ["cisco", "netacad"] },
  { name: "Cursos · Google Cybersecurity", route: "/cursos", areaPt: "Cursos", areaEn: "Courses", aliases: ["google", "coursera"] },
  { name: "Cursos · Microsoft Learn", route: "/cursos", areaPt: "Cursos", areaEn: "Courses", aliases: ["microsoft", "learn", "azure"] },
  { name: "Cursos · CNCS (Centro Nacional)", route: "/cursos", areaPt: "Cursos", areaEn: "Courses", aliases: ["cncs", "portugal"] },
  { name: "Cursos · OCEG GRC Fundamentals", route: "/cursos", areaPt: "Cursos", areaEn: "Courses", aliases: ["oceg", "grc"] },
  { name: "Cursos · OSINT Framework", route: "/cursos", areaPt: "Cursos", areaEn: "Courses", aliases: ["osint", "framework"] },
  { name: "Cursos · Bellingcat", route: "/cursos", areaPt: "Cursos", areaEn: "Courses", aliases: ["bellingcat", "osint"] },
  { name: "Cursos · Trace Labs OSINT", route: "/cursos", areaPt: "Cursos", areaEn: "Courses", aliases: ["trace labs", "osint"] },
  { name: "Cursos · SimpleRisk Academy", route: "/cursos", areaPt: "Cursos", areaEn: "Courses", aliases: ["simplerisk", "grc"] },

  // Ferramentas gratuitas
  { name: "Free · OWASP ZAP", route: "/ferramentas-gratuitas", areaPt: "Ferramentas Free", areaEn: "Free Tools", aliases: ["zap", "owasp", "web"] },
  { name: "Free · Suricata", route: "/ferramentas-gratuitas", areaPt: "Ferramentas Free", areaEn: "Free Tools", aliases: ["suricata", "ids"] },
  { name: "Free · Security Onion", route: "/ferramentas-gratuitas", areaPt: "Ferramentas Free", areaEn: "Free Tools", aliases: ["security onion", "soc"] },
  { name: "Free · MISP", route: "/ferramentas-gratuitas", areaPt: "Ferramentas Free", areaEn: "Free Tools", aliases: ["misp", "threat intel"] },
  { name: "Free · Autopsy", route: "/ferramentas-gratuitas", areaPt: "Ferramentas Free", areaEn: "Free Tools", aliases: ["autopsy", "forensics"] },
  { name: "Free · Volatility 3", route: "/ferramentas-gratuitas", areaPt: "Ferramentas Free", areaEn: "Free Tools", aliases: ["volatility", "memory", "forensics"] },
  { name: "Free · Maltego CE", route: "/ferramentas-gratuitas", areaPt: "Ferramentas Free", areaEn: "Free Tools", aliases: ["maltego", "osint"] },

  // Áreas / hubs
  { name: "Home", route: "/", areaPt: "Navegação", areaEn: "Navigation", aliases: ["inicio", "home", "main"] },
  { name: "ITSM (visão geral)", route: "/itsm", areaPt: "Navegação", areaEn: "Navigation", aliases: ["itsm", "itil"] },
  { name: "GRC (visão geral)", route: "/grc", areaPt: "Navegação", areaEn: "Navigation", aliases: ["grc"] },
  { name: "OSINT (visão geral)", route: "/osint", areaPt: "Navegação", areaEn: "Navigation", aliases: ["osint"] },
  { name: "SIEM (visão geral)", route: "/siem", areaPt: "Navegação", areaEn: "Navigation", aliases: ["siem", "edr", "xdr"] },
  { name: "Programação (visão geral)", route: "/programacao", areaPt: "Navegação", areaEn: "Navigation", aliases: ["programacao", "code"] },
  { name: "Ferramentas (visão geral)", route: "/ferramentas", areaPt: "Navegação", areaEn: "Navigation", aliases: ["ferramentas", "tools"] },
  { name: "Redes (visão geral)", route: "/redes", areaPt: "Navegação", areaEn: "Navigation", aliases: ["redes", "network"] },
  { name: "Kali / Parrot", route: "/kali-parrot", areaPt: "Navegação", areaEn: "Navigation", aliases: ["kali", "parrot", "linux"] },
  { name: "SOC Dashboard (visão geral)", route: "/soc", areaPt: "Navegação", areaEn: "Navigation", aliases: ["soc", "dashboard", "kpi"] },
  { name: "Legislação (visão geral)", route: "/legislacao", areaPt: "Navegação", areaEn: "Navigation", aliases: ["legislacao", "leis", "normas"] },
  { name: "Relatórios (visão geral)", route: "/reports", areaPt: "Navegação", areaEn: "Navigation", aliases: ["relatorios", "reports"] },
];

export function ToolFinder() {
  const { t, pick } = useLang();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    return INDEX.filter((e) => {
      const hay = [e.name, ...(e.aliases ?? [])].join(" ").toLowerCase();
      return hay.includes(term);
    }).slice(0, 20);
  }, [q]);

  const go = (route: string) => {
    setOpen(false);
    setQ("");
    navigate(route);
  };

  return (
    <div className="relative mb-6">
      <label className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono mb-2">
        {t("Procurar no programa", "Search the app", "Rechercher dans l'application")}
      </label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <input
          type="text"
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results[0]) go(results[0].route);
            if (e.key === "Escape") setOpen(false);
          }}
          placeholder={t(
            "Ex.: NIS2, ISO 27001, Quiz 62443, Relatório DPIA, Splunk, KPI…",
            "e.g.: NIS2, ISO 27001, Quiz 62443, DPIA report, Splunk, KPI…",
            "ex. : NIS2, ISO 27001, Quiz 62443, rapport DPIA, Splunk, KPI…",
          )}
          className="w-full rounded-xl border border-border/60 bg-card/70 backdrop-blur pl-9 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          aria-label={t("Procurar no programa", "Search the app", "Rechercher dans l'application")}
        />
      </div>
      {open && results.length > 0 && (
        <ul className="absolute z-30 mt-1 w-full rounded-xl border border-border/60 bg-popover shadow-lg overflow-y-auto max-h-80">
          {results.map((r) => (
            <li key={r.name + r.route}>
              <button
                type="button"
                onMouseDown={(e) => { e.preventDefault(); go(r.route); }}
                className="w-full flex items-center justify-between gap-3 px-3 py-2 text-sm hover:bg-accent/10 text-left"
              >
                <span className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{r.name}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
                    {pick(r.areaPt, r.areaEn)}
                  </span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-primary" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && q.trim().length >= 2 && results.length === 0 && (
        <div className="absolute z-30 mt-1 w-full rounded-xl border border-border/60 bg-popover shadow-lg px-3 py-2 text-sm text-muted-foreground">
          {t("Sem resultados.", "No results.", "Aucun résultat.")}
        </div>
      )}
    </div>
  );
}
