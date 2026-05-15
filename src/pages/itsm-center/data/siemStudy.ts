// Per-SIEM study decks (flashcards + quiz). Kept compact and self-contained so
// every SIEM center can show a focused "Estudo" tab without reusing generic data.
import type { Flashcard } from "@/components/FlashcardDeck";
import type { QuizQuestion } from "@/components/QuizCard";

type Deck = { flashcards: Flashcard[]; quiz: QuizQuestion[] };

const splunk: Deck = {
  flashcards: [
    { frontPt: "O que é o SPL?", frontEn: "What is SPL?", backPt: "Search Processing Language do Splunk para pesquisa, transformação e correlação de eventos.", backEn: "Splunk's Search Processing Language for searching, transforming and correlating events." },
    { frontPt: "Qual a diferença entre index e sourcetype?", frontEn: "Index vs sourcetype?", backPt: "Index é o repositório físico; sourcetype identifica o formato/origem dos dados para parsing.", backEn: "Index is the physical store; sourcetype identifies the data format/origin for parsing." },
    { frontPt: "O que é um Universal Forwarder?", frontEn: "What is a Universal Forwarder?", backPt: "Agente leve que envia dados para o indexer sem fazer parsing local.", backEn: "Lightweight agent that ships data to the indexer without local parsing." },
    { frontPt: "Para que serve o HEC?", frontEn: "Purpose of HEC?", backPt: "HTTP Event Collector — recebe eventos via HTTPS com tokens, ideal para apps e webhooks.", backEn: "HTTP Event Collector — receives events over HTTPS with tokens, ideal for apps and webhooks." },
    { frontPt: "O que é um Saved Search?", frontEn: "What is a Saved Search?", backPt: "Pesquisa SPL guardada que pode ser agendada para alertas ou relatórios.", backEn: "Stored SPL search that can be scheduled for alerts or reports." },
    { frontPt: "Quando usar summary indexing?", frontEn: "When use summary indexing?", backPt: "Para acelerar dashboards/relatórios com agregações pré-calculadas em índices secundários.", backEn: "To speed up dashboards/reports via pre-aggregated data in secondary indexes." },
    { frontPt: "O que é o ES (Enterprise Security)?", frontEn: "What is ES?", backPt: "Aplicação SIEM do Splunk com correlation searches, notable events e workflows de incident response.", backEn: "Splunk's SIEM app with correlation searches, notable events and IR workflows." },
  ],
  quiz: [
    { questionPt: "Qual comando SPL filtra resultados?", questionEn: "Which SPL command filters results?", options: [{ pt: "search", en: "search" }, { pt: "sort", en: "sort" }, { pt: "outputlookup", en: "outputlookup" }, { pt: "rex", en: "rex" }], correctIndex: 0, explanationPt: "search restringe eventos por critérios; sort ordena, rex extrai campos.", explanationEn: "search restricts events by criteria; sort orders, rex extracts fields." },
    { questionPt: "Qual a porta HTTPS por omissão do HEC?", questionEn: "Default HTTPS port for HEC?", options: [{ pt: "8088", en: "8088" }, { pt: "8000", en: "8000" }, { pt: "9997", en: "9997" }, { pt: "514", en: "514" }], correctIndex: 0, explanationPt: "HEC ouve em 8088/HTTPS; 8000 é Splunk Web; 9997 é forwarders.", explanationEn: "HEC listens on 8088/HTTPS; 8000 is Splunk Web; 9997 is forwarders." },
    { questionPt: "O que produz um Notable Event no ES?", questionEn: "What creates a Notable Event in ES?", options: [{ pt: "Correlation search", en: "Correlation search" }, { pt: "Macro", en: "Macro" }, { pt: "Lookup", en: "Lookup" }, { pt: "Field alias", en: "Field alias" }], correctIndex: 0, explanationPt: "Correlation searches geram notable events em Incident Review.", explanationEn: "Correlation searches generate notable events in Incident Review." },
    { questionPt: "Ferramenta SPL para criar campos de regex?", questionEn: "SPL command for regex field extraction?", options: [{ pt: "rex", en: "rex" }, { pt: "stats", en: "stats" }, { pt: "eval", en: "eval" }, { pt: "where", en: "where" }], correctIndex: 0, explanationPt: "rex aplica expressões regulares para extrair campos no momento da pesquisa.", explanationEn: "rex applies regex to extract fields at search time." },
    { questionPt: "Qual destes NÃO é um papel típico em Splunk distribuído?", questionEn: "Which is NOT a typical Splunk distributed role?", options: [{ pt: "Search Head", en: "Search Head" }, { pt: "Indexer", en: "Indexer" }, { pt: "Heavy Forwarder", en: "Heavy Forwarder" }, { pt: "Bastion Index", en: "Bastion Index" }], correctIndex: 3, explanationPt: "“Bastion Index” não existe; os papéis são SH, Indexer e Forwarders.", explanationEn: "“Bastion Index” doesn't exist; roles are SH, Indexer and Forwarders." },
  ],
};

