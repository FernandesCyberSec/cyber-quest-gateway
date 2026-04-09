import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { CommandList, Command } from "@/components/CommandList";
import { ConfigPdfButton, ConfigPdfData } from "@/components/ConfigPdfButton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const siemTools = [
  {
    name: "Splunk",
    descPt: "Plataforma líder de mercado para análise de dados de segurança. Oferece pesquisa, monitorização e análise em tempo real.",
    descEn: "Market-leading platform for security data analysis. Offers real-time search, monitoring and analysis.",
    stepsPt: ["Instalar via Docker ou pacote oficial", "Configurar inputs (syslog, ficheiros, APIs)", "Criar índices para diferentes fontes", "Usar SPL (Search Processing Language) para queries", "Configurar alertas e dashboards"],
    stepsEn: ["Install via Docker or official package", "Configure inputs (syslog, files, APIs)", "Create indexes for different sources", "Use SPL (Search Processing Language) for queries", "Configure alerts and dashboards"],
    cmdFile: "splunk",
    configPt: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Docker: docker pull splunk/splunk:latest && docker run -d -p 8000:8000 -e SPLUNK_START_ARGS=--accept-license -e SPLUNK_PASSWORD=changeme splunk/splunk:latest", en: "Docker: docker pull splunk/splunk:latest && docker run -d -p 8000:8000 -e SPLUNK_START_ARGS=--accept-license -e SPLUNK_PASSWORD=changeme splunk/splunk:latest" },
        { pt: "Linux: wget -O splunk.deb 'https://splunk.com/...' && sudo dpkg -i splunk.deb", en: "Linux: wget -O splunk.deb 'https://splunk.com/...' && sudo dpkg -i splunk.deb" },
        { pt: "Iniciar: sudo /opt/splunk/bin/splunk start --accept-license", en: "Start: sudo /opt/splunk/bin/splunk start --accept-license" },
        { pt: "Aceder via browser: http://localhost:8000", en: "Access via browser: http://localhost:8000" },
      ]},
      { titlePt: "Configuração de Inputs", titleEn: "Input Configuration", items: [
        { pt: "Settings > Data Inputs > configurar syslog (UDP/TCP 514)", en: "Settings > Data Inputs > configure syslog (UDP/TCP 514)" },
        { pt: "Monitorizar ficheiros: inputs.conf > [monitor:///var/log/syslog]", en: "Monitor files: inputs.conf > [monitor:///var/log/syslog]" },
        { pt: "Configurar HEC (HTTP Event Collector) para APIs", en: "Configure HEC (HTTP Event Collector) for APIs" },
        { pt: "Criar índices separados por tipo de dados em Settings > Indexes", en: "Create separate indexes by data type in Settings > Indexes" },
      ]},
      { titlePt: "Configuração de Alertas", titleEn: "Alert Configuration", items: [
        { pt: "Search > Save As > Alert > definir condição e ação", en: "Search > Save As > Alert > define condition and action" },
        { pt: "Configurar notificações por email em Settings > Email", en: "Configure email notifications in Settings > Email" },
        { pt: "Criar dashboards em Dashboards > Create New Dashboard", en: "Create dashboards in Dashboards > Create New Dashboard" },
      ]},
    ],
  },
  {
    name: "Wazuh",
    descPt: "Plataforma open-source de deteção de ameaças, monitorização de integridade e resposta a incidentes. Gratuito e muito usado.",
    descEn: "Open-source platform for threat detection, integrity monitoring and incident response. Free and widely used.",
    stepsPt: ["Instalar Wazuh Server (pode ser via Docker)", "Instalar agentes nos endpoints", "Configurar regras de deteção", "Integrar com Elastic Stack para visualização", "Configurar Active Response para ações automáticas"],
    stepsEn: ["Install Wazuh Server (can use Docker)", "Install agents on endpoints", "Configure detection rules", "Integrate with Elastic Stack for visualization", "Configure Active Response for automated actions"],
    cmdFile: "wazuh",
    configPt: [
      { titlePt: "Instalação do Servidor", titleEn: "Server Installation", items: [
        { pt: "curl -sO https://packages.wazuh.com/4.x/wazuh-install.sh && sudo bash wazuh-install.sh -a", en: "curl -sO https://packages.wazuh.com/4.x/wazuh-install.sh && sudo bash wazuh-install.sh -a" },
        { pt: "Docker: docker-compose up -d (com ficheiro oficial docker-compose.yml)", en: "Docker: docker-compose up -d (with official docker-compose.yml)" },
        { pt: "Dashboard disponível em https://localhost:443", en: "Dashboard available at https://localhost:443" },
      ]},
      { titlePt: "Instalação de Agentes", titleEn: "Agent Installation", items: [
        { pt: "Linux: curl -s https://packages.wazuh.com/key/GPG-KEY-WAZUH | gpg --no-default-keyring --import", en: "Linux: curl -s https://packages.wazuh.com/key/GPG-KEY-WAZUH | gpg --no-default-keyring --import" },
        { pt: "Registar agente: /var/ossec/bin/agent-auth -m <WAZUH_SERVER_IP>", en: "Register agent: /var/ossec/bin/agent-auth -m <WAZUH_SERVER_IP>" },
        { pt: "Iniciar agente: systemctl start wazuh-agent", en: "Start agent: systemctl start wazuh-agent" },
      ]},
      { titlePt: "Configuração de Regras", titleEn: "Rule Configuration", items: [
        { pt: "Regras personalizadas em /var/ossec/etc/rules/local_rules.xml", en: "Custom rules in /var/ossec/etc/rules/local_rules.xml" },
        { pt: "Monitorização de integridade: syscheck em ossec.conf", en: "Integrity monitoring: syscheck in ossec.conf" },
        { pt: "Active Response: configurar em ossec.conf para bloqueio automático", en: "Active Response: configure in ossec.conf for automatic blocking" },
      ]},
    ],
  },
  {
    name: "IBM QRadar",
    descPt: "SIEM empresarial da IBM com correlação avançada de eventos e análise de comportamento.",
    descEn: "IBM enterprise SIEM with advanced event correlation and behavior analysis.",
    stepsPt: ["Disponível como Community Edition gratuita", "Configurar log sources", "Criar regras de correlação", "Analisar offenses (incidentes correlacionados)", "Usar AQL (Ariel Query Language) para pesquisas"],
    stepsEn: ["Available as free Community Edition", "Configure log sources", "Create correlation rules", "Analyze offenses (correlated incidents)", "Use AQL (Ariel Query Language) for searches"],
    cmdFile: "qradar",
    configPt: [
      { titlePt: "Instalação Community Edition", titleEn: "Community Edition Installation", items: [
        { pt: "Descarregar QRadar CE em ibm.com/community/qradar", en: "Download QRadar CE from ibm.com/community/qradar" },
        { pt: "Requisitos: 8GB RAM mínimo, 250GB disco, CentOS/RHEL", en: "Requirements: 8GB RAM minimum, 250GB disk, CentOS/RHEL" },
        { pt: "Instalar: ./setup.sh e seguir o assistente", en: "Install: ./setup.sh and follow the wizard" },
        { pt: "Aceder via browser: https://<IP_SERVIDOR>", en: "Access via browser: https://<SERVER_IP>" },
      ]},
      { titlePt: "Configuração de Log Sources", titleEn: "Log Source Configuration", items: [
        { pt: "Admin > Log Sources > Add > selecionar tipo de log source", en: "Admin > Log Sources > Add > select log source type" },
        { pt: "Configurar syslog: porta 514 UDP/TCP", en: "Configure syslog: port 514 UDP/TCP" },
        { pt: "Autodiscovery: ativar para deteção automática de fontes", en: "Autodiscovery: enable for automatic source detection" },
      ]},
      { titlePt: "Regras de Correlação", titleEn: "Correlation Rules", items: [
        { pt: "Offenses > Rules > Actions > New Rule", en: "Offenses > Rules > Actions > New Rule" },
        { pt: "Definir testes (event property, flow property, etc.)", en: "Define tests (event property, flow property, etc.)" },
        { pt: "Configurar ações de resposta e notificações", en: "Configure response actions and notifications" },
      ]},
    ],
  },
  {
    name: "Elastic SIEM (ELK)",
    descPt: "Stack open-source (Elasticsearch, Logstash, Kibana) muito usado para SIEM. Flexível e extensível.",
    descEn: "Open-source stack (Elasticsearch, Logstash, Kibana) widely used for SIEM. Flexible and extensible.",
    stepsPt: ["Instalar Elasticsearch, Logstash e Kibana", "Configurar Beats para recolha de logs", "Criar index patterns no Kibana", "Usar KQL para pesquisas", "Ativar Security app para funcionalidades SIEM"],
    stepsEn: ["Install Elasticsearch, Logstash and Kibana", "Configure Beats for log collection", "Create index patterns in Kibana", "Use KQL for searches", "Enable Security app for SIEM features"],
    cmdFile: "elastic",
    configPt: [
      { titlePt: "Instalação do Stack", titleEn: "Stack Installation", items: [
        { pt: "Docker Compose: git clone https://github.com/elastic/elasticsearch && docker-compose up", en: "Docker Compose: git clone https://github.com/elastic/elasticsearch && docker-compose up" },
        { pt: "Elasticsearch: wget https://artifacts.elastic.co/.../elasticsearch-8.x.deb && sudo dpkg -i", en: "Elasticsearch: wget https://artifacts.elastic.co/.../elasticsearch-8.x.deb && sudo dpkg -i" },
        { pt: "Kibana: sudo apt install kibana && sudo systemctl enable kibana", en: "Kibana: sudo apt install kibana && sudo systemctl enable kibana" },
        { pt: "Logstash: sudo apt install logstash", en: "Logstash: sudo apt install logstash" },
      ]},
      { titlePt: "Configuração de Beats", titleEn: "Beats Configuration", items: [
        { pt: "Filebeat: sudo apt install filebeat && sudo filebeat modules enable system", en: "Filebeat: sudo apt install filebeat && sudo filebeat modules enable system" },
        { pt: "Metricbeat: recolhe métricas de sistema e serviços", en: "Metricbeat: collects system and service metrics" },
        { pt: "Packetbeat: captura tráfego de rede", en: "Packetbeat: captures network traffic" },
        { pt: "Winlogbeat: recolhe logs do Windows Event Log", en: "Winlogbeat: collects Windows Event Log data" },
      ]},
      { titlePt: "Ativar SIEM", titleEn: "Enable SIEM", items: [
        { pt: "Kibana > Security > ativar deteção de ameaças", en: "Kibana > Security > enable threat detection" },
        { pt: "Criar index patterns em Stack Management > Index Patterns", en: "Create index patterns in Stack Management > Index Patterns" },
        { pt: "Configurar regras de deteção em Security > Rules", en: "Configure detection rules in Security > Rules" },
      ]},
    ],
  },
];

