import { useMemo, useState } from "react";
import {
  Building2, Cpu, Network, ShieldCheck, Database, MapPin, ExternalLink, Search,
  Radio, Lock, Activity, FileSearch, Globe2, Cloud, Eye, Layers, Gauge, Siren,
  Workflow, Wifi, Bot, ScrollText,
  FileText, ClipboardCheck, Wrench, Terminal, Bug, Package, Shield, CreditCard,
  KeyRound, GitBranch, Award, ClipboardList,
} from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { LegalNotice } from "./components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import type { LucideIcon } from "lucide-react";

/* =========================================================================
   Smart Cities — Intern Toolkit (Orientador-Grade)
   20 ferramentas/funções imprescindíveis para um estagiário CET-5 em
   projetos de Smart Cities (IoT/OT, redes urbanas, dados, GRC e privacidade).
   100% educativo, fontes públicas/open-source. Sem PII.
   ========================================================================= */

type Tool = {
  id: string;
  name: string;
  icon: LucideIcon;
  category: "iot" | "net" | "data" | "grc" | "audit";
  ptWhat: string; enWhat: string;
  ptWhy: string; enWhy: string;
  example?: string;
  url: string;
  tags: string[];
};

const TOOLS: Tool[] = [
  // ---------- IoT / OT (5) ----------
  {
    id: "shodan-ics", name: "Shodan ICS Dorks", icon: Search, category: "iot",
    ptWhat: "Inventaria dispositivos urbanos expostos (semáforos, PLCs, câmaras, parquímetros, EV chargers).",
    enWhat: "Inventories exposed urban devices (traffic lights, PLCs, cameras, parking meters, EV chargers).",
    ptWhy: "Permite ao estagiário descobrir, em minutos, ativos da cidade publicados sem querer na Internet — base de qualquer projeto de hardening.",
    enWhy: "Lets the intern discover, in minutes, city assets accidentally exposed on the Internet — foundation of any hardening project.",
    example: 'country:"PT" port:502 product:"Modicon" — // Modbus PLCs',
    url: "https://www.shodan.io/search/filters",
    tags: ["ICS", "Modbus", "BACnet"],
  },
  {
    id: "censys-ot", name: "Censys ASM (OT view)", icon: Globe2, category: "iot",
    ptWhat: "Mapeia superfície de ataque OT/IoT por organização (operadora de mobilidade, águas, energia).",
    enWhat: "Maps OT/IoT attack surface per organization (mobility, water, energy operator).",
    ptWhy: "Excelente para o relatório inicial de exposição num projeto Smart City, com evidências defensáveis.",
    enWhy: "Great for the initial exposure report in a Smart City project, with defensible evidence.",
    url: "https://search.censys.io/",
    tags: ["ASM", "Discovery"],
  },
  {
    id: "nmap-ics", name: "Nmap NSE — ICS scripts", icon: Cpu, category: "iot",
    ptWhat: "Scripts NSE específicos para Modbus, S7, BACnet, EtherNet/IP e DNP3 (modo passivo/seguro em OT).",
    enWhat: "NSE scripts for Modbus, S7, BACnet, EtherNet/IP and DNP3 (passive/safe mode in OT).",
    ptWhy: "Demonstra que o estagiário sabe que NUNCA se faz scan agressivo a OT — usa --script safe e timing T1.",
    enWhy: "Shows the intern knows you NEVER aggressive-scan OT — uses --script safe and timing T1.",
    example: "nmap -sT -Pn --script modbus-discover -p 502 --script-args='modbus-discover.aggressive=false' 10.10.0.0/24",
    url: "https://nmap.org/nsedoc/categories/discovery.html",
    tags: ["Modbus", "S7", "BACnet"],
  },
  {
    id: "wireshark-iot", name: "Wireshark dissectors IoT/OT", icon: Activity, category: "iot",
    ptWhat: "Dissectors nativos para MQTT, CoAP, LoRaWAN, Zigbee, Modbus/TCP, Profinet e DLMS/COSEM.",
    enWhat: "Native dissectors for MQTT, CoAP, LoRaWAN, Zigbee, Modbus/TCP, Profinet and DLMS/COSEM.",
    ptWhy: "Permite validar telemetria de sensores urbanos e identificar tráfego em claro (chave do hardening).",
    enWhy: "Lets you validate urban sensor telemetry and identify cleartext traffic (key to hardening).",
    example: "tshark -i eth0 -Y 'mqtt.msgtype == 3' -T fields -e mqtt.topic -e mqtt.msg",
    url: "https://wiki.wireshark.org/IoT",
    tags: ["MQTT", "CoAP", "LoRaWAN"],
  },
  {
    id: "iec62443", name: "IEC 62443 (Zones & Conduits)", icon: Layers, category: "iot",
    ptWhat: "Framework internacional para segurança de sistemas industriais e cidades inteligentes.",
    enWhat: "International framework for security of industrial systems and smart cities.",
    ptWhy: "É a referência que a Siemens/Inetum usam em RFP de Smart City — saber falar SL-T 1–4 e Zones/Conduits é diferenciador.",
    enWhy: "The reference Siemens/Inetum use in Smart City RFPs — speaking SL-T 1–4 and Zones/Conduits is a differentiator.",
    url: "https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards",
    tags: ["OT", "ISA/IEC"],
  },

  // ---------- Network & Edge (5) ----------
  {
    id: "zeek", name: "Zeek (Bro)", icon: Network, category: "net",
    ptWhat: "Sensor passivo de rede que produz logs ricos (conn, dns, http, ssl, x509, weird).",
    enWhat: "Passive network sensor producing rich logs (conn, dns, http, ssl, x509, weird).",
    ptWhy: "Ideal para uplinks de barramentos urbanos onde não se pode injetar tráfego — só observar.",
    enWhy: "Perfect for urban uplinks where you can't inject traffic — only observe.",
    example: "zeek -i eth1 local",
    url: "https://zeek.org/",
    tags: ["NDR", "Passive"],
  },
  {
    id: "suricata-iot", name: "Suricata + ET IoT/SCADA", icon: Siren, category: "net",
    ptWhat: "IDS/IPS com regras Emerging Threats específicas para SCADA, Modbus, DNP3 e botnets IoT (Mirai).",
    enWhat: "IDS/IPS with Emerging Threats rules for SCADA, Modbus, DNP3 and IoT botnets (Mirai).",
    ptWhy: "Detecção out-of-the-box para os ataques mais comuns contra infraestrutura urbana.",
    enWhy: "Out-of-the-box detection for the most common attacks against urban infrastructure.",
    example: "suricata -c /etc/suricata/suricata.yaml -i eth0 -S /etc/suricata/rules/scada.rules",
    url: "https://rules.emergingthreats.net/",
    tags: ["IDS", "SCADA"],
  },
  {
    id: "mosquitto", name: "Mosquitto MQTT hardening", icon: Radio, category: "net",
    ptWhat: "Broker MQTT — configuração TLS mútuo, ACL por tópico e autenticação por certificado para sensores.",
    enWhat: "MQTT broker — mTLS, per-topic ACL and certificate-based auth for sensors.",
    ptWhy: "MQTT é a espinha dorsal de quase toda Smart City; saber endurecê-lo é estagiário-de-elite.",
    enWhy: "MQTT is the backbone of almost every Smart City; hardening it is elite-intern level.",
    example: "listener 8883\ncafile /etc/mosquitto/ca.crt\nrequire_certificate true\nuse_identity_as_username true",
    url: "https://mosquitto.org/documentation/authentication-methods/",
    tags: ["MQTT", "TLS"],
  },
  {
    id: "lorawan-sec", name: "LoRaWAN Security (ChirpStack)", icon: Wifi, category: "net",
    ptWhat: "Stack open-source para gerir gateways LoRa — rotação de AppKey, Join Server, ADR e frame counters.",
    enWhat: "Open-source stack to manage LoRa gateways — AppKey rotation, Join Server, ADR and frame counters.",
    ptWhy: "Sensores de qualidade do ar, parqueamento e iluminação usam LoRaWAN — chaves comprometidas = cidade comprometida.",
    enWhy: "Air-quality, parking and lighting sensors use LoRaWAN — compromised keys = compromised city.",
    url: "https://www.chirpstack.io/",
    tags: ["LoRaWAN", "LPWAN"],
  },
  {
    id: "edge-hardening", name: "Edge Gateway Hardening (CIS)", icon: Lock, category: "net",
    ptWhat: "Aplicar CIS Benchmarks a gateways edge (Debian/Ubuntu, Docker), com auditoria via Lynis e Trivy.",
    enWhat: "Apply CIS Benchmarks to edge gateways (Debian/Ubuntu, Docker), audited via Lynis and Trivy.",
    ptWhy: "Os edge gateways são alvo nº1 (instalados em postes, armários de rua) — hardening é mandatório.",
    enWhy: "Edge gateways are target #1 (mounted on poles, street cabinets) — hardening is mandatory.",
    example: "lynis audit system --quick && trivy fs --severity HIGH,CRITICAL /opt/edge",
    url: "https://www.cisecurity.org/cis-benchmarks",
    tags: ["CIS", "Edge"],
  },

  // ---------- Data & Cloud (5) ----------
  {
    id: "kafka-sec", name: "Apache Kafka (SASL/mTLS + ACLs)", icon: Workflow, category: "data",
    ptWhat: "Bus de eventos para telemetria urbana — autenticação SASL/SCRAM ou mTLS + ACLs por tópico.",
    enWhat: "Event bus for urban telemetry — SASL/SCRAM or mTLS auth + per-topic ACLs.",
    ptWhy: "Sem ACLs, qualquer micro-serviço lê dados de tráfego, câmaras e contadores — isolamento por domínio é crítico.",
    enWhy: "Without ACLs, any microservice reads traffic, camera and meter data — domain isolation is critical.",
    example: "kafka-acls --bootstrap-server :9092 --add --allow-principal User:traffic --topic city.traffic --operation Read",
    url: "https://kafka.apache.org/documentation/#security",
    tags: ["Kafka", "Streaming"],
  },
  {
    id: "fiware", name: "FIWARE NGSI-LD (Orion-LD)", icon: Cloud, category: "data",
    ptWhat: "Standard europeu para context brokers de Smart Cities (ETSI ISG CIM).",
    enWhat: "European standard for Smart City context brokers (ETSI ISG CIM).",
    ptWhy: "Lisboa, Porto, Santander e Valencia usam FIWARE — falar NGSI-LD impressiona qualquer orientador.",
    enWhy: "Lisbon, Porto, Santander and Valencia use FIWARE — speaking NGSI-LD impresses any mentor.",
    url: "https://fiware-orion.readthedocs.io/",
    tags: ["FIWARE", "NGSI-LD"],
  },
  {
    id: "opencti", name: "OpenCTI + Smart City CTI", icon: Eye, category: "data",
    ptWhat: "Plataforma CTI para correlacionar IoCs específicos de OT/Smart City (CISA ICS-CERT, Dragos, MITRE ATT&CK for ICS).",
    enWhat: "CTI platform to correlate OT/Smart City IoCs (CISA ICS-CERT, Dragos, MITRE ATT&CK for ICS).",
    ptWhy: "Mostra ao orientador que o estagiário consome inteligência sectorial, não apenas IT genérica.",
    enWhy: "Shows the mentor the intern consumes sector intel, not just generic IT.",
    url: "https://www.opencti.io/",
    tags: ["CTI", "ATT&CK ICS"],
  },
  {
    id: "grafana-city", name: "Grafana + Prometheus (city KPIs)", icon: Gauge, category: "data",
    ptWhat: "Dashboards de saúde de sensores, latência de gateways, uptime de Mosquitto/Kafka, alertas via Alertmanager.",
    enWhat: "Dashboards for sensor health, gateway latency, Mosquitto/Kafka uptime, alerts via Alertmanager.",
    ptWhy: "Operações de cidade são 24/7 — sem observability, não há SLA defensável.",
    enWhy: "City ops are 24/7 — no observability, no defensible SLA.",
    url: "https://grafana.com/grafana/dashboards/?dataSource=prometheus&search=iot",
    tags: ["Observability"],
  },
  {
    id: "minio-immutable", name: "MinIO Object Lock (evidence)", icon: Database, category: "data",
    ptWhat: "Storage S3-compat com WORM/Object-Lock para guardar imagens CCTV e logs com integridade legal.",
    enWhat: "S3-compatible storage with WORM/Object-Lock to keep CCTV footage and logs with legal integrity.",
    ptWhy: "Câmaras municipais e LPRs geram prova judicial — imutabilidade é exigência GDPR e Lei 109/2009.",
    enWhy: "Municipal cameras and LPRs generate court evidence — immutability is required by GDPR and Law 109/2009.",
    url: "https://min.io/docs/minio/linux/administration/object-management/object-retention.html",
    tags: ["WORM", "S3"],
  },

  // ---------- GRC, Privacy & Frameworks (5) ----------
  {
    id: "enisa-sc", name: "ENISA Smart Cities Guidelines", icon: ScrollText, category: "grc",
    ptWhat: "Boas práticas oficiais da ENISA para mobilidade inteligente, IoT em cidades e procurement seguro.",
    enWhat: "Official ENISA best practices for smart mobility, urban IoT and secure procurement.",
    ptWhy: "Em concursos públicos europeus, citar ENISA dá pontos imediatos.",
    enWhy: "In European public tenders, citing ENISA scores immediate points.",
    url: "https://www.enisa.europa.eu/topics/critical-information-infrastructures-and-services/smart-infrastructures",
    tags: ["ENISA", "EU"],
  },
  {
    id: "dpia-sensors", name: "DPIA / AIPD para Sensores", icon: FileSearch, category: "grc",
    ptWhat: "Avaliação de impacto sobre proteção de dados (RGPD Art. 35) específica para câmaras, LPR, Wi-Fi tracking, contadores.",
    enWhat: "Data Protection Impact Assessment (GDPR Art. 35) for cameras, LPR, Wi-Fi tracking, smart meters.",
    ptWhy: "Sem DPIA aprovado pela CNPD/EDPB, o projeto não arranca legalmente em Portugal/UE.",
    enWhy: "Without a DPIA approved by CNPD/EDPB, the project can't legally launch in Portugal/EU.",
    url: "https://www.cnpd.pt/organizacoes/avaliacao-de-impacto/",
    tags: ["RGPD", "Art. 35"],
  },
  {
    id: "iso27701", name: "ISO/IEC 27701 (PIMS)", icon: ShieldCheck, category: "grc",
    ptWhat: "Sistema de Gestão da Privacidade da Informação — extensão do ISO 27001 para tratar dados pessoais.",
    enWhat: "Privacy Information Management System — ISO 27001 extension for personal data.",
    ptWhy: "Smart Cities tratam dados de cidadãos em massa; PIMS é o que separa um projeto sério de um piloto.",
    enWhy: "Smart Cities process citizen data at scale; PIMS separates a serious project from a pilot.",
    url: "https://www.iso.org/standard/71670.html",
    tags: ["ISO 27701", "PIMS"],
  },
  {
    id: "nis2-essential", name: "NIS2 — Setores Essenciais (Águas, Energia, Transportes)", icon: Building2, category: "grc",
    ptWhat: "Diretiva (UE) 2022/2555 transposta pela Lei 49/2024 — obrigações para entidades essenciais e importantes.",
    enWhat: "Directive (EU) 2022/2555 transposed by Law 49/2024 — duties for essential and important entities.",
    ptWhy: "Câmaras municipais que operam infraestruturas críticas estão abrangidas — saber prazos de notificação (24h/72h/1mês) é obrigatório.",
    enWhy: "Municipalities running critical infrastructure are covered — knowing notification windows (24h/72h/1m) is mandatory.",
    url: "https://www.cncs.gov.pt/pt/diretiva-nis-2/",
    tags: ["NIS2", "CNCS"],
  },
  {
    id: "attack-ics", name: "MITRE ATT&CK for ICS", icon: Bot, category: "grc",
    ptWhat: "Matriz de TTPs específicos para sistemas industriais — referência mundial para deteção e Threat Hunting OT.",
    enWhat: "TTP matrix specific to industrial systems — world reference for detection and OT threat hunting.",
    ptWhy: "Mapear deteções (Suricata/Zeek) a técnicas ATT&CK ICS dá maturidade D5 a um SOC municipal.",
    enWhy: "Mapping detections (Suricata/Zeek) to ATT&CK ICS techniques gives a municipal SOC D5 maturity.",
    url: "https://attack.mitre.org/matrices/ics/",
    tags: ["ATT&CK", "OT"],
  },

  // ============= AUDITORIA Smart Cities (20) =============
  {
    id: "iso19011", name: "ISO 19011 — Audit Management", icon: ScrollText, category: "audit",
    ptWhat: "Diretrizes oficiais para planeamento, condução e relatório de auditorias a sistemas de gestão.",
    enWhat: "Official guidelines to plan, conduct and report management-system audits.",
    ptWhy: "É a bíblia do auditor — citá-la num plano de auditoria municipal é sinal imediato de profissionalismo.",
    enWhy: "The auditor's bible — citing it in a municipal audit plan is an immediate professionalism signal.",
    url: "https://www.iso.org/standard/70017.html",
    tags: ["ISO 19011", "Audit"],
  },
  {
    id: "isa62443-2-1", name: "ISA/IEC 62443-2-1 Conformity Checklist", icon: ClipboardList, category: "audit",
    ptWhat: "Checklist de conformidade para Cybersecurity Management Systems (CSMS) em IACS/Smart Cities.",
    enWhat: "Conformity checklist for Cybersecurity Management Systems (CSMS) in IACS/Smart Cities.",
    ptWhy: "Em RFP da Siemens/Inetum, esta é a checklist usada para validar fornecedores de OT.",
    enWhy: "In Siemens/Inetum RFPs, this is the checklist used to validate OT vendors.",
    url: "https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards",
    tags: ["IEC 62443", "CSMS"],
  },
  {
    id: "enisa-audit-wb", name: "ENISA Smart Cities Audit Workbook", icon: FileSearch, category: "audit",
    ptWhat: "Workbook ENISA com perguntas de auditoria para mobilidade inteligente, IoT urbano e procurement.",
    enWhat: "ENISA workbook with audit questions for smart mobility, urban IoT and procurement.",
    ptWhy: "Pronto a usar em auditorias internas — orientador europeu reconhece-o de imediato.",
    enWhy: "Ready to use for internal audits — any European mentor recognises it instantly.",
    url: "https://www.enisa.europa.eu/publications/good-practices-for-security-of-smart-cars",
    tags: ["ENISA", "Workbook"],
  },
  {
    id: "csa-caiq", name: "CSA CAIQ / STAR Self-Assessment", icon: Cloud, category: "audit",
    ptWhat: "Consensus Assessments Initiative Questionnaire — 261 perguntas para auditar fornecedores cloud.",
    enWhat: "Consensus Assessments Initiative Questionnaire — 261 questions to audit cloud vendors.",
    ptWhy: "Smart Cities = SaaS de mobilidade, energia, vídeo. Sem CAIQ assinado, nenhum fornecedor entra.",
    enWhy: "Smart Cities = SaaS for mobility, energy, video. No signed CAIQ, no vendor onboarded.",
    url: "https://cloudsecurityalliance.org/star/",
    tags: ["CSA", "Cloud"],
  },
  {
    id: "nis2-saq-cncs", name: "NIS2 Self-Assessment (CNCS)", icon: Building2, category: "audit",
    ptWhat: "Questionário de autoavaliação NIS2 do CNCS para entidades essenciais e importantes em Portugal.",
    enWhat: "CNCS NIS2 self-assessment questionnaire for essential and important entities in Portugal.",
    ptWhy: "Para câmaras municipais, é literalmente o ponto de partida da auditoria de conformidade.",
    enWhy: "For municipalities, it is literally the starting point of the compliance audit.",
    url: "https://www.cncs.gov.pt/pt/diretiva-nis-2/",
    tags: ["NIS2", "CNCS"],
  },
  {
    id: "ropa-art30", name: "ROPA — RGPD Art. 30", icon: FileText, category: "audit",
    ptWhat: "Registo de Atividades de Tratamento — modelo CNPD para auditar fluxos de dados de cidadãos.",
    enWhat: "Records of Processing Activities — CNPD template to audit citizen data flows.",
    ptWhy: "Sem ROPA atualizada, qualquer auditoria CNPD termina com não-conformidade major.",
    enWhy: "Without an up-to-date ROPA, any CNPD audit ends with a major non-conformity.",
    url: "https://www.cnpd.pt/organizacoes/registo-de-atividades-de-tratamento/",
    tags: ["RGPD", "Art. 30"],
  },
  {
    id: "cis-v8-ig1", name: "CIS Controls v8 — IG1 Audit", icon: ClipboardCheck, category: "audit",
    ptWhat: "56 salvaguardas mínimas (Implementation Group 1) — checklist auditável para IT municipal.",
    enWhat: "56 essential safeguards (Implementation Group 1) — auditable checklist for municipal IT.",
    ptWhy: "Excelente baseline para câmaras pequenas/médias; mapeia para NIS2, ISO 27001 e NIST CSF.",
    enWhy: "Great baseline for small/medium municipalities; maps to NIS2, ISO 27001 and NIST CSF.",
    url: "https://www.cisecurity.org/controls/cis-controls-list",
    tags: ["CIS v8", "IG1"],
  },
  {
    id: "openscap", name: "OpenSCAP / SCAP-Workbench", icon: Wrench, category: "audit",
    ptWhat: "Auditoria automática de configuração contra perfis SCAP (CIS, STIG, PCI) em servidores edge.",
    enWhat: "Automated configuration audit against SCAP profiles (CIS, STIG, PCI) on edge servers.",
    ptWhy: "Gera relatórios HTML/XCCDF prontos a entregar — auditor sai a sorrir.",
    enWhy: "Produces HTML/XCCDF reports ready to deliver — the auditor leaves smiling.",
    example: "oscap xccdf eval --profile xccdf_org.ssgproject.content_profile_cis --report report.html /usr/share/xml/scap/ssg/content/ssg-ubuntu2204-ds.xml",
    url: "https://www.open-scap.org/",
    tags: ["SCAP", "STIG"],
  },
  {
    id: "lynis", name: "Lynis — Linux Hardening Audit", icon: Terminal, category: "audit",
    ptWhat: "Auditoria de hardening em servidores e edge gateways (Debian/Ubuntu/RHEL).",
    enWhat: "Hardening audit for servers and edge gateways (Debian/Ubuntu/RHEL).",
    ptWhy: "Output detalhado com warnings + suggestions; perfeito como anexo de auditoria técnica.",
    enWhy: "Detailed output with warnings + suggestions; perfect as a technical-audit annex.",
    example: "lynis audit system --report-file /var/log/lynis-report.dat",
    url: "https://cisofy.com/lynis/",
    tags: ["Linux", "Hardening"],
  },
  {
    id: "wazuh-sca", name: "Wazuh SCA — Security Configuration Assessment", icon: ShieldCheck, category: "audit",
    ptWhat: "Avaliação contínua de configuração contra políticas (CIS, PCI) na frota IoT/edge.",
    enWhat: "Continuous configuration assessment against policies (CIS, PCI) across IoT/edge fleet.",
    ptWhy: "Auditoria que corre 24/7, não só uma vez por ano — diferencial absoluto num SOC municipal.",
    enWhy: "Audit running 24/7, not once a year — absolute differentiator in a municipal SOC.",
    url: "https://documentation.wazuh.com/current/user-manual/capabilities/sec-config-assessment/",
    tags: ["Wazuh", "SCA"],
  },
  {
    id: "openvas", name: "OpenVAS / Greenbone — Vulnerability Audit", icon: Bug, category: "audit",
    ptWhat: "Scanner de vulnerabilidades open-source para auditorias periódicas a servidores e edge.",
    enWhat: "Open-source vulnerability scanner for periodic audits of servers and edge.",
    ptWhy: "Substitui Nessus em câmaras com orçamento limitado; relatórios PDF/CSV para auditoria.",
    enWhy: "Replaces Nessus in budget-limited municipalities; PDF/CSV reports for audit.",
    url: "https://www.greenbone.net/en/community-edition/",
    tags: ["VA", "Greenbone"],
  },
  {
    id: "sbom-cdx", name: "CycloneDX SBOM — Firmware Inventory", icon: Package, category: "audit",
    ptWhat: "Software Bill of Materials para firmware de sensores, gateways e câmaras (formato CycloneDX/SPDX).",
    enWhat: "Software Bill of Materials for sensor, gateway and camera firmware (CycloneDX/SPDX format).",
    ptWhy: "Exigência da Cyber Resilience Act (UE) e EO 14028 — sem SBOM, fornecedor é eliminado.",
    enWhy: "Required by EU Cyber Resilience Act and EO 14028 — without SBOM, vendor is dropped.",
    example: "syft packages dir:/firmware -o cyclonedx-json > sbom.cdx.json",
    url: "https://cyclonedx.org/",
    tags: ["SBOM", "CRA"],
  },
  {
    id: "d3fend", name: "MITRE D3FEND — Defensive Mapping", icon: Shield, category: "audit",
    ptWhat: "Ontologia de contramedidas defensivas mapeada a ATT&CK — usado para auditar cobertura.",
    enWhat: "Defensive countermeasure ontology mapped to ATT&CK — used to audit coverage.",
    ptWhy: "Permite responder à pergunta clássica do auditor: 'que controlos têm e contra que TTPs?'.",
    enWhy: "Answers the classic auditor question: 'which controls do you have and against what TTPs?'.",
    url: "https://d3fend.mitre.org/",
    tags: ["D3FEND", "ATT&CK"],
  },
  {
    id: "pci-saq", name: "PCI DSS v4.0 SAQ — Parking/Ticketing", icon: CreditCard, category: "audit",
    ptWhat: "Self-Assessment Questionnaire PCI DSS para parquímetros, ticketing e cobrança em transportes.",
    enWhat: "PCI DSS Self-Assessment Questionnaire for parking, ticketing and transport fares.",
    ptWhy: "Qualquer Smart City processa cartões — sem SAQ válido, fines do PCI Council e bancos adquirentes.",
    enWhy: "Any Smart City processes cards — no valid SAQ means PCI Council and acquirer fines.",
    url: "https://www.pcisecuritystandards.org/document_library/",
    tags: ["PCI DSS", "v4.0"],
  },
  {
    id: "iso27001-annexa", name: "ISO 27001:2022 Annex A Audit Kit", icon: ClipboardCheck, category: "audit",
    ptWhat: "Checklist auditável dos 93 controlos do Annex A (4 temas: organizacional, pessoas, físico, tecnológico).",
    enWhat: "Auditable checklist of the 93 Annex A controls (4 themes: organizational, people, physical, technological).",
    ptWhy: "Já existe no programa (GRC Center → Iso27001AuditKit) — base obrigatória para certificação.",
    enWhy: "Already in the program (GRC Center → Iso27001AuditKit) — mandatory base for certification.",
    url: "https://www.iso.org/standard/27001",
    tags: ["ISO 27001", "Annex A"],
  },
  {
    id: "immudb", name: "Immudb / Loki — Tamper-Evident Audit Trail", icon: KeyRound, category: "audit",
    ptWhat: "Base de dados imutável (Merkle-tree) para guardar logs de auditoria com prova criptográfica.",
    enWhat: "Immutable database (Merkle-tree) to store audit logs with cryptographic proof.",
    ptWhy: "Garante integridade legal da trilha de auditoria (Lei 109/2009, RGPD Art. 32).",
    enWhy: "Guarantees legal integrity of the audit trail (Law 109/2009, GDPR Art. 32).",
    url: "https://immudb.io/",
    tags: ["WORM", "Integrity"],
  },
  {
    id: "pbd-7", name: "Privacy by Design — Cavoukian 7 Principles", icon: Eye, category: "audit",
    ptWhat: "Os 7 princípios de Privacy by Design — usados para auditar projetos antes de desenho técnico.",
    enWhat: "The 7 Privacy by Design principles — used to audit projects before technical design.",
    ptWhy: "Câmaras Lisboa/Porto exigem PbD em todos os RFP; saber citá-los é nível sénior.",
    enWhy: "Lisbon/Porto municipalities require PbD in every RFP; quoting them is senior-level.",
    url: "https://iapp.org/resources/article/privacy-by-design-the-7-foundational-principles/",
    tags: ["PbD", "Privacy"],
  },
  {
    id: "linddun", name: "LINDDUN — Privacy Threat Modeling", icon: GitBranch, category: "audit",
    ptWhat: "Threat modeling focado em privacidade (Linkability, Identifiability, Non-repudiation, Detectability...).",
    enWhat: "Privacy-focused threat modeling (Linkability, Identifiability, Non-repudiation, Detectability...).",
    ptWhy: "Complemento perfeito ao STRIDE — exigido para projetos com vídeo, LPR, Wi-Fi tracking.",
    enWhy: "Perfect complement to STRIDE — required for video, LPR, Wi-Fi tracking projects.",
    url: "https://linddun.org/",
    tags: ["LINDDUN", "Privacy TM"],
  },
  {
    id: "soc2-ready", name: "SOC 2 Type II — Vendor Readiness", icon: Award, category: "audit",
    ptWhat: "Avaliação de prontidão SOC 2 (Trust Service Criteria) para fornecedores SaaS de Smart City.",
    enWhat: "SOC 2 (Trust Service Criteria) readiness assessment for Smart City SaaS vendors.",
    ptWhy: "Fornecedores com SOC 2 Type II reduzem risco contratual; ausência = red flag em due diligence.",
    enWhy: "Vendors with SOC 2 Type II reduce contractual risk; absence = red flag in due diligence.",
    url: "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2",
    tags: ["SOC 2", "TSC"],
  },
  {
    id: "steampipe", name: "Steampipe / Cloud Custodian — Continuous Audit", icon: Workflow, category: "audit",
    ptWhat: "Auditoria contínua de tenants AWS/Azure/GCP municipais via SQL (Steampipe) ou políticas YAML (Custodian).",
    enWhat: "Continuous audit of AWS/Azure/GCP municipal tenants via SQL (Steampipe) or YAML policies (Custodian).",
    ptWhy: "Transforma auditoria pontual em controlo contínuo — exatamente o que NIS2 art. 21 exige.",
    enWhy: "Turns point-in-time audit into continuous control — exactly what NIS2 art. 21 requires.",
    example: "steampipe query \"select name, encryption from aws_s3_bucket where encryption is null\"",
    url: "https://steampipe.io/",
    tags: ["Continuous", "Cloud"],
  },
];