const wazuh: Deck = {
  flashcards: [
    { frontPt: "O que é o Wazuh?", frontEn: "What is Wazuh?", backPt: "Plataforma open-source de XDR/SIEM com agentes para HIDS, FIM, vulnerability detection e SCA.", backEn: "Open-source XDR/SIEM platform with agents for HIDS, FIM, vulnerability detection and SCA." },
    { frontPt: "O que faz o Wazuh Agent?", frontEn: "What does the Wazuh Agent do?", backPt: "Recolhe logs, eventos do SO, FIM e syscheck, e envia para o Wazuh Manager via TLS.", backEn: "Collects OS logs, FIM and syscheck events, sending them to the Wazuh Manager over TLS." },
    { frontPt: "O que é um decoder?", frontEn: "What is a decoder?", backPt: "Componente que normaliza eventos brutos em campos antes da avaliação por regras.", backEn: "Component that normalizes raw events into fields before rule evaluation." },
    { frontPt: "Para que serve a CDB list?", frontEn: "What is a CDB list for?", backPt: "Lista chave→valor (allowlist/blocklist) consultada por regras para enriquecimento ou filtro.", backEn: "Key→value list (allowlist/blocklist) consulted by rules for enrichment or filtering." },
    { frontPt: "Que componente apresenta dashboards?", frontEn: "Which component shows dashboards?", backPt: "Wazuh Dashboard (baseado em OpenSearch Dashboards).", backEn: "Wazuh Dashboard (based on OpenSearch Dashboards)." },
    { frontPt: "Como funciona o Active Response?", frontEn: "How does Active Response work?", backPt: "Executa scripts no agente quando uma regra dispara (ex.: bloquear IP via firewall-drop).", backEn: "Runs scripts on the agent when a rule triggers (e.g. block IP via firewall-drop)." },
  ],
  quiz: [
    { questionPt: "Qual porta TLS por omissão entre agente e manager?", questionEn: "Default TLS port between agent and manager?", options: [{ pt: "1514", en: "1514" }, { pt: "514", en: "514" }, { pt: "55000", en: "55000" }, { pt: "9200", en: "9200" }], correctIndex: 0, explanationPt: "Wazuh usa 1514/TCP (TLS); 55000 é a API REST; 9200 é OpenSearch.", explanationEn: "Wazuh uses 1514/TCP (TLS); 55000 is the REST API; 9200 is OpenSearch." },
    { questionPt: "FIM em Wazuh significa…", questionEn: "FIM in Wazuh means…", options: [{ pt: "File Integrity Monitoring", en: "File Integrity Monitoring" }, { pt: "Fast Indexing Module", en: "Fast Indexing Module" }, { pt: "Firewall Inspection Mode", en: "Firewall Inspection Mode" }, { pt: "Forensic Image Manager", en: "Forensic Image Manager" }], correctIndex: 0, explanationPt: "FIM monitoriza alterações em ficheiros/diretorias críticas.", explanationEn: "FIM monitors changes on critical files/directories." },
    { questionPt: "Qual módulo deteta vulnerabilidades?", questionEn: "Which module detects vulnerabilities?", options: [{ pt: "vulnerability-detector", en: "vulnerability-detector" }, { pt: "syscheck", en: "syscheck" }, { pt: "rootcheck", en: "rootcheck" }, { pt: "logcollector", en: "logcollector" }], correctIndex: 0, explanationPt: "vulnerability-detector cruza inventário com feeds CVE.", explanationEn: "vulnerability-detector cross-references inventory with CVE feeds." },
    { questionPt: "Onde se definem regras customizadas?", questionEn: "Where are custom rules defined?", options: [{ pt: "/var/ossec/etc/rules/local_rules.xml", en: "/var/ossec/etc/rules/local_rules.xml" }, { pt: "/etc/wazuh.conf", en: "/etc/wazuh.conf" }, { pt: "/var/log/messages", en: "/var/log/messages" }, { pt: "/opt/wazuh/data", en: "/opt/wazuh/data" }], correctIndex: 0, explanationPt: "local_rules.xml é o ficheiro padrão para regras adicionais.", explanationEn: "local_rules.xml is the default file for additional rules." },
    { questionPt: "Active Response típica…", questionEn: "A typical Active Response is…", options: [{ pt: "firewall-drop para bloquear IP", en: "firewall-drop to block IP" }, { pt: "criar dashboard novo", en: "create a new dashboard" }, { pt: "rotacionar logs", en: "rotate logs" }, { pt: "instalar pacote", en: "install a package" }], correctIndex: 0, explanationPt: "firewall-drop bloqueia o IP atacante via iptables/pf.", explanationEn: "firewall-drop blocks the attacker IP via iptables/pf." },
  ],
};

