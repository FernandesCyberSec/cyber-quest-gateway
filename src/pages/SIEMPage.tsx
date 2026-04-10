import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { CommandList, Command } from "@/components/CommandList";
import { ConfigPdfButton } from "@/components/ConfigPdfButton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ToolDef {
  name: string;
  descPt: string;
  descEn: string;
  stepsPt: string[];
  stepsEn: string[];
  cmdFile: string;
  configPt: { titlePt: string; titleEn: string; items: { pt: string; en: string }[] }[];
  category: "siem" | "soar" | "xdr";
}

const siemTools: ToolDef[] = [
  {
    name: "Splunk", category: "siem",
    descPt: "Plataforma líder de mercado para análise de dados de segurança. Oferece pesquisa, monitorização e análise em tempo real.",
    descEn: "Market-leading platform for security data analysis. Offers real-time search, monitoring and analysis.",
    stepsPt: ["Instalar via Docker ou pacote oficial", "Configurar inputs (syslog, ficheiros, APIs)", "Criar índices para diferentes fontes", "Usar SPL para queries", "Configurar alertas e dashboards"],
    stepsEn: ["Install via Docker or official package", "Configure inputs (syslog, files, APIs)", "Create indexes for different sources", "Use SPL for queries", "Configure alerts and dashboards"],
    cmdFile: "splunk",
    configPt: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Docker: docker pull splunk/splunk:latest && docker run -d -p 8000:8000 -e SPLUNK_START_ARGS=--accept-license splunk/splunk:latest", en: "Docker: docker pull splunk/splunk:latest && docker run -d -p 8000:8000 -e SPLUNK_START_ARGS=--accept-license splunk/splunk:latest" },
        { pt: "Aceder via browser: http://localhost:8000", en: "Access via browser: http://localhost:8000" },
      ]},
      { titlePt: "Configuração de Inputs", titleEn: "Input Configuration", items: [
        { pt: "Settings > Data Inputs > configurar syslog (UDP/TCP 514)", en: "Settings > Data Inputs > configure syslog (UDP/TCP 514)" },
        { pt: "Criar índices separados por tipo de dados", en: "Create separate indexes by data type" },
      ]},
    ],
  },
  {
    name: "Wazuh", category: "siem",
    descPt: "Plataforma open-source de deteção de ameaças, monitorização de integridade e resposta a incidentes.",
    descEn: "Open-source platform for threat detection, integrity monitoring and incident response.",
    stepsPt: ["Instalar Wazuh Server", "Instalar agentes nos endpoints", "Configurar regras de deteção", "Integrar com Elastic Stack", "Configurar Active Response"],
    stepsEn: ["Install Wazuh Server", "Install agents on endpoints", "Configure detection rules", "Integrate with Elastic Stack", "Configure Active Response"],
    cmdFile: "wazuh",
    configPt: [
      { titlePt: "Instalação do Servidor", titleEn: "Server Installation", items: [
        { pt: "curl -sO https://packages.wazuh.com/4.x/wazuh-install.sh && sudo bash wazuh-install.sh -a", en: "curl -sO https://packages.wazuh.com/4.x/wazuh-install.sh && sudo bash wazuh-install.sh -a" },
        { pt: "Dashboard disponível em https://localhost:443", en: "Dashboard available at https://localhost:443" },
      ]},
      { titlePt: "Instalação de Agentes", titleEn: "Agent Installation", items: [
        { pt: "Registar agente: /var/ossec/bin/agent-auth -m <WAZUH_SERVER_IP>", en: "Register agent: /var/ossec/bin/agent-auth -m <WAZUH_SERVER_IP>" },
        { pt: "Iniciar agente: systemctl start wazuh-agent", en: "Start agent: systemctl start wazuh-agent" },
      ]},
    ],
  },
  {
    name: "IBM QRadar", category: "siem",
    descPt: "SIEM empresarial da IBM com correlação avançada de eventos e análise de comportamento.",
    descEn: "IBM enterprise SIEM with advanced event correlation and behavior analysis.",
    stepsPt: ["Disponível como Community Edition gratuita", "Configurar log sources", "Criar regras de correlação", "Analisar offenses", "Usar AQL para pesquisas"],
    stepsEn: ["Available as free Community Edition", "Configure log sources", "Create correlation rules", "Analyze offenses", "Use AQL for searches"],
    cmdFile: "qradar",
    configPt: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Descarregar QRadar CE em ibm.com/community/qradar", en: "Download QRadar CE from ibm.com/community/qradar" },
        { pt: "Requisitos: 8GB RAM, 250GB disco, CentOS/RHEL", en: "Requirements: 8GB RAM, 250GB disk, CentOS/RHEL" },
      ]},
    ],
  },
  {
    name: "Elastic SIEM (ELK)", category: "siem",
    descPt: "Stack open-source (Elasticsearch, Logstash, Kibana) muito usado para SIEM.",
    descEn: "Open-source stack (Elasticsearch, Logstash, Kibana) widely used for SIEM.",
    stepsPt: ["Instalar Elasticsearch, Logstash e Kibana", "Configurar Beats", "Criar index patterns", "Usar KQL para pesquisas", "Ativar Security app"],
    stepsEn: ["Install Elasticsearch, Logstash and Kibana", "Configure Beats", "Create index patterns", "Use KQL for searches", "Enable Security app"],
    cmdFile: "elastic",
    configPt: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Docker Compose: docker-compose up para stack completo", en: "Docker Compose: docker-compose up for full stack" },
        { pt: "Kibana: sudo apt install kibana && sudo systemctl enable kibana", en: "Kibana: sudo apt install kibana && sudo systemctl enable kibana" },
      ]},
    ],
  },
  {
    name: "OSSEC", category: "siem",
    descPt: "Sistema de deteção de intrusão baseado em host (HIDS) open-source. Monitoriza logs, integridade de ficheiros e rootkits.",
    descEn: "Open-source host-based intrusion detection system (HIDS). Monitors logs, file integrity and rootkits.",
    stepsPt: ["Instalar OSSEC Server", "Registar agentes", "Configurar regras locais", "Ativar monitorização de integridade", "Configurar respostas ativas"],
    stepsEn: ["Install OSSEC Server", "Register agents", "Configure local rules", "Enable integrity monitoring", "Configure active responses"],
    cmdFile: "ossec",
    configPt: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "apt install ossec-hids ou compilar a partir do código fonte", en: "apt install ossec-hids or compile from source" },
        { pt: "Configuração principal: /var/ossec/etc/ossec.conf", en: "Main config: /var/ossec/etc/ossec.conf" },
      ]},
    ],
  },
  {
    name: "Elastic Security", category: "siem",
    descPt: "Solução de segurança integrada na Elastic Stack com EDR, SIEM e cloud security.",
    descEn: "Security solution integrated into the Elastic Stack with EDR, SIEM and cloud security.",
    stepsPt: ["Instalar Elastic Agent", "Configurar Fleet Server", "Ativar Endpoint Security integration", "Criar regras de deteção", "Usar timeline para investigação"],
    stepsEn: ["Install Elastic Agent", "Configure Fleet Server", "Enable Endpoint Security integration", "Create detection rules", "Use timeline for investigation"],
    cmdFile: "elastic-security",
    configPt: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "elastic-agent install && elastic-agent enroll --url=URL --enrollment-token=TOKEN", en: "elastic-agent install && elastic-agent enroll --url=URL --enrollment-token=TOKEN" },
        { pt: "Ativar em Kibana > Security > Detections > Rules", en: "Enable in Kibana > Security > Detections > Rules" },
      ]},
    ],
  },
  {
    name: "n8n", category: "soar",
    descPt: "Plataforma open-source de automação de workflows. Ideal para orquestração de segurança e resposta automatizada.",
    descEn: "Open-source workflow automation platform. Ideal for security orchestration and automated response.",
    stepsPt: ["Instalar via npm ou Docker", "Aceder ao editor em localhost:5678", "Criar workflows com nós visuais", "Configurar webhooks para alertas", "Integrar com ferramentas SIEM"],
    stepsEn: ["Install via npm or Docker", "Access editor at localhost:5678", "Create workflows with visual nodes", "Configure webhooks for alerts", "Integrate with SIEM tools"],
    cmdFile: "n8n",
    configPt: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "npm install -g n8n && n8n start", en: "npm install -g n8n && n8n start" },
        { pt: "Docker: docker run -d -p 5678:5678 n8nio/n8n", en: "Docker: docker run -d -p 5678:5678 n8nio/n8n" },
      ]},
    ],
  },
  {
    name: "TheHive", category: "soar",
    descPt: "Plataforma open-source escalável de resposta a incidentes de segurança com gestão de casos e integração com MISP e Cortex.",
    descEn: "Scalable open-source security incident response platform with case management and MISP/Cortex integration.",
    stepsPt: ["Instalar TheHive via Docker", "Configurar Elasticsearch como backend", "Integrar com Cortex para análise automática", "Criar templates de casos", "Configurar alertas de feeds externos"],
    stepsEn: ["Install TheHive via Docker", "Configure Elasticsearch as backend", "Integrate with Cortex for automatic analysis", "Create case templates", "Configure alerts from external feeds"],
    cmdFile: "thehive",
    configPt: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "docker-compose up -d (com ficheiro oficial)", en: "docker-compose up -d (with official file)" },
        { pt: "Aceder via https://localhost:9000", en: "Access via https://localhost:9000" },
      ]},
    ],
  },
  {
    name: "Fidelis Elevate", category: "siem",
    descPt: "Plataforma XDR que combina deteção de rede, endpoint e deception para proteção unificada.",
    descEn: "XDR platform combining network detection, endpoint and deception for unified protection.",
    stepsPt: ["Implementar sensores de rede", "Instalar agentes em endpoints", "Configurar políticas de deteção", "Ativar módulo de deception", "Configurar integração com SIEM"],
    stepsEn: ["Deploy network sensors", "Install endpoint agents", "Configure detection policies", "Enable deception module", "Configure SIEM integration"],
    cmdFile: "fidelis",
    configPt: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Implementação on-premises ou cloud", en: "On-premises or cloud deployment" },
        { pt: "Configurar sensores via Fidelis CommandPost", en: "Configure sensors via Fidelis CommandPost" },
      ]},
    ],
  },
  {
    name: "OpenXDR", category: "siem",
    descPt: "Plataforma XDR open-source para correlação de eventos de múltiplas fontes de segurança.",
    descEn: "Open-source XDR platform for correlating events from multiple security sources.",
    stepsPt: ["Instalar via Docker", "Configurar fontes de dados", "Criar regras de correlação", "Configurar playbooks de resposta", "Integrar com threat intelligence"],
    stepsEn: ["Install via Docker", "Configure data sources", "Create correlation rules", "Configure response playbooks", "Integrate with threat intelligence"],
    cmdFile: "openxdr",
    configPt: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "docker-compose up -d", en: "docker-compose up -d" },
        { pt: "Aceder via http://localhost:8080", en: "Access via http://localhost:8080" },
      ]},
    ],
  },
];

