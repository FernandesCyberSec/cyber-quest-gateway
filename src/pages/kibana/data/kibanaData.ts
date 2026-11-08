// Elastic Stack (Elasticsearch + Kibana + Elastic Security) section data:
// architecture, install instructions, dashboards/alert flow, detection rule authoring,
// lab integration checklist (VLAN 10 + Elastic Agent) and an Elastic-specific study deck.
import type { Flashcard } from "@/components/FlashcardDeck";
import type { QuizQuestion } from "@/components/QuizCard";

export type InstructionBlock = {
  id: string;
  titlePt: string;
  titleEn: string;
  introPt: string;
  introEn: string;
  code?: string;
  stepsPt: string[];
  stepsEn: string[];
};

/** Componentes da stack Elastic. */
export const COMPONENTS: { name: string; port: string; pt: string; en: string }[] = [
  { name: "Elasticsearch", port: "9200/TCP (REST), 9300/TCP (transport)", pt: "Motor de busca e armazenamento distribuído. Guarda os data streams logs-*, metrics-* e .alerts-security.alerts-*.", en: "Distributed search and storage engine. Holds the logs-*, metrics-* and .alerts-security.alerts-* data streams." },
  { name: "Kibana", port: "5601/TCP", pt: "Interface web: Discover, Dashboards, Security (Alerts, Timelines, Rules), Dev Tools e Fleet.", en: "Web UI: Discover, Dashboards, Security (Alerts, Timelines, Rules), Dev Tools and Fleet." },
  { name: "Fleet Server", port: "8220/TCP", pt: "Gere centralmente os Elastic Agents: políticas, integrações e atualizações.", en: "Centrally manages Elastic Agents: policies, integrations and upgrades." },
  { name: "Elastic Agent", port: "saída 8220/9200", pt: "Um único agente nos endpoints que carrega integrações (System, Windows, Endpoint Security, Network Packet Capture).", en: "A single endpoint agent that loads integrations (System, Windows, Endpoint Security, Network Packet Capture)." },
  { name: "Logstash (opcional)", port: "5044/TCP (beats), 514/UDP (syslog)", pt: "Pipeline de ingestão para fontes sem agente: syslog de MikroTik, switches HP e NAS.", en: "Ingestion pipeline for agentless sources: syslog from MikroTik, HP switches and the NAS." },
  { name: "Detection Engine", port: "via Kibana", pt: "Corre as regras de deteção (query, threshold, EQL, ML, indicator match) e escreve alertas de segurança.", en: "Runs detection rules (query, threshold, EQL, ML, indicator match) and writes security alerts." },
];

