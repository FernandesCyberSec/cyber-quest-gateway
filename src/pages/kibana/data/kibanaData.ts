// Kibana section data: architecture, install/hardening, Discover/KQL, Lens dashboards,
// alerting rules, lab checklist (VLAN 10) and a Kibana-specific study deck.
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

/** Componentes e vistas principais do Kibana. */
export const COMPONENTS: { name: string; port: string; pt: string; en: string }[] = [
  { name: "Kibana server", port: "5601/TCP (HTTPS)", pt: "Aplicação Node.js que serve a interface web e comunica com o Elasticsearch via REST (9200).", en: "Node.js application serving the web UI and talking to Elasticsearch over REST (9200)." },
  { name: "Discover", port: "UI", pt: "Pesquisa de documentos em tempo real com KQL/Lucene, filtros e intervalo temporal.", en: "Real-time document search with KQL/Lucene, filters and time range." },
  { name: "Lens / Dashboards", port: "UI", pt: "Visualizações drag-and-drop agrupadas em dashboards partilháveis.", en: "Drag-and-drop visualisations grouped into shareable dashboards." },
  { name: "Data views", port: "UI", pt: "Definem que índices/data streams (ex.: logs-*) e que campo temporal o Kibana consulta.", en: "Define which indices/data streams (e.g. logs-*) and time field Kibana queries." },
  { name: "Spaces + RBAC", port: "UI", pt: "Separação de objetos por equipa (SOC, OT, Lab) com roles por feature.", en: "Object separation per team (SOC, OT, Lab) with per-feature roles." },
  { name: "Alerting / Connectors", port: "UI", pt: "Regras agendadas que disparam ações (e-mail, webhook, Slack, SOAR).", en: "Scheduled rules that trigger actions (email, webhook, Slack, SOAR)." },
];

export const INSTALL_BLOCKS: InstructionBlock[] = [
  {
    id: "install",
    titlePt: "Instalar o Kibana (VLAN 10)",
    titleEn: "Install Kibana (VLAN 10)",
    introPt: "Instalação por pacote no mesmo repositório Elastic 8.x, ligada ao Elasticsearch com token de enrolment.",
    introEn: "Package install from the Elastic 8.x repository, linked to Elasticsearch with an enrollment token.",
    code: `sudo apt install kibana
sudo /usr/share/elasticsearch/bin/elasticsearch-create-enrollment-token -s kibana
sudo /usr/share/kibana/bin/kibana-setup --enrollment-token <TOKEN>
sudo systemctl enable --now kibana`,
    stepsPt: [
      "Em /etc/kibana/kibana.yml define server.host: 10.10.10.30 e server.publicBaseUrl.",
      "Gera o token de enrolment no Elasticsearch e corre kibana-setup.",
      "Arranca o serviço e confirma com journalctl -u kibana que fica 'available'.",
      "Abre https://10.10.10.30:5601 a partir da VLAN 5 e entra com um utilizador dedicado.",
    ],
    stepsEn: [
      "In /etc/kibana/kibana.yml set server.host: 10.10.10.30 and server.publicBaseUrl.",
      "Generate the enrollment token on Elasticsearch and run kibana-setup.",
      "Start the service and confirm with journalctl -u kibana that it reports 'available'.",
      "Open https://10.10.10.30:5601 from VLAN 5 and sign in with a dedicated user.",
    ],
  },
  {
    id: "harden",
    titlePt: "Hardening: TLS, chaves e sessões",
    titleEn: "Hardening: TLS, keys and sessions",
    introPt: "Sem estas definições, alertas e objetos encriptados falham e a sessão não expira.",
    introEn: "Without these settings, alerts and encrypted saved objects fail and sessions never expire.",
    code: `server.ssl.enabled: true
server.ssl.certificate: /etc/kibana/certs/kibana.crt
server.ssl.key: /etc/kibana/certs/kibana.key
xpack.encryptedSavedObjects.encryptionKey: "<32+ caracteres>"
xpack.security.session.idleTimeout: "30m"
xpack.security.session.lifespan: "8h"`,
    stepsPt: [
      "Gera as três chaves com kibana-encryption-keys generate e guarda-as em cofre.",
      "Ativa TLS no browser → Kibana com certificado da CA interna.",
      "Define idleTimeout e lifespan para limitar sessões abandonadas.",
      "Restringe a porta 5601 às VLANs 5 (MGMT) e 90 (SECOPS) no MikroTik.",
    ],
    stepsEn: [
      "Generate the three keys with kibana-encryption-keys generate and store them in a vault.",
      "Enable browser → Kibana TLS using the internal CA certificate.",
      "Set idleTimeout and lifespan to limit abandoned sessions.",
      "Restrict port 5601 to VLANs 5 (MGMT) and 90 (SECOPS) on the MikroTik.",
    ],
  },
  {
    id: "dataview",
    titlePt: "Criar data views",
    titleEn: "Create data views",
    introPt: "Sem data view, o Discover e o Lens não veem dados.",
    introEn: "Without a data view, Discover and Lens see no data.",
    stepsPt: [
      "Stack Management → Data views → Create: logs-* com @timestamp.",
      "Cria data views separados para logs-suricata.* e .alerts-security.alerts-*.",
      "Adiciona runtime fields só quando o campo não existe no mapping.",
    ],
    stepsEn: [
      "Stack Management → Data views → Create: logs-* with @timestamp.",
      "Create separate data views for logs-suricata.* and .alerts-security.alerts-*.",
      "Add runtime fields only when the field is missing from the mapping.",
    ],
  },
];