const xdrPlatforms: ToolDef[] = [
  {
    name: "CrowdStrike Falcon", category: "xdr",
    descPt: "Plataforma XDR cloud-native líder de mercado. Combina EDR, threat intelligence e hunting proativo.",
    descEn: "Market-leading cloud-native XDR platform. Combines EDR, threat intelligence and proactive hunting.",
    stepsPt: ["Registar conta CrowdStrike", "Instalar sensor Falcon nos endpoints", "Configurar políticas de prevenção", "Usar Falcon Console para monitorização", "Ativar Real Time Response (RTR)"],
    stepsEn: ["Register CrowdStrike account", "Install Falcon sensor on endpoints", "Configure prevention policies", "Use Falcon Console for monitoring", "Enable Real Time Response (RTR)"],
    cmdFile: "crowdstrike",
    configPt: [
      { titlePt: "Instalação do Sensor", titleEn: "Sensor Installation", items: [
        { pt: "Linux: sudo dpkg -i falcon-sensor.deb && falconctl -s --cid=CID", en: "Linux: sudo dpkg -i falcon-sensor.deb && falconctl -s --cid=CID" },
        { pt: "systemctl start falcon-sensor", en: "systemctl start falcon-sensor" },
      ]},
    ],
  },
  {
    name: "Microsoft Defender XDR", category: "xdr",
    descPt: "Plataforma XDR integrada da Microsoft que unifica proteção de endpoint, email, identidade e cloud.",
    descEn: "Microsoft's integrated XDR platform unifying endpoint, email, identity and cloud protection.",
    stepsPt: ["Aceder ao portal security.microsoft.com", "Ativar Microsoft Defender for Endpoint", "Configurar Defender for Identity", "Ativar Defender for Office 365", "Usar Advanced Hunting com KQL"],
    stepsEn: ["Access security.microsoft.com portal", "Enable Microsoft Defender for Endpoint", "Configure Defender for Identity", "Enable Defender for Office 365", "Use Advanced Hunting with KQL"],
    cmdFile: "defender-xdr",
    configPt: [
      { titlePt: "Configuração Inicial", titleEn: "Initial Setup", items: [
        { pt: "Aceder a security.microsoft.com com conta admin", en: "Access security.microsoft.com with admin account" },
        { pt: "Connect-MgGraph -Scopes 'SecurityEvents.Read.All'", en: "Connect-MgGraph -Scopes 'SecurityEvents.Read.All'" },
      ]},
    ],
  },
  {
    name: "Palo Alto Cortex XDR", category: "xdr",
    descPt: "Plataforma XDR da Palo Alto Networks com deteção baseada em IA e resposta automatizada.",
    descEn: "Palo Alto Networks XDR platform with AI-based detection and automated response.",
    stepsPt: ["Aceder à consola Cortex XDR", "Instalar agentes Traps/Cortex", "Configurar perfis de segurança", "Usar XQL para threat hunting", "Configurar BIOC e IOC rules"],
    stepsEn: ["Access Cortex XDR console", "Install Traps/Cortex agents", "Configure security profiles", "Use XQL for threat hunting", "Configure BIOC and IOC rules"],
    cmdFile: "cortex-xdr",
    configPt: [
      { titlePt: "Instalação do Agente", titleEn: "Agent Installation", items: [
        { pt: "Descarregar agente da consola Cortex XDR", en: "Download agent from Cortex XDR console" },
        { pt: "Linux: systemctl start traps_pmd", en: "Linux: systemctl start traps_pmd" },
      ]},
    ],
  },
  {
    name: "Trend Micro Vision One", category: "xdr",
    descPt: "Plataforma XDR da Trend Micro que oferece visibilidade unificada e proteção multicamada.",
    descEn: "Trend Micro XDR platform offering unified visibility and multi-layer protection.",
    stepsPt: ["Aceder ao portal Vision One", "Implementar agentes Apex One", "Configurar deteções XDR", "Ativar playbooks SOAR", "Integrar fontes de dados de terceiros"],
    stepsEn: ["Access Vision One portal", "Deploy Apex One agents", "Configure XDR detections", "Enable SOAR playbooks", "Integrate third-party data sources"],
    cmdFile: "trendmicro",
    configPt: [
      { titlePt: "Configuração Inicial", titleEn: "Initial Setup", items: [
        { pt: "Registar conta Trend Micro e aceder a Vision One", en: "Register Trend Micro account and access Vision One" },
        { pt: "Implementar Product Connector para ligar produtos", en: "Deploy Product Connector to link products" },
      ]},
    ],
  },
  {
    name: "SentinelOne Singularity", category: "xdr",
    descPt: "Plataforma XDR autónoma alimentada por IA com proteção de endpoint, cloud e identidade.",
    descEn: "Autonomous AI-powered XDR platform with endpoint, cloud and identity protection.",
    stepsPt: ["Aceder à consola Singularity", "Instalar agentes SentinelOne", "Configurar políticas por grupo", "Usar Deep Visibility e S1QL", "Ativar Ranger para descoberta de rede"],
    stepsEn: ["Access Singularity console", "Install SentinelOne agents", "Configure policies by group", "Use Deep Visibility and S1QL", "Enable Ranger for network discovery"],
    cmdFile: "sentinelone",
    configPt: [
      { titlePt: "Instalação do Agente", titleEn: "Agent Installation", items: [
        { pt: "Descarregar agente da consola e instalar no endpoint", en: "Download agent from console and install on endpoint" },
        { pt: "Linux: sentinelctl status para verificar", en: "Linux: sentinelctl status to verify" },
      ]},
    ],
  },
];