/** Instalação e configuração base. */
export const INSTALL_BLOCKS: InstructionBlock[] = [
  {
    id: "stack",
    titlePt: "Instalar Elasticsearch + Kibana (VLAN 10)",
    titleEn: "Install Elasticsearch + Kibana (VLAN 10)",
    introPt: "Nó único na VLAN 10 (SERVERS) com segurança ativa por omissão. Recomenda-se 4 vCPU / 8 GB RAM / 200 GB disco para um laboratório com retenção de 30 dias.",
    introEn: "Single node on VLAN 10 (SERVERS) with security enabled by default. 4 vCPU / 8 GB RAM / 200 GB disk covers a lab with 30-day retention.",
    code: `wget -qO - https://artifacts.elastic.co/GPG-KEY-elasticsearch | sudo gpg --dearmor -o /usr/share/keyrings/elastic.gpg
echo "deb [signed-by=/usr/share/keyrings/elastic.gpg] https://artifacts.elastic.co/packages/8.x/apt stable main" | sudo tee /etc/apt/sources.list.d/elastic-8.x.list
sudo apt update && sudo apt install elasticsearch kibana
sudo systemctl enable --now elasticsearch kibana
# password do utilizador elastic e token de enrolment do Kibana
sudo /usr/share/elasticsearch/bin/elasticsearch-reset-password -u elastic
sudo /usr/share/elasticsearch/bin/elasticsearch-create-enrollment-token -s kibana`,
    stepsPt: [
      "Provisiona a VM na VLAN 10 com IP fixo (ex.: 10.10.10.30/24) e DNS interno elastic.lab.local.",
      "Define vm.max_map_count=262144 em /etc/sysctl.conf — o Elasticsearch não arranca sem isto.",
      "Limita o heap a metade da RAM em /etc/elasticsearch/jvm.options.d/heap.options (ex.: -Xms4g -Xmx4g).",
      "Em elasticsearch.yml define network.host: 10.10.10.30 e discovery.type: single-node.",
      "Guarda a password do utilizador elastic num cofre e usa o token de enrolment para ligar o Kibana.",
      "Confirma o estado com curl -k -u elastic https://10.10.10.30:9200/_cluster/health?pretty (status green ou yellow em nó único).",
    ],
    stepsEn: [
      "Provision the VM on VLAN 10 with a static IP (e.g. 10.10.10.30/24) and internal DNS elastic.lab.local.",
      "Set vm.max_map_count=262144 in /etc/sysctl.conf — Elasticsearch will not start without it.",
      "Cap the heap at half the RAM in /etc/elasticsearch/jvm.options.d/heap.options (e.g. -Xms4g -Xmx4g).",
      "In elasticsearch.yml set network.host: 10.10.10.30 and discovery.type: single-node.",
      "Store the elastic user password in a vault and use the enrollment token to link Kibana.",
      "Check health with curl -k -u elastic https://10.10.10.30:9200/_cluster/health?pretty (green, or yellow on a single node).",
    ],
  },
  {
    id: "fleet",
    titlePt: "Fleet Server e política de agentes",
    titleEn: "Fleet Server and agent policy",
    introPt: "O Fleet centraliza políticas e integrações. Cria uma política por zona do laboratório para não misturar workstations com servidores e honeypot.",
    introEn: "Fleet centralises policies and integrations. Create one policy per lab zone so workstations, servers and the honeypot never share config.",
    code: `# no nó Fleet (pode ser o mesmo da stack em laboratório)
sudo ./elastic-agent install \\
  --fleet-server-es=https://10.10.10.30:9200 \\
  --fleet-server-service-token=<TOKEN> \\
  --fleet-server-policy=fleet-server-policy \\
  --fleet-server-port=8220
sudo elastic-agent status`,
    stepsPt: [
      "Em Kibana → Fleet → Settings define o Fleet Server host https://10.10.10.30:8220 e o output Elasticsearch.",
      "Gera um service token em Fleet → Agents → Add Fleet Server.",
      "Cria as políticas lab-servers, lab-windows, lab-dmz, lab-honeypot e lab-network.",
      "Adiciona integrações a cada política: System, Windows, Elastic Defend, Network Packet Capture.",
      "Confirma que o Fleet Server aparece Healthy antes de instalar qualquer agente.",
    ],
    stepsEn: [
      "In Kibana → Fleet → Settings set the Fleet Server host https://10.10.10.30:8220 and the Elasticsearch output.",
      "Generate a service token in Fleet → Agents → Add Fleet Server.",
      "Create the lab-servers, lab-windows, lab-dmz, lab-honeypot and lab-network policies.",
      "Add integrations per policy: System, Windows, Elastic Defend, Network Packet Capture.",
      "Confirm the Fleet Server shows Healthy before enrolling any agent.",
    ],
  },
  {
    id: "agent-linux",
    titlePt: "Elastic Agent em Linux (servidores VLAN 10/15)",
    titleEn: "Elastic Agent on Linux (VLAN 10/15 servers)",
    introPt: "Um único binário substitui Filebeat, Metricbeat e Auditbeat. O agente liga-se ao Fleet por 8220/TCP e envia dados por 9200/TCP.",
    introEn: "A single binary replaces Filebeat, Metricbeat and Auditbeat. The agent talks to Fleet on 8220/TCP and ships data over 9200/TCP.",
    code: `curl -LO https://artifacts.elastic.co/downloads/beats/elastic-agent/elastic-agent-8.x-linux-x86_64.tar.gz
tar xzf elastic-agent-8.x-linux-x86_64.tar.gz && cd elastic-agent-8.x-linux-x86_64
sudo ./elastic-agent install --url=https://10.10.10.30:8220 \\
  --enrollment-token=<ENROLLMENT_TOKEN> --insecure
sudo elastic-agent status
sudo elastic-agent diagnostics`,
    stepsPt: [
      "Abre no MikroTik o fluxo VLAN origem → VLAN 10 nas portas 8220 e 9200 TCP (apenas para o IP da stack).",
      "Instala o agente com o enrollment token da política lab-servers.",
      "Confirma o estado Healthy em Fleet → Agents e verifica os data streams logs-system.syslog-*.",
      "Em Discover filtra host.name para confirmar a chegada de eventos.",
      "Ativa a integração Auditd/File Integrity se precisares de equivalente ao FIM.",
    ],
    stepsEn: [
      "On the MikroTik allow source VLAN → VLAN 10 on TCP 8220 and 9200 (stack IP only).",
      "Install the agent with the lab-servers policy enrollment token.",
      "Confirm Healthy state in Fleet → Agents and check the logs-system.syslog-* data streams.",
      "In Discover filter by host.name to confirm events are arriving.",
      "Enable the Auditd/File Integrity integration if you need a FIM equivalent.",
    ],
  },
  {
    id: "agent-windows",
    titlePt: "Elastic Agent + Defend em Windows (VLAN 30)",
    titleEn: "Elastic Agent + Defend on Windows (VLAN 30)",
    introPt: "A integração Elastic Defend transforma o agente em EDR: telemetria de processos, rede, e prevenção de malware e ransomware.",
    introEn: "The Elastic Defend integration turns the agent into an EDR: process and network telemetry plus malware and ransomware prevention.",
    code: `.\\elastic-agent.exe install --url=https://10.10.10.30:8220 ^
  --enrollment-token=<ENROLLMENT_TOKEN> --insecure
.\\elastic-agent.exe status
Get-Service "Elastic Agent"`,
    stepsPt: [
      "Adiciona a integração Elastic Defend à política lab-windows em modo Detect antes de passar a Prevent.",
      "Instala o agente em modo elevado (Administrador) com o token da política correta.",
      "Confirma a chegada de eventos winlog-* e endpoint.events.process em Discover.",
      "Testa com um evento benigno (falha de logon 4625) e vê o alerta em Security → Alerts.",
      "Só depois de afinar exceções muda a política de Detect para Prevent na máquina alvo.",
    ],
    stepsEn: [
      "Add the Elastic Defend integration to the lab-windows policy in Detect mode before switching to Prevent.",
      "Install the agent elevated (Administrator) with the right policy token.",
      "Confirm winlog-* and endpoint.events.process events arrive in Discover.",
      "Test with a benign event (failed logon 4625) and check Security → Alerts.",
      "Only after tuning exceptions switch the policy from Detect to Prevent on the target machine.",
    ],
  },
  {
    id: "syslog",
    titlePt: "Ingestão syslog de rede (MikroTik, switches HP, NAS)",
    titleEn: "Network syslog ingestion (MikroTik, HP switches, NAS)",
    introPt: "Equipamentos sem agente enviam syslog para um Elastic Agent com a integração Custom Logs/Syslog, ou para o Logstash.",
    introEn: "Agentless gear ships syslog to an Elastic Agent running the Custom Logs/Syslog integration, or to Logstash.",
    code: `# pipeline Logstash: /etc/logstash/conf.d/lab-syslog.conf
input { syslog { port => 514 type => "network" } }
filter {
  grok { match => { "message" => "%{GREEDYDATA:event.original}" } }
  mutate { add_field => { "[data_stream][dataset]" => "network.syslog" } }
}
output {
  elasticsearch {
    hosts => ["https://10.10.10.30:9200"]
    data_stream => "true"
    user => "elastic" password => "\${ES_PASS}"
    ssl_certificate_verification => false
  }
}`,
    stepsPt: [
      "No MikroTik: /system logging action add name=elastic target=remote remote=10.10.10.30 remote-port=514.",
      "Restringe o input ao intervalo do laboratório com uma regra de firewall no host de ingestão.",
      "Envia um evento de teste com logger -n 10.10.10.30 -P 514 'teste elastic'.",
      "Confirma a chegada em Discover filtrando por data_stream.dataset: network.syslog.",
      "Cria um ingest pipeline com grok/dissect para normalizar os campos em ECS (source.ip, destination.port).",
    ],
    stepsEn: [
      "On MikroTik: /system logging action add name=elastic target=remote remote=10.10.10.30 remote-port=514.",
      "Restrict the input to the lab range with a firewall rule on the ingest host.",
      "Send a test event with logger -n 10.10.10.30 -P 514 'elastic test'.",
      "Confirm arrival in Discover filtering by data_stream.dataset: network.syslog.",
      "Build an ingest pipeline with grok/dissect to normalise fields into ECS (source.ip, destination.port).",
    ],
  },
];