const qradar: Deck = {
  flashcards: [
    { frontPt: "O que é uma DSM?", frontEn: "What is a DSM?", backPt: "Device Support Module — define como o QRadar parseia eventos de uma fonte específica.", backEn: "Device Support Module — defines how QRadar parses events from a given source." },
    { frontPt: "O que é uma Offense?", frontEn: "What is an Offense?", backPt: "Caso correlacionado de alta prioridade gerado por regras CRE no QRadar.", backEn: "High-priority correlated case produced by CRE rules in QRadar." },
    { frontPt: "Para que servem Reference Sets?", frontEn: "What are Reference Sets for?", backPt: "Listas dinâmicas (IPs, hashes, contas) usadas em regras e dashboards.", backEn: "Dynamic lists (IPs, hashes, accounts) used by rules and dashboards." },
    { frontPt: "Que componente recolhe fluxos NetFlow?", frontEn: "Which component collects NetFlow?", backPt: "QFlow Collector.", backEn: "QFlow Collector." },
    { frontPt: "Linguagem de pesquisa do QRadar?", frontEn: "QRadar's search language?", backPt: "AQL — Ariel Query Language.", backEn: "AQL — Ariel Query Language." },
  ],
  quiz: [
    { questionPt: "Que componente correlaciona regras?", questionEn: "Which component correlates rules?", options: [{ pt: "CRE (Custom Rule Engine)", en: "CRE (Custom Rule Engine)" }, { pt: "QFlow", en: "QFlow" }, { pt: "Console", en: "Console" }, { pt: "Ariel", en: "Ariel" }], correctIndex: 0, explanationPt: "CRE avalia eventos/fluxos contra regras e cria offenses.", explanationEn: "CRE evaluates events/flows against rules and creates offenses." },
    { questionPt: "Porta padrão para syslog UDP?", questionEn: "Default UDP syslog port?", options: [{ pt: "514", en: "514" }, { pt: "1514", en: "1514" }, { pt: "6514", en: "6514" }, { pt: "443", en: "443" }], correctIndex: 0, explanationPt: "514/UDP é o padrão; 6514/TCP é syslog sobre TLS.", explanationEn: "514/UDP is the default; 6514/TCP is syslog over TLS." },
    { questionPt: "AQL serve para…", questionEn: "AQL is used to…", options: [{ pt: "consultar eventos e fluxos no Ariel", en: "query events and flows in Ariel" }, { pt: "renderizar dashboards", en: "render dashboards" }, { pt: "instalar DSMs", en: "install DSMs" }, { pt: "configurar HA", en: "configure HA" }], correctIndex: 0, explanationPt: "AQL é a linguagem analítica do datastore Ariel.", explanationEn: "AQL is the analytical language for the Ariel datastore." },
    { questionPt: "Magnitude de uma offense considera…", questionEn: "Offense magnitude considers…", options: [{ pt: "Severity, Credibility e Relevance", en: "Severity, Credibility and Relevance" }, { pt: "apenas Severity", en: "Severity only" }, { pt: "tempo até fecho", en: "time to close" }, { pt: "número de utilizadores", en: "user count" }], correctIndex: 0, explanationPt: "QRadar combina os três fatores na magnitude.", explanationEn: "QRadar combines the three factors in magnitude." },
    { questionPt: "Qual destes NÃO é componente?", questionEn: "Which is NOT a component?", options: [{ pt: "Threat Intelligence Lake", en: "Threat Intelligence Lake" }, { pt: "Event Collector", en: "Event Collector" }, { pt: "Event Processor", en: "Event Processor" }, { pt: "QFlow Collector", en: "QFlow Collector" }], correctIndex: 0, explanationPt: "“Threat Intelligence Lake” não existe; os outros são reais.", explanationEn: "“Threat Intelligence Lake” isn't real; the others are." },
  ],
};