export const DASHBOARDS: { name: string; pt: string; en: string; readPt: string; readEn: string }[] = [
  { name: "SOC Overview", pt: "Volume de eventos por VLAN, top alertas e agentes offline.", en: "Event volume per VLAN, top alerts and offline agents.", readPt: "Picos fora do padrão diário merecem triagem.", readEn: "Spikes outside the daily pattern deserve triage." },
  { name: "Autenticação", pt: "Falhas por source.ip e user.name (system.auth, Windows 4625).", en: "Failures by source.ip and user.name (system.auth, Windows 4625).", readPt: "Muitas falhas de um IP = brute force; muitos utilizadores = spraying.", readEn: "Many failures from one IP = brute force; many users = spraying." },
  { name: "Suricata IDS", pt: "Assinaturas, categorias e fluxos por VLAN.", en: "Signatures, categories and flows per VLAN.", readPt: "Alertas ET POLICY são ruído; ET EXPLOIT exige ação.", readEn: "ET POLICY alerts are noise; ET EXPLOIT needs action." },
  { name: "OT / Honeypot", pt: "Interações Modbus/S7 no Conpot da VLAN 50.", en: "Modbus/S7 interactions on the VLAN 50 Conpot.", readPt: "Qualquer interação é suspeita por definição.", readEn: "Any interaction is suspicious by definition." },
];

export const ALERT_FLOW: { step: string; pt: string; en: string }[] = [
  { step: "1", pt: "Query em Discover validada", en: "Query validated in Discover" },
  { step: "2", pt: "Regra criada em Stack Management → Rules", en: "Rule created in Stack Management → Rules" },
  { step: "3", pt: "Condição avaliada no schedule", en: "Condition evaluated on schedule" },
  { step: "4", pt: "Ação via connector (webhook/e-mail)", en: "Action through a connector (webhook/email)" },
  { step: "5", pt: "Triagem no dashboard e fecho do caso", en: "Triage on the dashboard and case closure" },
];