const CATEGORIES = [
  { id: "iot",   ptLabel: "IoT & OT",            enLabel: "IoT & OT",            icon: Cpu },
  { id: "net",   ptLabel: "Rede & Edge",         enLabel: "Network & Edge",      icon: Network },
  { id: "data",  ptLabel: "Dados & Cloud",       enLabel: "Data & Cloud",        icon: Database },
  { id: "grc",   ptLabel: "GRC & Privacidade",   enLabel: "GRC & Privacy",       icon: ShieldCheck },
  { id: "audit", ptLabel: "Auditoria",           enLabel: "Audit",               icon: ClipboardCheck },
] as const;

function ToolCard({ tool }: { tool: Tool }) {
  const { pick } = useLang();
  const Icon = tool.icon;
  return (
    <article className="rounded-xl border border-border/60 bg-card/60 p-4 hover:border-primary/40 transition-colors">
      <header className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="rounded-md bg-primary/10 p-1.5 ring-1 ring-primary/20 shrink-0">
            <Icon className="h-4 w-4 text-primary" />
          </div>
          <h3 className="text-sm font-semibold truncate">{tool.name}</h3>
        </div>
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] text-primary inline-flex items-center gap-1 hover:underline shrink-0"
          aria-label={`Open ${tool.name} reference`}
        >
          docs <ExternalLink className="h-3 w-3" />
        </a>
      </header>
      <p className="text-xs text-foreground/90 mb-2">{pick(tool.ptWhat, tool.enWhat)}</p>
      <p className="text-[11px] text-muted-foreground italic mb-2">
        <span className="not-italic font-semibold text-foreground/80">{pick("Porquê: ", "Why: ")}</span>
        {pick(tool.ptWhy, tool.enWhy)}
      </p>
      {tool.example && (
        <pre className="rounded-md border border-border/60 bg-background/80 p-2 text-[11px] font-mono text-foreground/90 overflow-x-auto whitespace-pre-wrap"><code>{tool.example}</code></pre>
      )}
      <div className="mt-2 flex flex-wrap gap-1">
        {tool.tags.map((t) => (
          <Badge key={t} variant="outline" className="text-[9px] font-mono uppercase tracking-wider">{t}</Badge>
        ))}
      </div>
    </article>
  );
}