const elasticSiem: Deck = {
  flashcards: [
    { frontPt: "O que é o Elastic SIEM?", frontEn: "What is Elastic SIEM?", backPt: "Solução SIEM dentro da Elastic Stack assente em ECS, Kibana Security e detection rules.", backEn: "SIEM solution inside the Elastic Stack built on ECS, Kibana Security and detection rules." },
    { frontPt: "O que é o ECS?", frontEn: "What is ECS?", backPt: "Elastic Common Schema — esquema unificado de campos para correlação cross-source.", backEn: "Elastic Common Schema — unified field schema for cross-source correlation." },
    { frontPt: "Qual a função do Beats/Agent?", frontEn: "Beats/Agent role?", backPt: "Recolher e enviar telemetria (logs, métricas, endpoint) para Elasticsearch.", backEn: "Collect and ship telemetry (logs, metrics, endpoint) to Elasticsearch." },
    { frontPt: "Onde se definem detection rules?", frontEn: "Where are detection rules defined?", backPt: "Em Kibana → Security → Rules, com tipos query/threshold/EQL/ML/threat match.", backEn: "In Kibana → Security → Rules, with query/threshold/EQL/ML/threat match types." },
    { frontPt: "O que é o Fleet?", frontEn: "What is Fleet?", backPt: "Servidor de gestão central para Elastic Agents (políticas, integrações).", backEn: "Central management server for Elastic Agents (policies, integrations)." },
  ],
  quiz: [
    { questionPt: "Linguagem para queries de detecção avançadas?", questionEn: "Language for advanced detection queries?", options: [{ pt: "EQL", en: "EQL" }, { pt: "AQL", en: "AQL" }, { pt: "SPL", en: "SPL" }, { pt: "KQL only", en: "KQL only" }], correctIndex: 0, explanationPt: "EQL (Event Query Language) suporta sequências e correlação temporal.", explanationEn: "EQL (Event Query Language) supports sequences and temporal correlation." },
    { questionPt: "Porta padrão de Elasticsearch HTTP?", questionEn: "Default Elasticsearch HTTP port?", options: [{ pt: "9200", en: "9200" }, { pt: "5601", en: "5601" }, { pt: "8220", en: "8220" }, { pt: "514", en: "514" }], correctIndex: 0, explanationPt: "9200 é HTTP do ES; 5601 é Kibana; 8220 é Fleet Server.", explanationEn: "9200 is ES HTTP; 5601 is Kibana; 8220 is Fleet Server." },
    { questionPt: "ECS é…", questionEn: "ECS is…", options: [{ pt: "Esquema comum de campos", en: "Common field schema" }, { pt: "Cluster Encryption Service", en: "Cluster Encryption Service" }, { pt: "Endpoint Compliance Service", en: "Endpoint Compliance Service" }, { pt: "Elastic Cloud Storage", en: "Elastic Cloud Storage" }], correctIndex: 0, explanationPt: "ECS = Elastic Common Schema, normaliza nomes de campos.", explanationEn: "ECS = Elastic Common Schema, normalizing field names." },
    { questionPt: "Threat match rule serve para…", questionEn: "Threat match rule is used to…", options: [{ pt: "cruzar IOCs com eventos", en: "match IOCs against events" }, { pt: "fazer auto-tuning", en: "perform auto-tuning" }, { pt: "instalar agents", en: "install agents" }, { pt: "rotacionar índices", en: "rotate indices" }], correctIndex: 0, explanationPt: "Threat match consulta um índice de IOCs para enriquecer/alertar.", explanationEn: "Threat match looks up an IOC index to enrich/alert." },
    { questionPt: "ILM serve para…", questionEn: "ILM is used to…", options: [{ pt: "gerir ciclo de vida de índices (hot/warm/cold/delete)", en: "manage index lifecycle (hot/warm/cold/delete)" }, { pt: "instalar plugins", en: "install plugins" }, { pt: "criar dashboards", en: "create dashboards" }, { pt: "configurar SSO", en: "configure SSO" }], correctIndex: 0, explanationPt: "Index Lifecycle Management automatiza tiers e retenção.", explanationEn: "Index Lifecycle Management automates tiers and retention." },
  ],
};