/** Dashboards nativos e o que ler em cada um. */
export const DASHBOARDS: { name: string; pt: string; en: string; readPt: string; readEn: string }[] = [
  { name: "Security → Overview", pt: "Resumo de alertas, eventos de host e rede, e estado das fontes de dados.", en: "Summary of alerts, host and network events and data source health.", readPt: "Começa pelo painel de alertas por severidade e confirma que nenhuma fonte está silenciosa há mais de 15 min.", readEn: "Start at alerts-by-severity and confirm no data source has been silent for over 15 min." },
  { name: "Security → Alerts", pt: "Fila de triagem com agrupamento, severidade, risk score e atribuição.", en: "Triage queue with grouping, severity, risk score and assignment.", readPt: "Agrupa por kibana.alert.rule.name e host.name — o mesmo padrão em vários hosts é campanha real.", readEn: "Group by kibana.alert.rule.name and host.name — the same pattern across hosts is a real campaign." },
  { name: "Security → Timelines", pt: "Investigação: arrastar campos e reconstruir a sequência do ataque.", en: "Investigation: drag fields and reconstruct the attack sequence.", readPt: "Parte do process.entity_id do alerta para obter a árvore de processos completa.", readEn: "Pivot from the alert's process.entity_id to get the full process tree." },
  { name: "Security → Hosts / Network", pt: "Vistas de anfitriões, autenticações, DNS, HTTP, TLS e fluxos.", en: "Host, authentication, DNS, HTTP, TLS and flow views.", readPt: "Usa os DNS Top Domains para detetar beaconing e exfiltração por DNS a partir da VLAN 30.", readEn: "Use DNS Top Domains to spot beaconing and DNS exfiltration from VLAN 30." },
  { name: "Security → Rules & MITRE coverage", pt: "Estado das regras de deteção e cobertura de táticas MITRE ATT&CK.", en: "Detection rule status and MITRE ATT&CK tactic coverage.", readPt: "Lacunas na matriz indicam integrações em falta, não regras em falta.", readEn: "Gaps in the matrix indicate missing integrations, not missing rules." },
  { name: "Observability / Stack Monitoring", pt: "Saúde do cluster, ingest rate, fila de indexação e uso de disco.", en: "Cluster health, ingest rate, indexing queue and disk usage.", readPt: "Vigia o watermark de disco em 85% — ao ser atingido os índices passam a read-only.", readEn: "Watch the 85% disk watermark — once hit, indices flip to read-only." },
];

/** Fluxo de um alerta, ponta a ponta. */
export const ALERT_FLOW: { step: string; pt: string; en: string }[] = [
  { step: "1. Recolha", pt: "O Elastic Agent (ou Logstash, para syslog) recolhe o evento bruto no endpoint ou no equipamento de rede.", en: "The Elastic Agent (or Logstash, for syslog) collects the raw event on the endpoint or network device." },
  { step: "2. Ingest pipeline", pt: "Processadores grok/dissect/geoip normalizam o evento no Elastic Common Schema (ECS).", en: "grok/dissect/geoip processors normalise the event into the Elastic Common Schema (ECS)." },
  { step: "3. Data stream", pt: "O evento é escrito em logs-<dataset>-<namespace>, gerido por um index template e uma política ILM.", en: "The event is written to logs-<dataset>-<namespace>, governed by an index template and an ILM policy." },
  { step: "4. Detection Engine", pt: "As regras correm em intervalos definidos sobre os índices de origem (query, threshold, EQL, ML, indicator match).", en: "Rules run on a schedule over the source indices (query, threshold, EQL, ML, indicator match)." },
  { step: "5. Alerta", pt: "Cada correspondência cria um documento em .alerts-security.alerts-* com severidade e risk score.", en: "Every match creates a document in .alerts-security.alerts-* with severity and risk score." },
  { step: "6. Enriquecimento", pt: "Indicator match cruza com feeds de threat intel (MISP); a Entity Analytics agrega risco por host e utilizador.", en: "Indicator match correlates with threat intel feeds (MISP); Entity Analytics aggregates risk per host and user." },
  { step: "7. Ação / SOAR", pt: "As ações da regra abrem caso, enviam webhook para o motor SOAR (VLAN 98) ou isolam o host via Elastic Defend.", en: "Rule actions open a case, send a webhook to the SOAR engine (VLAN 98) or isolate the host through Elastic Defend." },
  { step: "8. Triagem", pt: "O analista investiga em Timelines, fecha ou marca falso positivo e cria uma exceção da regra.", en: "The analyst investigates in Timelines, closes or marks a false positive and adds a rule exception." },
];