export const RULE_BLOCKS: InstructionBlock[] = [
  {
    id: "kql",
    titlePt: "KQL essencial",
    titleEn: "Essential KQL",
    introPt: "A Kibana Query Language filtra documentos por campo; é a base de pesquisas, dashboards e regras.",
    introEn: "Kibana Query Language filters documents by field; it underpins searches, dashboards and rules.",
    code: `event.outcome: "failure" and source.ip: 10.10.30.0/24
not user.name: ("svc_backup" or "svc_monitor")
process.name: powershell.exe and process.args: *enc*
destination.port >= 1024 and network.transport: tcp`,
    stepsPt: [
      "Usa campo: valor; aspas para frases exatas; * como wildcard.",
      "and/or/not combinam condições; parênteses agrupam.",
      "Intervalos CIDR funcionam diretamente em campos IP.",
      "Comparações numéricas com >, >=, <, <=.",
    ],
    stepsEn: [
      "Use field: value; quotes for exact phrases; * as wildcard.",
      "and/or/not combine conditions; parentheses group.",
      "CIDR ranges work directly on IP fields.",
      "Numeric comparisons with >, >=, <, <=.",
    ],
  },
  {
    id: "es-query-rule",
    titlePt: "Regra Elasticsearch query: brute force",
    titleEn: "Elasticsearch query rule: brute force",
    introPt: "Dispara quando um IP excede 8 falhas em 5 minutos.",
    introEn: "Fires when one IP exceeds 8 failures in 5 minutes.",
    code: `Rule type: Elasticsearch query (KQL)
Query: event.category: authentication and event.outcome: failure
Group by: source.ip · Threshold: count > 8
Time window: last 5 minutes · Check every: 1 minute
Action: webhook → SOAR (VLAN 90)`,
    stepsPt: [
      "Valida a query em Discover antes de criar a regra.",
      "Agrupa por source.ip para ter um alerta por atacante.",
      "Define a ação apenas 'on status change' para evitar spam.",
      "Testa com hydra a partir da VLAN 99 (atacante) e mede o MTTD.",
    ],
    stepsEn: [
      "Validate the query in Discover before creating the rule.",
      "Group by source.ip to get one alert per attacker.",
      "Set the action 'on status change' only to avoid spam.",
      "Test with hydra from VLAN 99 (attacker) and measure MTTD.",
    ],
  },
];

export type ChecklistItem = { id: string; pt: string; en: string; validationPt: string; validationEn: string };
export type ChecklistPhase = { id: string; titlePt: string; titleEn: string; items: ChecklistItem[] };

export const LAB_CHECKLIST: ChecklistPhase[] = [
  {
    id: "setup",
    titlePt: "Fase 1 — Instalação e acesso",
    titleEn: "Phase 1 — Install and access",
    items: [
      { id: "install", pt: "Instalar o Kibana e ligá-lo ao Elasticsearch por token.", en: "Install Kibana and link it to Elasticsearch with a token.", validationPt: "systemctl is-active kibana devolve active.", validationEn: "systemctl is-active kibana returns active." },
      { id: "tls", pt: "Ativar TLS e as chaves de encryptedSavedObjects.", en: "Enable TLS and the encryptedSavedObjects keys.", validationPt: "O browser mostra certificado válido da CA interna.", validationEn: "The browser shows a valid internal CA certificate." },
      { id: "fw", pt: "Restringir 5601 às VLANs 5 e 90.", en: "Restrict 5601 to VLANs 5 and 90.", validationPt: "Acesso falha a partir da VLAN 30.", validationEn: "Access fails from VLAN 30." },
    ],
  },
  {
    id: "rbac",
    titlePt: "Fase 2 — Spaces e RBAC",
    titleEn: "Phase 2 — Spaces and RBAC",
    items: [
      { id: "spaces", pt: "Criar spaces SOC, OT e Lab.", en: "Create SOC, OT and Lab spaces.", validationPt: "O seletor de spaces mostra os três.", validationEn: "The space selector shows all three." },
      { id: "analyst", pt: "Criar role de analista read-only.", en: "Create a read-only analyst role.", validationPt: "O analista não consegue editar dashboards.", validationEn: "The analyst cannot edit dashboards." },
    ],
  },
  {
    id: "content",
    titlePt: "Fase 3 — Data views, dashboards e regras",
    titleEn: "Phase 3 — Data views, dashboards and rules",
    items: [
      { id: "dv", pt: "Criar data views logs-*, logs-suricata.* e alertas.", en: "Create logs-*, logs-suricata.* and alerts data views.", validationPt: "Discover mostra eventos dos últimos 15 minutos.", validationEn: "Discover shows events from the last 15 minutes." },
      { id: "dash", pt: "Construir o dashboard SOC Overview em Lens.", en: "Build the SOC Overview dashboard in Lens.", validationPt: "Os painéis atualizam com o filtro de VLAN.", validationEn: "Panels refresh with the VLAN filter." },
      { id: "rule", pt: "Criar a regra de brute force com ação webhook.", en: "Create the brute-force rule with a webhook action.", validationPt: "Teste com hydra gera alerta e chamada ao SOAR.", validationEn: "Hydra test raises an alert and a SOAR call." },
      { id: "export", pt: "Exportar dashboards (Saved Objects → Export) para backup.", en: "Export dashboards (Saved Objects → Export) for backup.", validationPt: "Ficheiro .ndjson importa noutro space sem erros.", validationEn: "The .ndjson file imports into another space without errors." },
    ],
  },
];