const elasticSecurity: Deck = {
  flashcards: [
    { frontPt: "O que é o Elastic Security?", frontEn: "What is Elastic Security?", backPt: "App de SIEM + EDR no Kibana com Elastic Defend (endpoint), detection rules e Cases.", backEn: "Kibana app combining SIEM + EDR with Elastic Defend (endpoint), detection rules and Cases." },
    { frontPt: "O que é o Elastic Defend?", frontEn: "What is Elastic Defend?", backPt: "Integração do Elastic Agent que adiciona prevenção/EDR no endpoint.", backEn: "Elastic Agent integration adding endpoint prevention/EDR." },
    { frontPt: "Para que serve Cases?", frontEn: "What is Cases for?", backPt: "Gestão colaborativa de incidentes ligada a alerts e ferramentas externas.", backEn: "Collaborative incident management linked to alerts and external tools." },
    { frontPt: "Qual a vantagem de KQL?", frontEn: "Why use KQL?", backPt: "Sintaxe simples e rápida para filtros em Discover/Security.", backEn: "Simple, fast syntax for filters in Discover/Security." },
    { frontPt: "O que é o Timeline?", frontEn: "What is the Timeline?", backPt: "Investigação interativa cronológica usada por analistas em Elastic Security.", backEn: "Chronological interactive investigation used by analysts in Elastic Security." },
  ],
  quiz: [
    { questionPt: "Onde se isola um host comprometido?", questionEn: "Where to isolate a compromised host?", options: [{ pt: "Endpoints → Host isolation (Defend)", en: "Endpoints → Host isolation (Defend)" }, { pt: "Stack Management", en: "Stack Management" }, { pt: "Dev Tools", en: "Dev Tools" }, { pt: "Lens", en: "Lens" }], correctIndex: 0, explanationPt: "Host isolation está disponível com Elastic Defend.", explanationEn: "Host isolation is available via Elastic Defend." },
    { questionPt: "Qual destes é específico de Elastic Security?", questionEn: "Which is specific to Elastic Security?", options: [{ pt: "Cases", en: "Cases" }, { pt: "Snapshots", en: "Snapshots" }, { pt: "Watcher", en: "Watcher" }, { pt: "Index templates", en: "Index templates" }], correctIndex: 0, explanationPt: "Cases é a gestão de incidentes integrada.", explanationEn: "Cases is the integrated incident management." },
    { questionPt: "Detection rule “New terms” deteta…", questionEn: "“New terms” detection rule detects…", options: [{ pt: "novos valores nunca vistos num campo", en: "new field values never seen before" }, { pt: "regras desativadas", en: "disabled rules" }, { pt: "alertas duplicados", en: "duplicate alerts" }, { pt: "campos vazios", en: "empty fields" }], correctIndex: 0, explanationPt: "Útil para detectar novos hosts/utilizadores/binários.", explanationEn: "Useful for spotting new hosts/users/binaries." },
    { questionPt: "Qual destes é uma fonte típica?", questionEn: "Which is a typical source?", options: [{ pt: "Auditbeat / Filebeat", en: "Auditbeat / Filebeat" }, { pt: "Logstash UI", en: "Logstash UI" }, { pt: "ML Job UI", en: "ML Job UI" }, { pt: "Painted KPIs", en: "Painted KPIs" }], correctIndex: 0, explanationPt: "Beats/Agent integrations alimentam Elastic Security.", explanationEn: "Beats/Agent integrations feed Elastic Security." },
    { questionPt: "MITRE ATT&CK em Elastic Security…", questionEn: "MITRE ATT&CK in Elastic Security…", options: [{ pt: "anota regras com táticas/técnicas", en: "tags rules with tactics/techniques" }, { pt: "substitui o ECS", en: "replaces ECS" }, { pt: "é só visual", en: "is purely visual" }, { pt: "não é suportado", en: "is not supported" }], correctIndex: 0, explanationPt: "Regras carregam metadados ATT&CK para mapeamento.", explanationEn: "Rules carry ATT&CK metadata for mapping." },
  ],
};