/** Escrita e afinação de regras de deteção. */
export const RULE_BLOCKS: InstructionBlock[] = [
  {
    id: "rule-types",
    titlePt: "Tipos de regra de deteção",
    titleEn: "Detection rule types",
    introPt: "O Detection Engine suporta cinco tipos. Escolher o tipo certo evita regras lentas e falsos positivos.",
    introEn: "The Detection Engine supports five types. Picking the right one avoids slow rules and false positives.",
    stepsPt: [
      "Custom query (KQL/Lucene): a mais simples — dispara em qualquer documento que corresponda.",
      "Threshold: dispara quando N ocorrências agrupadas por um campo excedem o limite (ex.: brute force).",
      "EQL: sequências ordenadas de eventos — ideal para cadeias processo-pai → processo-filho.",
      "Indicator match: cruza os teus eventos com feeds de IoC (MISP, AbuseCH).",
      "Machine learning: usa um job de anomalia já treinado; exige licença Platinum.",
      "Alinha cada regra a uma técnica MITRE para alimentar a matriz de cobertura.",
    ],
    stepsEn: [
      "Custom query (KQL/Lucene): the simplest — fires on any matching document.",
      "Threshold: fires when N occurrences grouped by a field exceed the limit (e.g. brute force).",
      "EQL: ordered event sequences — ideal for parent → child process chains.",
      "Indicator match: correlates your events with IoC feeds (MISP, AbuseCH).",
      "Machine learning: uses a pre-trained anomaly job; requires a Platinum licence.",
      "Map every rule to a MITRE technique to feed the coverage matrix.",
    ],
  },
  {
    id: "threshold-rule",
    titlePt: "Regra threshold: brute force SSH",
    titleEn: "Threshold rule: SSH brute force",
    introPt: "Equivalente Elastic à regra de correlação frequency/timeframe: 8 falhas do mesmo IP em 5 minutos.",
    introEn: "The Elastic equivalent of a frequency/timeframe correlation rule: 8 failures from one IP in 5 minutes.",
    code: `KQL:
event.category: "authentication" and event.outcome: "failure"
  and event.dataset: "system.auth" and source.ip: *

Threshold: field = source.ip · value = 8
Schedule: every 5m · look-back 6m
Severity: high · Risk score: 73
MITRE: Credential Access / T1110 Brute Force`,
    stepsPt: [
      "Confirma primeiro em Discover que a query devolve os eventos esperados no intervalo escolhido.",
      "Em Security → Rules → Create new rule escolhe Threshold e cola a KQL.",
      "Define o campo de agrupamento source.ip e o valor 8.",
      "Usa um look-back ligeiramente maior que o intervalo (5m/6m) para não perder eventos em atraso.",
      "Mapeia MITRE T1110, define severidade high e risk score 73.",
      "Ativa a regra, reproduz o ataque a partir do Kali (VLAN 99) e confirma o alerta em Security → Alerts.",
    ],
    stepsEn: [
      "First confirm in Discover that the query returns the expected events for the chosen window.",
      "In Security → Rules → Create new rule pick Threshold and paste the KQL.",
      "Set the group-by field to source.ip and the value to 8.",
      "Use a look-back slightly wider than the interval (5m/6m) so late events are not missed.",
      "Map MITRE T1110, set severity high and risk score 73.",
      "Enable the rule, replay the attack from Kali (VLAN 99) and confirm the alert in Security → Alerts.",
    ],
  },
  {
    id: "eql-rule",
    titlePt: "Regra EQL: sequência de execução suspeita",
    titleEn: "EQL rule: suspicious execution sequence",
    introPt: "EQL expressa ordem e relação pai-filho — algo que uma query simples não consegue.",
    introEn: "EQL expresses ordering and parent-child relationships — something a plain query cannot.",
    code: `sequence by host.name with maxspan=1m
  [ process where process.name in ("winword.exe","excel.exe") ]
  [ process where process.parent.name in ("winword.exe","excel.exe")
      and process.name in ("powershell.exe","cmd.exe","wscript.exe") ]`,
    stepsPt: [
      "Valida a sequência em Security → Timelines com o Event correlation (EQL) antes de criar a regra.",
      "Usa sequence by host.name para não correlacionar eventos de máquinas diferentes.",
      "Ajusta o maxspan ao comportamento real — demasiado largo gera ruído.",
      "Adiciona a ação de isolar o host apenas depois de a regra estar estável durante uma semana.",
      "Mapeia MITRE T1566.001 (Spearphishing Attachment) e T1059 (Command Interpreter).",
    ],
    stepsEn: [
      "Validate the sequence in Security → Timelines with Event correlation (EQL) before creating the rule.",
      "Use sequence by host.name so events from different machines are not correlated.",
      "Tune maxspan to real behaviour — too wide produces noise.",
      "Add the host isolation action only after the rule has been stable for a week.",
      "Map MITRE T1566.001 (Spearphishing Attachment) and T1059 (Command Interpreter).",
    ],
  },
  {
    id: "tuning",
    titlePt: "Afinação, exceções e falsos positivos",
    titleEn: "Tuning, exceptions and false positives",
    introPt: "Nunca desativas uma regra pré-construída: duplica-a ou adiciona exceções. As regras da Elastic são atualizadas e sobrescrevem edições.",
    introEn: "Never disable a prebuilt rule: duplicate it or add exceptions. Elastic prebuilt rules are updated and overwrite edits.",
    code: `# Exceção por valor
host.name: "SCANNER-SOC" and process.name: "nmap"

# Value list (allowlist grande) importada em Kibana:
Security → Rules → Shared exception lists → Import value list (CSV)`,
    stepsPt: [
      "Documenta cada exceção: origem, motivo, data e responsável.",
      "Prefere exceções da regra a alterar a query — mantém o histórico e as atualizações.",
      "Usa value lists para allowlists grandes (IPs do SOC, hashes assinados, contas de serviço).",
      "Cria uma exception list partilhada para o que se aplica a várias regras.",
      "Revê as exceções trimestralmente — exceções esquecidas tornam-se pontos cegos.",
      "Mede o efeito com a KPI False Positive Rate do ITSM Center antes e depois.",
    ],
    stepsEn: [
      "Document every exception: source, reason, date and owner.",
      "Prefer rule exceptions over editing the query — it keeps history and upgrades intact.",
      "Use value lists for large allowlists (SOC IPs, signed hashes, service accounts).",
      "Create a shared exception list for anything applying to several rules.",
      "Review exceptions quarterly — forgotten exceptions become blind spots.",
      "Measure impact with the ITSM Center False Positive Rate KPI before and after.",
    ],
  },
  {
    id: "actions",
    titlePt: "Ações de regra, casos e integração SOAR",
    titleEn: "Rule actions, cases and SOAR integration",
    introPt: "Cada regra pode disparar ações: webhook, e-mail, criação de caso ou resposta do Elastic Defend (isolar host, matar processo).",
    introEn: "Each rule can trigger actions: webhook, e-mail, case creation or an Elastic Defend response (isolate host, kill process).",
    code: `# Connector webhook para o motor SOAR (VLAN 98)
POST https://soar.lab.local/hooks/elastic
{
  "rule": "{{context.rule.name}}",
  "severity": "{{context.rule.severity}}",
  "source_ip": "{{#context.alerts}}{{source.ip}}{{/context.alerts}}",
  "host": "{{#context.alerts}}{{host.name}}{{/context.alerts}}"
}`,
    stepsPt: [
      "Cria o connector em Stack Management → Connectors com autenticação por token.",
      "Associa a ação à regra com frequência 'para cada alerta' apenas em severidade high/critical.",
      "Usa timeout/expiração no lado do SOAR para bloqueios temporários no MikroTik.",
      "Mantém uma allowlist de gestão (VLAN 5) para nunca te bloqueares a ti próprio.",
      "Valida o payload em Stack Management → Connectors → Test antes de ativar.",
      "Registra o MTTD e o MTTR de cada teste no Dashboard SOC do ITSM Center.",
    ],
    stepsEn: [
      "Create the connector in Stack Management → Connectors with token authentication.",
      "Bind the action to the rule with 'for each alert' frequency, high/critical severity only.",
      "Use timeout/expiry on the SOAR side for temporary MikroTik blocks.",
      "Keep a management allowlist (VLAN 5) so you never lock yourself out.",
      "Validate the payload in Stack Management → Connectors → Test before enabling.",
      "Record MTTD and MTTR for each test in the ITSM Center SOC Dashboard.",
    ],
  },
];