export const KIBANA_FLASHCARDS: Flashcard[] = [
  { frontPt: "Porta por omissão do Kibana?", frontEn: "Kibana default port?", backPt: "5601/TCP; fala com o Elasticsearch em 9200.", backEn: "5601/TCP; talks to Elasticsearch on 9200." },
  { frontPt: "O que é KQL?", frontEn: "What is KQL?", backPt: "Kibana Query Language: filtros por campo (campo: valor, and/or/not, wildcards, CIDR).", backEn: "Kibana Query Language: field filters (field: value, and/or/not, wildcards, CIDR)." },
  { frontPt: "Para que serve um data view?", frontEn: "What is a data view for?", backPt: "Define os índices/data streams e o campo temporal que o Kibana consulta.", backEn: "Defines the indices/data streams and time field Kibana queries." },
  { frontPt: "O que é o Lens?", frontEn: "What is Lens?", backPt: "Editor drag-and-drop de visualizações para dashboards.", backEn: "Drag-and-drop visualisation editor for dashboards." },
  { frontPt: "Para que servem os Spaces?", frontEn: "What are Spaces for?", backPt: "Separar dashboards, data views e regras por equipa, com RBAC por feature.", backEn: "Separating dashboards, data views and rules per team, with per-feature RBAC." },
  { frontPt: "Porque definir xpack.encryptedSavedObjects.encryptionKey?", frontEn: "Why set xpack.encryptedSavedObjects.encryptionKey?", backPt: "Sem ela, regras de alerta e connectors não funcionam.", backEn: "Without it, alerting rules and connectors do not work." },
  { frontPt: "O que é um connector?", frontEn: "What is a connector?", backPt: "Destino de ações de alerta: e-mail, webhook, Slack, ServiceNow.", backEn: "Alert action destination: email, webhook, Slack, ServiceNow." },
  { frontPt: "Formato de exportação de saved objects?", frontEn: "Saved objects export format?", backPt: ".ndjson (um objeto JSON por linha).", backEn: ".ndjson (one JSON object per line)." },
  { frontPt: "Que definições limitam sessões?", frontEn: "Which settings limit sessions?", backPt: "xpack.security.session.idleTimeout e lifespan.", backEn: "xpack.security.session.idleTimeout and lifespan." },
  { frontPt: "Para que serve o Discover?", frontEn: "What is Discover for?", backPt: "Pesquisar e inspecionar documentos brutos num intervalo temporal.", backEn: "Searching and inspecting raw documents within a time range." },
];

