import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

type Entry = { name: string; route: string; areaPt: string; areaEn: string; aliases?: string[] };

const INDEX: Entry[] = [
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
  { name: "Quiz · Phishing", route: "/grc-center/phishing-simulator", areaPt: "Quiz", areaEn: "Quiz", aliases: ["quiz", "phishing"] },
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
  { name: "Flashcards · Phishing", route: "/grc-center/phishing-simulator", areaPt: "Flashcards", areaEn: "Flashcards", aliases: ["flashcards", "phishing"] },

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

  // ITSM
  { name: "ITSM · Ferramentas SLA", route: "/itsm-center/sla-tools", areaPt: "ITSM", areaEn: "ITSM", aliases: ["sla", "playbook", "severidade"] },
  { name: "ITSM · Ferramentas KPI", route: "/itsm-center/kpi-tools", areaPt: "ITSM", areaEn: "ITSM", aliases: ["kpi", "mttd", "mttr"] },
  { name: "ITSM · Dashboard SOC KPI", route: "/itsm-center/soc-kpi-dashboard", areaPt: "ITSM", areaEn: "ITSM", aliases: ["soc", "kpi", "dashboard"] },
  { name: "ITSM · Estudo / Framework", route: "/itsm-center/study", areaPt: "ITSM", areaEn: "ITSM", aliases: ["itil", "fitsm", "estudo"] },

  // GRC Centers
  { name: "GRC · ISO 27001 Center", route: "/grc-center/iso27001", areaPt: "GRC", areaEn: "GRC", aliases: ["iso", "27001"] },
  { name: "GRC · ISO 27001 Audit Kit", route: "/grc-center/iso27001-audit-kit", areaPt: "GRC", areaEn: "GRC", aliases: ["audit", "iso"] },
  { name: "GRC · NIS2 Center", route: "/grc-center/nis2", areaPt: "GRC", areaEn: "GRC", aliases: ["nis2"] },
  { name: "GRC · NIST Center", route: "/grc-center/nist", areaPt: "GRC", areaEn: "GRC", aliases: ["nist", "csf"] },
  { name: "GRC · GDPR Center", route: "/grc-center/gdpr", areaPt: "GRC", areaEn: "GRC", aliases: ["gdpr", "rgpd"] },
  { name: "GRC · ISA/IEC 62443 Center", route: "/grc-center/iec62443", areaPt: "GRC", areaEn: "GRC", aliases: ["iec", "62443", "ot", "iacs"] },
  { name: "GRC · IEC 62443 Audit Kit", route: "/grc-center/iec62443-audit-kit", areaPt: "GRC", areaEn: "GRC", aliases: ["audit", "62443", "ot"] },
  { name: "GRC · Risk Matrix", route: "/grc-center/risk-matrix", areaPt: "GRC", areaEn: "GRC", aliases: ["risk", "matriz"] },
  { name: "GRC · Risk Register", route: "/grc-center/risk-register", areaPt: "GRC", areaEn: "GRC", aliases: ["risk", "registo"] },
  { name: "GRC · TPRM", route: "/grc-center/tprm", areaPt: "GRC", areaEn: "GRC", aliases: ["tprm", "vendor"] },
  { name: "GRC · STRIDE", route: "/grc-center/threat-modeling", areaPt: "GRC", areaEn: "GRC", aliases: ["stride", "threat"] },
  { name: "GRC · BIA Center", route: "/grc-center/bia", areaPt: "GRC", areaEn: "GRC", aliases: ["bia"] },
  { name: "GRC · DRP Center", route: "/grc-center/drp", areaPt: "GRC", areaEn: "GRC", aliases: ["drp", "dr"] },
  { name: "GRC · ISO 22301 (BCM)", route: "/grc-center/iso22301", areaPt: "GRC", areaEn: "GRC", aliases: ["iso", "22301", "bcm"] },
  { name: "GRC · Awareness Center", route: "/grc-center/awareness", areaPt: "GRC", areaEn: "GRC", aliases: ["awareness", "training"] },
  { name: "GRC · Phishing Simulator", route: "/grc-center/phishing-simulator", areaPt: "GRC", areaEn: "GRC", aliases: ["phishing"] },
  { name: "GRC · Audit Trail", route: "/grc-center/audit-trail", areaPt: "GRC", areaEn: "GRC", aliases: ["audit", "log"] },
  { name: "GRC · Framework Comparator", route: "/grc-center/framework-comparator", areaPt: "GRC", areaEn: "GRC", aliases: ["framework", "comparador"] },
  { name: "GRC · Cybercrime Law", route: "/grc-center/cybercrime-law", areaPt: "GRC", areaEn: "GRC", aliases: ["cybercrime", "lei"] },

  // Portfolio / Toolkit / Blue Team
  { name: "Portfolio · SIEM Dashboard", route: "/portfolio/siem-dashboard", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["siem", "dashboard"] },
  { name: "Portfolio · EDR Dashboard", route: "/portfolio/edr-dashboard", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["edr"] },
  { name: "Portfolio · Vulnerability Mgmt", route: "/portfolio/vuln-mgmt", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["vuln"] },
  { name: "Portfolio · Incident Timeline", route: "/portfolio/incident-timeline", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["timeline", "incident"] },
  { name: "Portfolio · CVE Lab", route: "/portfolio/cve-lab", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["cve", "lab"] },
  { name: "Portfolio · Anomaly Detection", route: "/portfolio/anomaly-detection", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["anomaly"] },
  { name: "Portfolio · Port Hardening", route: "/portfolio/port-hardening", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["hardening", "port"] },
  { name: "Portfolio · VLANs / Subnets", route: "/portfolio/vlans-subnets", areaPt: "Portfolio", areaEn: "Portfolio", aliases: ["vlan", "subnet"] },
  { name: "Portfolio · AD Attacks", route: "/portfolio/offsec/ad-attacks", areaPt: "OffSec", areaEn: "OffSec", aliases: ["ad", "kerberos", "ldap"] },
  { name: "Portfolio · Web Pentest", route: "/portfolio/offsec/web-pentest", areaPt: "OffSec", areaEn: "OffSec", aliases: ["web", "pentest"] },
  { name: "Portfolio · Mobile/API Pentest", route: "/portfolio/offsec/mobile-api", areaPt: "OffSec", areaEn: "OffSec", aliases: ["mobile", "api"] },
  { name: "Portfolio · Wireless Pentest", route: "/portfolio/offsec/wireless", areaPt: "OffSec", areaEn: "OffSec", aliases: ["wifi", "wireless"] },

  // OSINT subpáginas
  { name: "OSINT · Shodan", route: "/osint-center/shodan", areaPt: "OSINT", areaEn: "OSINT" },
  { name: "OSINT · DNS / WHOIS", route: "/osint-center/dns-whois", areaPt: "OSINT", areaEn: "OSINT", aliases: ["dns", "whois"] },
  { name: "OSINT · Subdomains", route: "/osint-center/subdomains", areaPt: "OSINT", areaEn: "OSINT" },
  { name: "OSINT · ASN / BGP", route: "/osint-center/asn-bgp", areaPt: "OSINT", areaEn: "OSINT", aliases: ["asn", "bgp"] },
  { name: "OSINT · SSL Certs", route: "/osint-center/ssl-certs", areaPt: "OSINT", areaEn: "OSINT", aliases: ["ssl", "tls", "ct"] },
  { name: "OSINT · MITRE ATT&CK", route: "/osint-center/mitre-attack", areaPt: "OSINT", areaEn: "OSINT", aliases: ["mitre", "attck"] },
  { name: "OSINT · Email Harvesting", route: "/osint-center/email-harvesting", areaPt: "OSINT", areaEn: "OSINT", aliases: ["email"] },
  { name: "OSINT · Breach Data", route: "/osint-center/breach-data", areaPt: "OSINT", areaEn: "OSINT", aliases: ["breach", "leak"] },
  { name: "OSINT · IOC", route: "/osint-center/ioc", areaPt: "OSINT", areaEn: "OSINT", aliases: ["ioc"] },
  { name: "OSINT · Dorks", route: "/osint-center/dorks", areaPt: "OSINT", areaEn: "OSINT", aliases: ["dork", "google"] },
  { name: "OSINT · Metadata", route: "/osint-center/metadata", areaPt: "OSINT", areaEn: "OSINT", aliases: ["exif"] },
  { name: "OSINT · Social Networks", route: "/osint-center/social-networks", areaPt: "OSINT", areaEn: "OSINT", aliases: ["social"] },
  { name: "OSINT · Exposure Map", route: "/osint-center/exposure-map", areaPt: "OSINT", areaEn: "OSINT", aliases: ["exposure"] },
  { name: "OSINT · MISP Feeds", route: "/osint-center/misp-feeds", areaPt: "OSINT", areaEn: "OSINT", aliases: ["misp", "feeds"] },
  { name: "OSINT · Executive Summary", route: "/osint-center/executive-summary", areaPt: "OSINT", areaEn: "OSINT", aliases: ["resumo", "executivo"] },

  // Outras páginas
  { name: "Cursos", route: "/cursos", areaPt: "Aprender", areaEn: "Learn", aliases: ["cursos", "courses"] },
  { name: "Certificações", route: "/certificacoes", areaPt: "Aprender", areaEn: "Learn", aliases: ["certs", "certificacoes"] },
  { name: "Ferramentas Gratuitas", route: "/ferramentas-gratuitas", areaPt: "Aprender", areaEn: "Learn", aliases: ["gratis", "free"] },
  { name: "Kordelio (AI)", route: "/kordelio", areaPt: "AI", areaEn: "AI", aliases: ["ai", "chat", "assistant"] },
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