export type ChecklistItem = { id: string; pt: string; en: string; validationPt: string; validationEn: string };
export type ChecklistPhase = { id: string; titlePt: string; titleEn: string; items: ChecklistItem[] };

export const LAB_CHECKLIST: ChecklistPhase[] = [
  {
    id: "network",
    titlePt: "Fase 1 — Rede e VLAN 10",
    titleEn: "Phase 1 — Network and VLAN 10",
    items: [
      { id: "vlan10-ip", pt: "Reservar IP fixo na VLAN 10 (SERVERS) para a stack Elastic, ex.: 10.10.10.30/24.", en: "Reserve a static IP on VLAN 10 (SERVERS) for the Elastic stack, e.g. 10.10.10.30/24.", validationPt: "ping 10.10.10.30 a partir da VLAN 5 responde.", validationEn: "ping 10.10.10.30 from VLAN 5 replies." },
      { id: "fw-rules", pt: "Criar regras no MikroTik: VLANs 10/15/20/30/40 → VLAN 10 nas portas 8220 e 9200 TCP e 514 UDP.", en: "Create MikroTik rules: VLANs 10/15/20/30/40 → VLAN 10 on TCP 8220/9200 and UDP 514.", validationPt: "nc -vz 10.10.10.30 8220 devolve succeeded a partir de um endpoint.", validationEn: "nc -vz 10.10.10.30 8220 returns succeeded from an endpoint." },
      { id: "mgmt-only", pt: "Restringir o Kibana (5601) apenas à VLAN 5 (MGMT) e VLAN 90 (SECOPS).", en: "Restrict Kibana (5601) to VLAN 5 (MGMT) and VLAN 90 (SECOPS) only.", validationPt: "Acesso a https://10.10.10.30:5601 falha a partir da VLAN 30.", validationEn: "https://10.10.10.30:5601 is unreachable from VLAN 30." },
      { id: "ntp", pt: "Configurar NTP na stack e em todos os hosts com agente.", en: "Configure NTP on the stack and every agent host.", validationPt: "timedatectl mostra System clock synchronized: yes em todos os nós.", validationEn: "timedatectl shows System clock synchronized: yes on all nodes." },
    ],
  },
  {
    id: "stack",
    titlePt: "Fase 2 — Stack Elastic",
    titleEn: "Phase 2 — Elastic stack",
    items: [
      { id: "install", pt: "Instalar Elasticsearch + Kibana com segurança ativa e guardar as credenciais em cofre.", en: "Install Elasticsearch + Kibana with security enabled and store credentials in a vault.", validationPt: "systemctl is-active elasticsearch kibana devolve active nos dois.", validationEn: "systemctl is-active elasticsearch kibana returns active for both." },
      { id: "heap", pt: "Definir heap da JVM a metade da RAM e vm.max_map_count=262144.", en: "Set the JVM heap to half the RAM and vm.max_map_count=262144.", validationPt: "GET _nodes/stats/jvm mostra o heap configurado sem pressão contínua > 75%.", validationEn: "GET _nodes/stats/jvm shows the configured heap with no sustained pressure > 75%." },
      { id: "ilm", pt: "Criar política ILM: hot 7 dias, warm 23 dias, delete a 30 dias (alertas: 180 dias).", en: "Create an ILM policy: hot 7 days, warm 23 days, delete at 30 days (alerts: 180 days).", validationPt: "GET _ilm/status devolve RUNNING e a política aparece nos data streams.", validationEn: "GET _ilm/status returns RUNNING and the policy shows on the data streams." },
      { id: "snapshot", pt: "Registar repositório de snapshots no TrueNAS (VLAN 40) e agendar SLM diário.", en: "Register a snapshot repository on TrueNAS (VLAN 40) and schedule daily SLM.", validationPt: "Restauro de teste de um snapshot concluído com sucesso.", validationEn: "Test restore of one snapshot completes successfully." },
      { id: "roles", pt: "Criar roles e utilizadores dedicados (ingest, analista read-only, admin) em vez de usar o utilizador elastic.", en: "Create dedicated roles and users (ingest, read-only analyst, admin) instead of using the elastic superuser.", validationPt: "Login do analista não consegue alterar regras nem apagar índices.", validationEn: "The analyst login cannot modify rules or delete indices." },
    ],
  },
  {
    id: "agents",
    titlePt: "Fase 3 — Fleet e agentes",
    titleEn: "Phase 3 — Fleet and agents",
    items: [
      { id: "fleet", pt: "Instalar o Fleet Server e criar as políticas lab-servers, lab-windows, lab-dmz, lab-honeypot, lab-network.", en: "Install the Fleet Server and create the lab-servers, lab-windows, lab-dmz, lab-honeypot and lab-network policies.", validationPt: "Fleet → Agents mostra o Fleet Server Healthy e as cinco políticas.", validationEn: "Fleet → Agents shows the Fleet Server Healthy and all five policies." },
      { id: "linux-agents", pt: "Enrolar agentes nos servidores da VLAN 10 e no TrueNAS/jail da VLAN 40.", en: "Enroll agents on VLAN 10 servers and the VLAN 40 TrueNAS/jail.", validationPt: "Todos os agentes Healthy com último check-in < 60 s.", validationEn: "All agents Healthy with last check-in < 60 s." },
      { id: "win-agents", pt: "Enrolar agentes com Elastic Defend nas workstations da VLAN 30 (incluindo a máquina alvo).", en: "Enroll agents with Elastic Defend on VLAN 30 workstations (including the target machine).", validationPt: "Eventos endpoint.events.process visíveis em Discover.", validationEn: "endpoint.events.process events visible in Discover." },
      { id: "honeypot", pt: "Ligar o honeypot Conpot/OpenPLC por syslog, em política própria e sem ações de resposta automática.", en: "Connect the Conpot/OpenPLC honeypot via syslog, in its own policy and with no automated response actions.", validationPt: "Interação com o honeypot gera alerta etiquetado honeypot.", validationEn: "Honeypot interaction produces an alert tagged honeypot." },
      { id: "syslog-net", pt: "Encaminhar syslog do MikroTik e dos switches HP para o pipeline de ingestão.", en: "Forward syslog from the MikroTik and HP switches to the ingest pipeline.", validationPt: "Eventos de firewall visíveis filtrando data_stream.dataset: network.syslog.", validationEn: "Firewall events visible filtering data_stream.dataset: network.syslog." },
    ],
  },
  {
    id: "detection",
    titlePt: "Fase 4 — Deteção e validação",
    titleEn: "Phase 4 — Detection and validation",
    items: [
      { id: "prebuilt", pt: "Instalar e ativar as regras pré-construídas relevantes para Linux, Windows e rede.", en: "Install and enable the prebuilt rules relevant to Linux, Windows and network.", validationPt: "Security → Rules mostra as regras Enabled sem falhas de execução.", validationEn: "Security → Rules shows the rules Enabled with no execution failures." },
      { id: "bruteforce", pt: "Criar a regra threshold de brute force SSH e testá-la a partir do Kali (VLAN 99).", en: "Create the SSH brute force threshold rule and test it from Kali (VLAN 99).", validationPt: "Alerta high com MITRE T1110 aparece em menos de 6 minutos.", validationEn: "A high alert with MITRE T1110 appears in under 6 minutes." },
      { id: "eql", pt: "Criar a regra EQL de execução suspeita (Office → PowerShell) na VLAN 30.", en: "Create the suspicious execution EQL rule (Office → PowerShell) on VLAN 30.", validationPt: "Sequência reproduzida em laboratório gera um único alerta correlacionado.", validationEn: "The replayed sequence produces a single correlated alert." },
      { id: "intel", pt: "Ligar um feed de threat intel (MISP) e ativar uma regra indicator match.", en: "Connect a threat intel feed (MISP) and enable an indicator match rule.", validationPt: "IoC conhecido em teste produz alerta com threat.indicator preenchido.", validationEn: "A known test IoC produces an alert with threat.indicator populated." },
      { id: "soar", pt: "Encadear alertas critical no motor SOAR (VLAN 98) via connector webhook.", en: "Chain critical alerts into the SOAR engine (VLAN 98) via webhook connector.", validationPt: "Address-list do MikroTik recebe o IP em menos de 30 s.", validationEn: "MikroTik address-list receives the IP in under 30 s." },
      { id: "isolate", pt: "Testar a resposta de isolamento de host do Elastic Defend na máquina alvo.", en: "Test the Elastic Defend host isolation response on the target machine.", validationPt: "Host isolado perde conectividade exceto para a stack, e reverte no release.", validationEn: "The isolated host loses connectivity except to the stack, and recovers on release." },
    ],
  },
  {
    id: "ops",
    titlePt: "Fase 5 — Operação contínua",
    titleEn: "Phase 5 — Continuous operation",
    items: [
      { id: "mttd", pt: "Registar MTTD e MTTR de cada teste no Dashboard SOC do ITSM Center.", en: "Record MTTD and MTTR for each test in the ITSM Center SOC Dashboard.", validationPt: "Série temporal com pelo menos 4 medições registadas.", validationEn: "Time series with at least 4 recorded measurements." },
      { id: "fp", pt: "Rever falsos positivos semanalmente e documentar cada exceção de regra.", en: "Review false positives weekly and document every rule exception.", validationPt: "Lista de exceções com data, motivo e responsável.", validationEn: "Exception list with date, reason and owner." },
      { id: "health", pt: "Monitorizar o cluster (Stack Monitoring) e alertar acima de 80% de disco.", en: "Monitor the cluster (Stack Monitoring) and alert above 80% disk.", validationPt: "Alerta de disco testado antes de atingir o watermark de 85%.", validationEn: "Disk alert tested before hitting the 85% watermark." },
      { id: "nis2", pt: "Mapear os alertas critical aos prazos NIS2 (24h/72h/1 mês) do módulo de SLA.", en: "Map critical alerts to the NIS2 deadlines (24h/72h/1 month) in the SLA module.", validationPt: "Simulação de incidente produz as três datas-limite corretas.", validationEn: "Incident simulation produces the three correct deadlines." },
      { id: "report", pt: "Exportar um relatório mensal a partir de um dashboard Kibana como evidência de auditoria.", en: "Export a monthly report from a Kibana dashboard as audit evidence.", validationPt: "PDF/CSV guardado como evidência no dossiê do laboratório.", validationEn: "PDF/CSV stored as evidence in the lab dossier." },
    ],
  },
];

