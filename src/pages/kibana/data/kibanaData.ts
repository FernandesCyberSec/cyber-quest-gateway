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
  { id: "kb-port", front: "Porta por omissão do Kibana?", back: "5601/TCP; fala com o Elasticsearch em 9200." },
  { id: "kb-kql", front: "O que é KQL?", back: "Kibana Query Language: filtros por campo (campo: valor, and/or/not, wildcards, CIDR)." },
  { id: "kb-dv", front: "Para que serve um data view?", back: "Define os índices/data streams e o campo temporal que o Kibana consulta." },
  { id: "kb-lens", front: "O que é o Lens?", back: "Editor drag-and-drop de visualizações para dashboards." },
  { id: "kb-spaces", front: "Para que servem os Spaces?", back: "Separar dashboards, data views e regras por equipa, com RBAC por feature." },
  { id: "kb-eso", front: "Porque definir xpack.encryptedSavedObjects.encryptionKey?", back: "Sem ela, regras de alerta e connectors não funcionam e objetos encriptados perdem-se ao reiniciar." },
  { id: "kb-conn", front: "O que é um connector?", back: "Destino de ações de alerta: e-mail, webhook, Slack, ServiceNow, etc." },
  { id: "kb-ndjson", front: "Formato de exportação de saved objects?", back: ".ndjson (um objeto JSON por linha)." },
  { id: "kb-session", front: "Que definições limitam sessões?", back: "xpack.security.session.idleTimeout e lifespan." },
  { id: "kb-discover", front: "Para que serve o Discover?", back: "Pesquisar e inspecionar documentos brutos num intervalo temporal." },
];

export const KIBANA_QUIZ: QuizQuestion[] = [
  { id: "kq1", question: "Qual é a porta por omissão do Kibana?", options: ["9200", "5601", "8220", "443"], correctIndex: 1, explanation: "O Kibana escuta em 5601; 9200 é o Elasticsearch e 8220 o Fleet Server." },
  { id: "kq2", question: "Que KQL devolve falhas de autenticação da VLAN 30?", options: ["event.outcome = failure", "event.outcome: \"failure\" and source.ip: 10.10.30.0/24", "SELECT * WHERE failure", "outcome:failure | vlan30"], correctIndex: 1, explanation: "KQL usa campo: valor e aceita CIDR em campos IP." },
  { id: "kq3", question: "Sem data view, o que acontece no Discover?", options: ["Mostra todos os índices", "Não há dados para consultar", "Cria-se um automaticamente sempre", "Usa SQL"], correctIndex: 1, explanation: "O data view indica ao Kibana que índices e campo temporal usar." },
  { id: "kq4", question: "O que separa objetos por equipa?", options: ["Spaces", "Shards", "Pipelines", "ILM"], correctIndex: 0, explanation: "Spaces isolam dashboards, data views e regras, combinados com RBAC." },
  { id: "kq5", question: "Porque falham as regras de alerta logo após a instalação?", options: ["Falta a chave encryptedSavedObjects", "Falta o Logstash", "Porta 5601 fechada", "Falta o Suricata"], correctIndex: 0, explanation: "Alerting exige xpack.encryptedSavedObjects.encryptionKey." },
  { id: "kq6", question: "Como evitar spam de notificações numa regra?", options: ["Ação a cada execução", "Ação apenas em mudança de estado", "Desligar a regra", "Aumentar o heap"], correctIndex: 1, explanation: "'On status change' notifica só quando o alerta abre ou fecha." },
  { id: "kq7", question: "Que formato tem a exportação de saved objects?", options: [".csv", ".ndjson", ".xml", ".pdf"], correctIndex: 1, explanation: "Saved Objects → Export gera .ndjson." },
  { id: "kq8", question: "Que ferramenta cria visualizações drag-and-drop?", options: ["Lens", "Dev Tools", "Fleet", "Canvas Agent"], correctIndex: 0, explanation: "Lens é o editor recomendado de visualizações." },
  { id: "kq9", question: "Quem deve aceder ao Kibana no laboratório?", options: ["Todas as VLANs", "Só VLANs 5 e 90", "Só a VLAN 99", "A Internet"], correctIndex: 1, explanation: "Gestão (5) e SecOps (90); restante bloqueado no MikroTik." },
  { id: "kq10", question: "Qual o operador KQL para excluir valores?", options: ["!=", "not", "EXCEPT", "-"], correctIndex: 1, explanation: "not campo: valor exclui documentos." },
];