const siemFlashcards: Flashcard[] = [
  { frontPt: "O que é um SIEM?", frontEn: "What is a SIEM?", backPt: "Sistema que recolhe, normaliza e correlaciona logs de múltiplas fontes para detetar ameaças em tempo real.", backEn: "System that collects, normalizes and correlates logs from multiple sources to detect threats in real-time." },
  { frontPt: "O que é SPL?", frontEn: "What is SPL?", backPt: "Search Processing Language — linguagem do Splunk para pesquisas e análise de dados.", backEn: "Search Processing Language — Splunk's language for data search and analysis." },
  { frontPt: "O que é correlação de eventos?", frontEn: "What is event correlation?", backPt: "Análise de múltiplos eventos de diferentes fontes para identificar padrões de incidentes de segurança.", backEn: "Analysis of multiple events from different sources to identify security incident patterns." },
  { frontPt: "O que são Beats (ELK)?", frontEn: "What are Beats (ELK)?", backPt: "Agentes leves de recolha: Filebeat (logs), Metricbeat (métricas), Packetbeat (rede), Winlogbeat (Windows).", backEn: "Lightweight collection agents: Filebeat (logs), Metricbeat (metrics), Packetbeat (network), Winlogbeat (Windows)." },
  { frontPt: "O que é um EDR?", frontEn: "What is an EDR?", backPt: "Endpoint Detection and Response — solução que monitoriza endpoints para detetar e responder a ameaças.", backEn: "Endpoint Detection and Response — solution monitoring endpoints to detect and respond to threats." },
  { frontPt: "O que é XDR?", frontEn: "What is XDR?", backPt: "Extended Detection and Response — evolução do EDR que integra dados de múltiplas fontes (rede, email, cloud, endpoint).", backEn: "Extended Detection and Response — evolution of EDR integrating data from multiple sources (network, email, cloud, endpoint)." },
  { frontPt: "O que é SOAR?", frontEn: "What is SOAR?", backPt: "Security Orchestration, Automation and Response — plataforma que automatiza a resposta a incidentes.", backEn: "Security Orchestration, Automation and Response — platform that automates incident response." },
  { frontPt: "O que é o n8n?", frontEn: "What is n8n?", backPt: "Plataforma open-source de automação de workflows, usada em segurança para orquestrar respostas automatizadas.", backEn: "Open-source workflow automation platform, used in security for orchestrating automated responses." },
  { frontPt: "O que é o TheHive?", frontEn: "What is TheHive?", backPt: "Plataforma open-source de resposta a incidentes com gestão de casos, integração com MISP e Cortex.", backEn: "Open-source incident response platform with case management, MISP and Cortex integration." },
  { frontPt: "O que é o OSSEC?", frontEn: "What is OSSEC?", backPt: "Sistema HIDS open-source para monitorização de logs, integridade de ficheiros e deteção de rootkits.", backEn: "Open-source HIDS for log monitoring, file integrity and rootkit detection." },
  { frontPt: "O que é KQL?", frontEn: "What is KQL?", backPt: "Kibana Query Language — linguagem de pesquisa usada no Elastic/Kibana e Microsoft Defender.", backEn: "Kibana Query Language — search language used in Elastic/Kibana and Microsoft Defender." },
  { frontPt: "O que é XQL?", frontEn: "What is XQL?", backPt: "Linguagem de query do Cortex XDR da Palo Alto Networks para threat hunting.", backEn: "Palo Alto Networks Cortex XDR query language for threat hunting." },
  { frontPt: "O que é S1QL?", frontEn: "What is S1QL?", backPt: "Linguagem de query do SentinelOne Deep Visibility para pesquisa de eventos de segurança.", backEn: "SentinelOne Deep Visibility query language for security event search." },
  { frontPt: "O que é AQL?", frontEn: "What is AQL?", backPt: "Ariel Query Language — linguagem de pesquisa do IBM QRadar.", backEn: "Ariel Query Language — IBM QRadar's search language." },
  { frontPt: "O que é RTR no CrowdStrike?", frontEn: "What is RTR in CrowdStrike?", backPt: "Real Time Response — funcionalidade que permite acesso remoto ao endpoint para resposta a incidentes.", backEn: "Real Time Response — feature allowing remote endpoint access for incident response." },
];