const ossec: Deck = {
  flashcards: [
    { frontPt: "O que é o OSSEC?", frontEn: "What is OSSEC?", backPt: "HIDS open-source com agentes para análise de logs, FIM, rootcheck e Active Response.", backEn: "Open-source HIDS with agents for log analysis, FIM, rootcheck and Active Response." },
    { frontPt: "Onde residem os logs do manager?", frontEn: "Where do manager logs live?", backPt: "/var/ossec/logs/ (alerts.log, ossec.log).", backEn: "/var/ossec/logs/ (alerts.log, ossec.log)." },
    { frontPt: "O que é syscheck?", frontEn: "What is syscheck?", backPt: "Módulo FIM do OSSEC que verifica alterações em ficheiros e registos.", backEn: "OSSEC's FIM module that watches changes on files and registries." },
    { frontPt: "Onde se adicionam regras locais?", frontEn: "Where to add local rules?", backPt: "/var/ossec/etc/rules/local_rules.xml.", backEn: "/var/ossec/etc/rules/local_rules.xml." },
    { frontPt: "Como gerir agentes?", frontEn: "How to manage agents?", backPt: "Com manage_agents para adicionar/remover e exportar chaves.", backEn: "Using manage_agents to add/remove and export keys." },
  ],
  quiz: [
    { questionPt: "Porta padrão entre agente e manager?", questionEn: "Default agent↔manager port?", options: [{ pt: "1514/UDP", en: "1514/UDP" }, { pt: "514/TCP", en: "514/TCP" }, { pt: "55000/TCP", en: "55000/TCP" }, { pt: "9200/TCP", en: "9200/TCP" }], correctIndex: 0, explanationPt: "OSSEC usa 1514/UDP por omissão (com chave pré-partilhada).", explanationEn: "OSSEC uses 1514/UDP by default (with pre-shared key)." },
    { questionPt: "Active Response típica?", questionEn: "Typical Active Response?", options: [{ pt: "host-deny / firewall-drop", en: "host-deny / firewall-drop" }, { pt: "rotacionar logs", en: "rotate logs" }, { pt: "criar dashboard", en: "create dashboard" }, { pt: "instalar SO", en: "install OS" }], correctIndex: 0, explanationPt: "Active Responses bloqueiam IPs maliciosos.", explanationEn: "Active Responses block malicious IPs." },
    { questionPt: "rootcheck deteta…", questionEn: "rootcheck detects…", options: [{ pt: "rootkits e ficheiros suspeitos", en: "rootkits and suspicious files" }, { pt: "memória RAM", en: "RAM" }, { pt: "tráfego HTTP", en: "HTTP traffic" }, { pt: "tabelas SQL", en: "SQL tables" }], correctIndex: 0, explanationPt: "rootcheck procura indicadores de rootkit no host.", explanationEn: "rootcheck looks for rootkit indicators on the host." },
    { questionPt: "Decoders OSSEC…", questionEn: "OSSEC decoders…", options: [{ pt: "extraem campos antes das regras", en: "extract fields before rules" }, { pt: "armazenam alertas", en: "store alerts" }, { pt: "encriptam configs", en: "encrypt configs" }, { pt: "geram dashboards", en: "render dashboards" }], correctIndex: 0, explanationPt: "Decoders normalizam logs em campos para correlação.", explanationEn: "Decoders normalize logs into fields for correlation." },
    { questionPt: "Qual destas distros NÃO é forks comum?", questionEn: "Which is NOT a common OSSEC fork?", options: [{ pt: "Splunk Phantom", en: "Splunk Phantom" }, { pt: "Wazuh", en: "Wazuh" }, { pt: "Atomicorp OSSEC+", en: "Atomicorp OSSEC+" }, { pt: "OSSEC HIDS", en: "OSSEC HIDS" }], correctIndex: 0, explanationPt: "Splunk Phantom é SOAR, não fork de OSSEC.", explanationEn: "Splunk Phantom is SOAR, not an OSSEC fork." },
  ],
};