const siemFlashcards: Flashcard[] = [
  { frontPt: "O que é um SIEM?", frontEn: "What is a SIEM?", backPt: "Sistema que recolhe, normaliza e correlaciona logs de múltiplas fontes para detetar ameaças de segurança em tempo real.", backEn: "System that collects, normalizes and correlates logs from multiple sources to detect security threats in real-time." },
  { frontPt: "O que é SPL?", frontEn: "What is SPL?", backPt: "Search Processing Language — linguagem do Splunk. Exemplo: index=main sourcetype=syslog | stats count by host", backEn: "Search Processing Language — Splunk's language. Example: index=main sourcetype=syslog | stats count by host" },
  { frontPt: "O que é correlação de eventos?", frontEn: "What is event correlation?", backPt: "Processo de analisar múltiplos eventos de diferentes fontes para identificar padrões que indiquem um incidente de segurança.", backEn: "Process of analyzing multiple events from different sources to identify patterns indicating a security incident." },
  { frontPt: "O que são Beats (ELK)?", frontEn: "What are Beats (ELK)?", backPt: "Agentes leves de recolha de dados: Filebeat (logs), Metricbeat (métricas), Packetbeat (rede), Winlogbeat (Windows).", backEn: "Lightweight data collection agents: Filebeat (logs), Metricbeat (metrics), Packetbeat (network), Winlogbeat (Windows)." },
];