/** Deck de estudo específico do separador Elastic (complementa o deck SIEM). */
export const ELASTIC_FLASHCARDS: Flashcard[] = [
  { frontPt: "Que portas usa a stack Elastic?", frontEn: "Which ports does the Elastic stack use?", backPt: "9200/TCP (API Elasticsearch), 9300/TCP (transporte entre nós), 5601/TCP (Kibana) e 8220/TCP (Fleet Server).", backEn: "9200/TCP (Elasticsearch API), 9300/TCP (node transport), 5601/TCP (Kibana) and 8220/TCP (Fleet Server)." },
  { frontPt: "O que é o ECS?", frontEn: "What is ECS?", backPt: "Elastic Common Schema — nomenclatura comum de campos (source.ip, event.category, host.name) que permite correlacionar fontes diferentes.", backEn: "Elastic Common Schema — a common field naming convention (source.ip, event.category, host.name) that lets you correlate different sources." },
  { frontPt: "O que é um data stream?", frontEn: "What is a data stream?", backPt: "Abstração append-only sobre índices rotativos, nomeada logs-<dataset>-<namespace> e gerida por ILM.", backEn: "An append-only abstraction over rolling indices, named logs-<dataset>-<namespace> and managed by ILM." },
  { frontPt: "Para que serve o ILM?", frontEn: "What is ILM for?", backPt: "Index Lifecycle Management: move os índices entre hot/warm/cold e apaga-os no fim da retenção definida.", backEn: "Index Lifecycle Management: moves indices through hot/warm/cold and deletes them at the end of retention." },
  { frontPt: "Diferença entre KQL e EQL?", frontEn: "Difference between KQL and EQL?", backPt: "KQL filtra documentos individuais; EQL expressa sequências ordenadas de eventos e relações pai-filho de processos.", backEn: "KQL filters individual documents; EQL expresses ordered event sequences and parent-child process relationships." },
  { frontPt: "Onde ficam os alertas de segurança?", frontEn: "Where are security alerts stored?", backPt: "No índice de sistema .alerts-security.alerts-<space>, criado pelo Detection Engine.", backEn: "In the system index .alerts-security.alerts-<space>, written by the Detection Engine." },
  { frontPt: "O que faz o Fleet Server?", frontEn: "What does Fleet Server do?", backPt: "Gere centralmente políticas, integrações e atualizações dos Elastic Agents, na porta 8220/TCP.", backEn: "Centrally manages Elastic Agent policies, integrations and upgrades, on port 8220/TCP." },
  { frontPt: "Como silenciar um falso positivo sem perder a regra?", frontEn: "How to silence a false positive without losing the rule?", backPt: "Adicionar uma exceção da regra (ou value list) em vez de editar/desativar a regra pré-construída.", backEn: "Add a rule exception (or value list) instead of editing/disabling the prebuilt rule." },
  { frontPt: "O que é o Elastic Defend?", frontEn: "What is Elastic Defend?", backPt: "A integração EDR do Elastic Agent: telemetria de processos e rede, prevenção de malware e isolamento de host.", backEn: "The Elastic Agent EDR integration: process and network telemetry, malware prevention and host isolation." },
  { frontPt: "O que faz uma regra threshold?", frontEn: "What does a threshold rule do?", backPt: "Dispara quando N eventos agrupados por um campo (ex.: source.ip) excedem o limite no intervalo definido.", backEn: "Fires when N events grouped by a field (e.g. source.ip) exceed the limit within the interval." },
  { frontPt: "Para que serve o indicator match?", frontEn: "What is indicator match for?", backPt: "Cruzar os teus eventos com feeds de IoC (MISP, AbuseCH) e alertar em correspondências.", backEn: "Correlate your events with IoC feeds (MISP, AbuseCH) and alert on matches." },
  { frontPt: "Que watermark de disco torna os índices read-only?", frontEn: "Which disk watermark flips indices to read-only?", backPt: "O flood-stage a 95%; o high watermark a 90% impede novas alocações e o low a 85% avisa.", backEn: "Flood-stage at 95%; the high watermark at 90% stops new allocations and low at 85% warns." },
];