const openxdr: Deck = {
  flashcards: [
    { frontPt: "O que é Open XDR?", frontEn: "What is Open XDR?", backPt: "Abordagem de XDR baseada em componentes abertos/interoperáveis (sem lock-in de fornecedor).", backEn: "XDR approach built on open/interoperable components (no vendor lock-in)." },
    { frontPt: "Pilares do XDR?", frontEn: "XDR pillars?", backPt: "Endpoint, rede, identidade, cloud — telemetria correlacionada e resposta automatizada.", backEn: "Endpoint, network, identity, cloud — correlated telemetry and automated response." },
    { frontPt: "Diferença Open XDR vs SIEM?", frontEn: "Open XDR vs SIEM?", backPt: "XDR centra-se em deteção+resposta multi-domínio; SIEM em ingestão e correlação ampla.", backEn: "XDR focuses on multi-domain detection+response; SIEM on broad ingestion and correlation." },
    { frontPt: "Que standards ajudam interoperabilidade?", frontEn: "Which standards aid interop?", backPt: "OCSF, STIX/TAXII e ECS para esquema/IOCs comuns.", backEn: "OCSF, STIX/TAXII and ECS for common schema/IOCs." },
    { frontPt: "Componente para automação?", frontEn: "Automation component?", backPt: "SOAR (n8n, Shuffle, TheHive Cortex) integrado com playbooks.", backEn: "SOAR (n8n, Shuffle, TheHive Cortex) integrated with playbooks." },
  ],
  quiz: [
    { questionPt: "OCSF é…", questionEn: "OCSF is…", options: [{ pt: "Open Cybersecurity Schema Framework", en: "Open Cybersecurity Schema Framework" }, { pt: "Open Cloud Sandbox Format", en: "Open Cloud Sandbox Format" }, { pt: "Operational Crypto Service Framework", en: "Operational Crypto Service Framework" }, { pt: "Online CTI Sharing Federation", en: "Online CTI Sharing Federation" }], correctIndex: 0, explanationPt: "OCSF unifica esquemas de eventos entre fornecedores.", explanationEn: "OCSF unifies event schemas across vendors." },
    { questionPt: "Para partilha de IOCs usa-se…", questionEn: "For IOC sharing use…", options: [{ pt: "STIX/TAXII", en: "STIX/TAXII" }, { pt: "SAML", en: "SAML" }, { pt: "OAuth", en: "OAuth" }, { pt: "RADIUS", en: "RADIUS" }], correctIndex: 0, explanationPt: "STIX descreve IOCs; TAXII transporta-os.", explanationEn: "STIX describes IOCs; TAXII transports them." },
    { questionPt: "Open XDR depende de…", questionEn: "Open XDR depends on…", options: [{ pt: "telemetria normalizada e APIs", en: "normalized telemetry and APIs" }, { pt: "um único agente fechado", en: "a single closed agent" }, { pt: "apenas firewalls", en: "firewalls only" }, { pt: "DNS over HTTPS", en: "DNS over HTTPS" }], correctIndex: 0, explanationPt: "Interoperabilidade exige esquema comum + APIs abertas.", explanationEn: "Interop requires common schema + open APIs." },
    { questionPt: "Playbook típico de SOAR…", questionEn: "Typical SOAR playbook…", options: [{ pt: "isola endpoint, abre ticket, notifica equipa", en: "isolates endpoint, opens ticket, notifies team" }, { pt: "instala SO", en: "installs OS" }, { pt: "fabrica chips", en: "fabricates chips" }, { pt: "compila kernel", en: "compiles kernel" }], correctIndex: 0, explanationPt: "Playbooks orquestram ações de contenção e comunicação.", explanationEn: "Playbooks orchestrate containment and comms actions." },
    { questionPt: "MITRE ATT&CK em Open XDR…", questionEn: "MITRE ATT&CK in Open XDR…", options: [{ pt: "mapeia detecções a táticas/técnicas", en: "maps detections to tactics/techniques" }, { pt: "substitui SOC", en: "replaces SOC" }, { pt: "é apenas para red team", en: "is red-team only" }, { pt: "não é usado", en: "is not used" }], correctIndex: 0, explanationPt: "Mapeamento ATT&CK estrutura cobertura e gaps.", explanationEn: "ATT&CK mapping structures coverage and gaps." },
  ],
};

export const SIEM_DECKS = {
  splunk,
  wazuh,
  qradar,
  "elastic-siem": elasticSiem,
  "elastic-security": elasticSecurity,
  ossec,
  openxdr,
} as const;

export type SiemDeckKey = keyof typeof SIEM_DECKS;