export default function SIEMPage() {
  const { t } = useLang();
  const [commandsData, setCommandsData] = useState<Record<string, Command[]>>({});

  useEffect(() => {
    siemTools.forEach((tool) => {
      fetch(`/commands/${tool.cmdFile}.json`)
        .then((r) => r.json())
        .then((data) => setCommandsData((prev) => ({ ...prev, [tool.cmdFile]: data })));
    });
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          {t("Ferramentas SIEM", "SIEM Tools")}
        </h1>
        <p className="text-muted-foreground">
          {t("Aprende a trabalhar com as ferramentas SIEM mais utilizadas no mercado.", "Learn to work with the most used SIEM tools in the market.")}
        </p>
      </div>

      <Tabs defaultValue="tools" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="tools">{t("Ferramentas", "Tools")}</TabsTrigger>
          <TabsTrigger value="commands">{t("Comandos", "Commands")}</TabsTrigger>
          <TabsTrigger value="quizzes">{t("Quizzes", "Quizzes")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        <TabsContent value="tools" className="space-y-6 mt-6">
          {siemTools.map((tool) => (
            <div key={tool.name} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-mono font-semibold text-cyber-blue text-lg">{tool.name}</h3>
                {commandsData[tool.cmdFile] && (
                  <ConfigPdfButton data={{
                    toolName: tool.name,
                    configSections: tool.configPt,
                    commands: commandsData[tool.cmdFile],
                  }} />
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4">{t(tool.descPt, tool.descEn)}</p>
              <h4 className="font-mono text-xs text-primary font-semibold mb-2 uppercase tracking-wider">
                {t("Como começar", "Getting started")}
              </h4>
              <ol className="space-y-1.5">
                {(t(tool.stepsPt.join("||"), tool.stepsEn.join("||"))).split("||").map((step, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary font-mono text-xs mt-0.5">{i + 1}.</span>
                    {step}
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
          ))}
        </TabsContent>

        <TabsContent value="commands" className="space-y-6 mt-6">
          {siemTools.map((tool) => (
            commandsData[tool.cmdFile] && (
              <CommandList
                key={tool.cmdFile}
                commands={commandsData[tool.cmdFile]}
                titlePt={`${tool.name} — 50 Comandos Mais Usados`}
                titleEn={`${tool.name} — 50 Most Used Commands`}
                showCount={50}
                pdfTitlePt={`${tool.name} — 100 Comandos Mais Usados`}
                pdfTitleEn={`${tool.name} — 100 Most Used Commands`}
              />
            )
          ))}
        </TabsContent>

        <TabsContent value="quizzes" className="space-y-6 mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { file: "splunk", label: "Splunk" },
              { file: "wazuh", label: "Wazuh" },
              { file: "qradar", label: "QRadar" },
              { file: "elastic", label: "Elastic SIEM" },
            ].map((t2) => (
              <div key={t2.file} className="p-4 rounded-lg border border-border bg-card">
                <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t2.label} — 50 {t("Perguntas", "Questions")}</h3>
                <QuizCard jsonPath={`/quiz-data/${t2.file}.json`} titlePt={`Quiz ${t2.label}`} titleEn={`${t2.label} Quiz`} sessionSize={20} />
              </div>
            ))}
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t("Quiz Completo — 1000 Perguntas", "Full Quiz — 1000 Questions")}</h3>
            <QuizCard jsonPath="/quiz-data/siem.json" titlePt="Quiz SIEM Completo" titleEn="Full SIEM Quiz" sessionSize={20} />
          </div>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck cards={siemFlashcards} titlePt="Flashcards — SIEM" titleEn="Flashcards — SIEM" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