function ToolCard({ tool, commandsData, t }: { tool: ToolDef; commandsData: Record<string, Command[]>; t: (pt: string, en: string) => string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-mono font-semibold text-cyber-blue text-lg">{tool.name}</h3>
        {commandsData[tool.cmdFile] && (
          <ConfigPdfButton data={{ toolName: tool.name, configSections: tool.configPt, commands: commandsData[tool.cmdFile] }} />
        )}
      </div>
      <p className="text-sm text-muted-foreground mb-4">{t(tool.descPt, tool.descEn)}</p>
      <h4 className="font-mono text-xs text-primary font-semibold mb-2 uppercase tracking-wider">
        {t("Como começar", "Getting started")}
      </h4>
      <ol className="space-y-1.5">
        {(t(tool.stepsPt.join("||"), tool.stepsEn.join("||"))).split("||").map((step, i) => (
          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
            <span className="text-primary font-mono text-xs mt-0.5">{i + 1}.</span>{step}
          </li>
        ))}
      </ol>
      <h4 className="font-mono text-xs text-cyber-blue font-semibold mb-2 mt-4 uppercase tracking-wider">
        {t("Configuração Detalhada", "Detailed Configuration")}
      </h4>
      {tool.configPt.map((section, si) => (
        <div key={si} className="mb-3">
          <h5 className="text-sm font-semibold text-foreground mb-1">{t(section.titlePt, section.titleEn)}</h5>
          <ul className="space-y-1">
            {section.items.map((item, ii) => (
              <li key={ii} className="text-xs text-muted-foreground bg-muted rounded px-3 py-1.5 font-mono">{t(item.pt, item.en)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function SIEMPage() {
  const { t } = useLang();
  const [commandsData, setCommandsData] = useState<Record<string, Command[]>>({});

  const allTools = [...siemTools, ...xdrPlatforms];

  useEffect(() => {
    allTools.forEach((tool) => {
      fetch(`/commands/${tool.cmdFile}.json`)
        .then((r) => r.json())
        .then((data) => setCommandsData((prev) => ({ ...prev, [tool.cmdFile]: data })))
        .catch(() => {});
    });
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          {t("EDR, XDR, SIEM, SOAR", "EDR, XDR, SIEM, SOAR")}
        </h1>
        <p className="text-muted-foreground">
          {t("Ferramentas essenciais de deteção, resposta e orquestração de segurança.", "Essential detection, response and security orchestration tools.")}
        </p>
      </div>

      <Tabs defaultValue="siem" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="siem">{t("SIEM & EDR", "SIEM & EDR")}</TabsTrigger>
          <TabsTrigger value="soar">{t("SOAR", "SOAR")}</TabsTrigger>
          <TabsTrigger value="xdr">{t("Plataformas XDR", "XDR Platforms")}</TabsTrigger>
          <TabsTrigger value="commands">{t("Comandos", "Commands")}</TabsTrigger>
          <TabsTrigger value="quizzes">{t("Quizzes", "Quizzes")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        <TabsContent value="siem" className="space-y-6 mt-6">
          {siemTools.filter(t2 => t2.category !== "soar").map((tool) => (
            <ToolCard key={tool.name} tool={tool} commandsData={commandsData} t={t} />
          ))}
        </TabsContent>

        <TabsContent value="soar" className="space-y-6 mt-6">
          {siemTools.filter(t2 => t2.category === "soar").map((tool) => (
            <ToolCard key={tool.name} tool={tool} commandsData={commandsData} t={t} />
          ))}
        </TabsContent>

        <TabsContent value="xdr" className="space-y-6 mt-6">
          <p className="text-sm text-muted-foreground mb-4">
            {t("Plataformas de Extended Detection and Response (XDR) que integram dados de múltiplas fontes.", "Extended Detection and Response (XDR) platforms integrating data from multiple sources.")}
          </p>
          {xdrPlatforms.map((tool) => (
            <ToolCard key={tool.name} tool={tool} commandsData={commandsData} t={t} />
          ))}
        </TabsContent>

        <TabsContent value="commands" className="space-y-6 mt-6">
          {allTools.map((tool) => (
            commandsData[tool.cmdFile] && (
              <CommandList
                key={tool.cmdFile}
                commands={commandsData[tool.cmdFile]}
                titlePt={`${tool.name} — 50 Comandos Mais Usados`}
                titleEn={`${tool.name} — 50 Most Used Commands`}
                showCount={50}
                pdfTitlePt={`${tool.name} — Todos os Comandos`}
                pdfTitleEn={`${tool.name} — All Commands`}
              />
            )
          ))}
        </TabsContent>

        <TabsContent value="quizzes" className="space-y-6 mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { file: "splunk", label: "Splunk" },
              { file: "wazuh", label: "Wazuh" },
              { file: "qradar", label: "QRadar" },
              { file: "elastic", label: "Elastic SIEM" },
              { file: "n8n", label: "n8n" },
              { file: "thehive", label: "TheHive" },
              { file: "fidelis", label: "Fidelis Elevate" },
              { file: "ossec", label: "OSSEC" },
              { file: "crowdstrike", label: "CrowdStrike" },
              { file: "defender-xdr", label: "Defender XDR" },
              { file: "cortex-xdr", label: "Cortex XDR" },
              { file: "trendmicro", label: "Trend Micro" },
              { file: "sentinelone", label: "SentinelOne" },
            ].map((t2) => (
              <div key={t2.file} className="p-4 rounded-lg border border-border bg-card">
                <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t2.label}</h3>
                <QuizCard jsonPath={`/quiz-data/${t2.file}.json`} titlePt={`Quiz ${t2.label}`} titleEn={`${t2.label} Quiz`} sessionSize={20} />
              </div>
            ))}
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t("Quiz Completo SIEM", "Full SIEM Quiz")}</h3>
            <QuizCard jsonPath="/quiz-data/siem.json" titlePt="Quiz SIEM Completo" titleEn="Full SIEM Quiz" sessionSize={20} />
          </div>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck cards={siemFlashcards} titlePt="Flashcards — EDR/XDR/SIEM/SOAR" titleEn="Flashcards — EDR/XDR/SIEM/SOAR" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