export const KIBANA_QUIZ: QuizQuestion[] = [
  { questionPt: "Qual é a porta por omissão do Kibana?", questionEn: "What is Kibana's default port?", options: [{ pt: "9200", en: "9200" }, { pt: "5601", en: "5601" }, { pt: "8220", en: "8220" }, { pt: "443", en: "443" }], correctIndex: 1, explanationPt: "5601 é o Kibana; 9200 o Elasticsearch; 8220 o Fleet.", explanationEn: "5601 is Kibana; 9200 Elasticsearch; 8220 Fleet." },
  { questionPt: "Que KQL devolve falhas da VLAN 30?", questionEn: "Which KQL returns VLAN 30 failures?", options: [{ pt: "event.outcome = failure", en: "event.outcome = failure" }, { pt: "event.outcome: \"failure\" and source.ip: 10.10.30.0/24", en: "event.outcome: \"failure\" and source.ip: 10.10.30.0/24" }, { pt: "SELECT * WHERE failure", en: "SELECT * WHERE failure" }, { pt: "outcome:failure | vlan30", en: "outcome:failure | vlan30" }], correctIndex: 1, explanationPt: "KQL usa campo: valor e aceita CIDR.", explanationEn: "KQL uses field: value and accepts CIDR." },
  { questionPt: "Sem data view, o que acontece no Discover?", questionEn: "Without a data view, what happens in Discover?", options: [{ pt: "Mostra todos os índices", en: "Shows every index" }, { pt: "Não há dados para consultar", en: "There is no data to query" }, { pt: "Usa SQL", en: "Uses SQL" }, { pt: "Apaga índices", en: "Deletes indices" }], correctIndex: 1, explanationPt: "O data view indica que índices usar.", explanationEn: "The data view tells Kibana which indices to use." },
  { questionPt: "O que separa objetos por equipa?", questionEn: "What separates objects per team?", options: [{ pt: "Spaces", en: "Spaces" }, { pt: "Shards", en: "Shards" }, { pt: "Pipelines", en: "Pipelines" }, { pt: "ILM", en: "ILM" }], correctIndex: 0, explanationPt: "Spaces isolam objetos, com RBAC.", explanationEn: "Spaces isolate objects, with RBAC." },
  { questionPt: "Porque falham as regras após instalar?", questionEn: "Why do rules fail after install?", options: [{ pt: "Falta a chave encryptedSavedObjects", en: "Missing encryptedSavedObjects key" }, { pt: "Falta o Logstash", en: "Missing Logstash" }, { pt: "Porta 5601 fechada", en: "Port 5601 closed" }, { pt: "Falta o Suricata", en: "Missing Suricata" }], correctIndex: 0, explanationPt: "Alerting exige essa chave.", explanationEn: "Alerting requires that key." },
  { questionPt: "Como evitar spam de notificações?", questionEn: "How to avoid notification spam?", options: [{ pt: "Ação a cada execução", en: "Action on every run" }, { pt: "Ação só em mudança de estado", en: "Action on status change only" }, { pt: "Desligar a regra", en: "Disable the rule" }, { pt: "Aumentar o heap", en: "Increase heap" }], correctIndex: 1, explanationPt: "Notifica só quando o alerta abre/fecha.", explanationEn: "Notifies only when the alert opens/closes." },
  { questionPt: "Formato da exportação de saved objects?", questionEn: "Saved objects export format?", options: [{ pt: ".csv", en: ".csv" }, { pt: ".ndjson", en: ".ndjson" }, { pt: ".xml", en: ".xml" }, { pt: ".pdf", en: ".pdf" }], correctIndex: 1, explanationPt: "Saved Objects → Export gera .ndjson.", explanationEn: "Saved Objects \u2192 Export produces .ndjson." },
  { questionPt: "Que ferramenta cria visualizações drag-and-drop?", questionEn: "Which tool builds drag-and-drop visualisations?", options: [{ pt: "Lens", en: "Lens" }, { pt: "Dev Tools", en: "Dev Tools" }, { pt: "Fleet", en: "Fleet" }, { pt: "Ingest pipelines", en: "Ingest pipelines" }], correctIndex: 0, explanationPt: "Lens é o editor recomendado.", explanationEn: "Lens is the recommended editor." },
  { questionPt: "Quem acede ao Kibana no laboratório?", questionEn: "Who reaches Kibana in the lab?", options: [{ pt: "Todas as VLANs", en: "All VLANs" }, { pt: "Só VLANs 5 e 90", en: "Only VLANs 5 and 90" }, { pt: "Só a VLAN 99", en: "Only VLAN 99" }, { pt: "A Internet", en: "The Internet" }], correctIndex: 1, explanationPt: "Gestão e SecOps; o resto é bloqueado no MikroTik.", explanationEn: "Management and SecOps; the rest is blocked on the MikroTik." },
  { questionPt: "Operador KQL para excluir valores?", questionEn: "KQL operator to exclude values?", options: [{ pt: "!=", en: "!=" }, { pt: "not", en: "not" }, { pt: "EXCEPT", en: "EXCEPT" }, { pt: "-", en: "-" }], correctIndex: 1, explanationPt: "not campo: valor exclui documentos.", explanationEn: "not field: value excludes documents." },
];