export const ELASTIC_QUIZ: QuizQuestion[] = [
  { questionPt: "Que componente corre as regras de deteção?", questionEn: "Which component runs the detection rules?", options: [{ pt: "Detection Engine (Kibana)", en: "Detection Engine (Kibana)" }, { pt: "Elasticsearch", en: "Elasticsearch" }, { pt: "Fleet Server", en: "Fleet Server" }, { pt: "Logstash", en: "Logstash" }], correctIndex: 0, explanationPt: "O Detection Engine, parte do Kibana Security, agenda as regras e escreve os alertas.", explanationEn: "The Detection Engine, part of Kibana Security, schedules rules and writes alerts." },
  { questionPt: "Qual porta serve a API do Elasticsearch?", questionEn: "Which port serves the Elasticsearch API?", options: [{ pt: "9200/TCP", en: "9200/TCP" }, { pt: "5601/TCP", en: "5601/TCP" }, { pt: "8220/TCP", en: "8220/TCP" }, { pt: "9300/TCP", en: "9300/TCP" }], correctIndex: 0, explanationPt: "9200 é a API REST; 9300 é o transporte entre nós e 5601 é o Kibana.", explanationEn: "9200 is the REST API; 9300 is inter-node transport and 5601 is Kibana." },
  { questionPt: "Que tipo de regra deteta uma sequência processo-pai → processo-filho?", questionEn: "Which rule type detects a parent → child process sequence?", options: [{ pt: "EQL", en: "EQL" }, { pt: "Threshold", en: "Threshold" }, { pt: "Custom query", en: "Custom query" }, { pt: "Indicator match", en: "Indicator match" }], correctIndex: 0, explanationPt: "Só o EQL expressa ordem e relação entre eventos com sequence by.", explanationEn: "Only EQL expresses ordering and event relationships with sequence by." },
  { questionPt: "Onde é escrito um alerta de segurança?", questionEn: "Where is a security alert written?", options: [{ pt: ".alerts-security.alerts-*", en: ".alerts-security.alerts-*" }, { pt: "logs-system.syslog-*", en: "logs-system.syslog-*" }, { pt: "metrics-*", en: "metrics-*" }, { pt: ".kibana", en: ".kibana" }], correctIndex: 0, explanationPt: "O Detection Engine escreve no índice de sistema de alertas do espaço Kibana.", explanationEn: "The Detection Engine writes to the Kibana space's system alerts index." },
  { questionPt: "Qual a forma correta de tratar um falso positivo numa regra pré-construída?", questionEn: "What is the correct way to handle a false positive in a prebuilt rule?", options: [{ pt: "Adicionar uma exceção à regra", en: "Add a rule exception" }, { pt: "Editar a query da regra", en: "Edit the rule query" }, { pt: "Desativar a regra", en: "Disable the rule" }, { pt: "Apagar o índice de origem", en: "Delete the source index" }], correctIndex: 0, explanationPt: "As regras pré-construídas são atualizadas pela Elastic e edições são perdidas; exceções persistem.", explanationEn: "Prebuilt rules are updated by Elastic and edits are lost; exceptions persist." },
  { questionPt: "O que normaliza os campos no momento da ingestão?", questionEn: "What normalises fields at ingest time?", options: [{ pt: "Ingest pipeline (grok, dissect, geoip)", en: "Ingest pipeline (grok, dissect, geoip)" }, { pt: "ILM", en: "ILM" }, { pt: "Fleet", en: "Fleet" }, { pt: "Timelines", en: "Timelines" }], correctIndex: 0, explanationPt: "Os processadores do ingest pipeline convertem o evento bruto em campos ECS.", explanationEn: "Ingest pipeline processors turn the raw event into ECS fields." },
  { questionPt: "Que política controla a retenção dos data streams?", questionEn: "Which policy controls data stream retention?", options: [{ pt: "ILM", en: "ILM" }, { pt: "SLM", en: "SLM" }, { pt: "RBAC", en: "RBAC" }, { pt: "CCR", en: "CCR" }], correctIndex: 0, explanationPt: "ILM gere hot/warm/cold/delete; SLM é para snapshots.", explanationEn: "ILM manages hot/warm/cold/delete; SLM is for snapshots." },
  { questionPt: "No laboratório, que VLAN aloja a stack Elastic?", questionEn: "In the lab, which VLAN hosts the Elastic stack?", options: [{ pt: "VLAN 10 (SERVERS)", en: "VLAN 10 (SERVERS)" }, { pt: "VLAN 99 (RANGE)", en: "VLAN 99 (RANGE)" }, { pt: "VLAN 30 (WORKSTATIONS)", en: "VLAN 30 (WORKSTATIONS)" }, { pt: "VLAN 40 (STORAGE)", en: "VLAN 40 (STORAGE)" }], correctIndex: 0, explanationPt: "A VLAN 10 é a de servidores; o Kibana é acessível apenas das VLANs 5 e 90.", explanationEn: "VLAN 10 hosts servers; Kibana is reachable only from VLANs 5 and 90." },
  { questionPt: "Que integração dá capacidades EDR ao Elastic Agent?", questionEn: "Which integration gives the Elastic Agent EDR capabilities?", options: [{ pt: "Elastic Defend", en: "Elastic Defend" }, { pt: "System", en: "System" }, { pt: "Custom Logs", en: "Custom Logs" }, { pt: "Network Packet Capture", en: "Network Packet Capture" }], correctIndex: 0, explanationPt: "O Elastic Defend adiciona prevenção de malware, telemetria detalhada e isolamento de host.", explanationEn: "Elastic Defend adds malware prevention, detailed telemetry and host isolation." },
  { questionPt: "Antes de criar uma regra, onde deves validar a query?", questionEn: "Before creating a rule, where should you validate the query?", options: [{ pt: "Discover", en: "Discover" }, { pt: "Fleet", en: "Fleet" }, { pt: "Stack Monitoring", en: "Stack Monitoring" }, { pt: "Index Management", en: "Index Management" }], correctIndex: 0, explanationPt: "O Discover mostra se a KQL devolve os documentos esperados no intervalo escolhido.", explanationEn: "Discover shows whether the KQL returns the expected documents for the chosen window." },
];