export default function SmartCitiesPage() {
  const { t, pick } = useLang();
  const [tab, setTab] = useState<"all" | (typeof CATEGORIES)[number]["id"]>("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return TOOLS.filter((t2) => (tab === "all" || t2.category === tab))
      .filter((t2) => {
        if (!term) return true;
        return [t2.name, t2.ptWhat, t2.enWhat, ...t2.tags].join(" ").toLowerCase().includes(term);
      });
  }, [tab, q]);

  return (
    <PortfolioShell>
      <PageHeader
        eyebrow={t("Smart Cities — Toolkit do Estagiário", "Smart Cities — Intern Toolkit")}
        title={t(
          "20 ferramentas que deixam o orientador estupefacto",
          "20 tools that leave your mentor stunned",
        )}
        description={t(
          "Selecionadas como se fosse o orientador de estágio em projetos de Smart Cities (mobilidade, energia, águas, iluminação, vídeo urbano e sensores ambientais) a avaliar um estagiário CET-5 em cibersegurança. Cada ferramenta resolve um problema concreto do dia-a-dia: descoberta OT, hardening edge, protocolos IoT, observabilidade, privacidade de cidadãos e compliance NIS2/RGPD.",
          "Picked as a Smart Cities internship mentor (mobility, energy, water, lighting, urban video and environmental sensors) would for a CET-5 cybersecurity intern. Each tool solves a concrete day-to-day problem: OT discovery, edge hardening, IoT protocols, observability, citizen privacy and NIS2/GDPR compliance.",
        )}
      />

      <div className="mb-4 grid gap-3 md:grid-cols-[1fr_auto] items-center">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("Filtrar por nome, tag ou descrição…", "Filter by name, tag or description…")}
            className="w-full rounded-xl border border-border/60 bg-card/70 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            aria-label={t("Filtrar ferramentas", "Filter tools")}
          />
        </div>
        <span className="text-xs text-muted-foreground font-mono">
          {filtered.length}/{TOOLS.length} {t("ferramentas", "tools")}
        </span>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)} className="w-full">
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1 h-auto">
          <TabsTrigger value="all" className="text-xs gap-1"><MapPin className="h-3.5 w-3.5" />{t("Tudo", "All")}</TabsTrigger>
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            return (
              <TabsTrigger key={c.id} value={c.id} className="text-xs gap-1">
                <Icon className="h-3.5 w-3.5" />{pick(c.ptLabel, c.enLabel)}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value={tab} className="mt-4">
          <Panel
            title={t("Catálogo curado", "Curated catalog")}
            icon={<Building2 className="h-4 w-4" />}
            accent="primary"
          >
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((t2) => <ToolCard key={t2.id} tool={t2} />)}
              {filtered.length === 0 && (
                <p className="text-sm text-muted-foreground col-span-full text-center py-6">
                  {t("Sem resultados para esse filtro.", "No results for this filter.")}
                </p>
              )}
            </div>
          </Panel>
        </TabsContent>
      </Tabs>

      <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-foreground/90">
        {t(
          "Conteúdo educativo. Toda a operação contra ativos OT/IoT requer autorização escrita do município/operador e janela de manutenção acordada — Lei 109/2009 e Diretiva NIS2 aplicam-se.",
          "Educational content. Any operation against OT/IoT assets requires written authorization from the municipality/operator and an agreed maintenance window — Portuguese Law 109/2009 and NIS2 Directive apply.",
        )}
      </div>

      <LegalNotice variant="secops" />
    </PortfolioShell>
  );
}
