// Wazuh section data: install instructions, alert flow, dashboards, rule authoring,
// lab integration checklist (VLAN 10 + agents) and a Wazuh-specific study deck.
import type { Flashcard } from "@/components/FlashcardDeck";
import type { QuizQuestion } from "@/components/QuizCard";

export type Bilingual = { pt: string; en: string };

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

/** Componentes da stack Wazuh. */
export const COMPONENTS: { name: string; port: string; pt: string; en: string }[] = [
  { name: "Wazuh Manager", port: "1514/TCP (agentes), 1515/TCP (enrollment)", pt: "Recebe eventos dos agentes, corre decoders e regras, gera alertas e dispara Active Response.", en: "Receives agent events, runs decoders and rules, generates alerts and triggers Active Response." },
  { name: "Wazuh Indexer", port: "9200/TCP", pt: "Armazena e indexa alertas (fork do OpenSearch). Índices wazuh-alerts-* e wazuh-archives-*.", en: "Stores and indexes alerts (OpenSearch fork). Indices wazuh-alerts-* and wazuh-archives-*." },
  { name: "Wazuh Dashboard", port: "443/TCP", pt: "Interface web (OpenSearch Dashboards) com Threat Hunting, FIM, SCA, Vulnerabilities e MITRE ATT&CK.", en: "Web UI (OpenSearch Dashboards) with Threat Hunting, FIM, SCA, Vulnerabilities and MITRE ATT&CK." },
  { name: "Wazuh API", port: "55000/TCP", pt: "API REST para gestão de agentes, grupos, regras e estado do cluster — usada por automações e SOAR.", en: "REST API for agents, groups, rules and cluster state — used by automations and SOAR." },
  { name: "Wazuh Agent", port: "saída 1514/1515", pt: "Instalado nos endpoints: logcollector, syscheck (FIM), rootcheck, SCA, vulnerability detector e Active Response.", en: "Installed on endpoints: logcollector, syscheck (FIM), rootcheck, SCA, vulnerability detector and Active Response." },
];

/** Instalação e configuração base. */
export const INSTALL_BLOCKS: InstructionBlock[] = [
  {
    id: "aio",
    titlePt: "Instalação all-in-one (servidor na VLAN 10)",
    titleEn: "All-in-one install (server on VLAN 10)",
    introPt: "Instala manager + indexer + dashboard numa só VM da VLAN 10 (SERVERS). Recomenda-se 4 vCPU / 8 GB RAM / 100 GB disco para um laboratório com até 50 agentes.",
    introEn: "Installs manager + indexer + dashboard on a single VLAN 10 (SERVERS) VM. 4 vCPU / 8 GB RAM / 100 GB disk is enough for a lab with up to 50 agents.",
    code: `curl -sO https://packages.wazuh.com/4.x/wazuh-install.sh
sudo bash ./wazuh-install.sh -a -i
sudo tar -xvf wazuh-install-files.tar   # credenciais admin geradas
sudo systemctl status wazuh-manager wazuh-indexer wazuh-dashboard`,
    stepsPt: [
      "Provisiona a VM na VLAN 10 com IP fixo (ex.: 10.10.10.20/24) e DNS interno wazuh.lab.local.",
      "Sincroniza o relógio com NTP — timestamps desalinhados partem a correlação de eventos.",
      "Corre o instalador com -a (all-in-one) e -i (ignora verificação de recursos apenas em laboratório).",
      "Extrai wazuh-install-files.tar para obter a password do utilizador admin do dashboard.",
      "Confirma que os três serviços arrancam e que https://10.10.10.20 responde com o dashboard.",
      "Cria snapshot da VM antes de qualquer personalização de regras.",
    ],
    stepsEn: [
      "Provision the VM on VLAN 10 with a static IP (e.g. 10.10.10.20/24) and internal DNS wazuh.lab.local.",
      "Sync the clock with NTP — skewed timestamps break event correlation.",
      "Run the installer with -a (all-in-one) and -i (skip resource checks, lab only).",
      "Extract wazuh-install-files.tar to get the dashboard admin password.",
      "Confirm the three services start and https://10.10.10.20 serves the dashboard.",
      "Snapshot the VM before customising any rules.",
    ],
  },
  {
    id: "agent-linux",
    titlePt: "Agente Linux (Ubuntu/Debian)",
    titleEn: "Linux agent (Ubuntu/Debian)",
    introPt: "O agente liga-se ao manager pela porta 1514/TCP e regista-se automaticamente por 1515/TCP com uma password de enrollment.",
    introEn: "The agent connects to the manager on 1514/TCP and enrolls automatically over 1515/TCP with an enrollment password.",
    code: `curl -sO https://packages.wazuh.com/4.x/apt/pool/main/w/wazuh-agent/wazuh-agent_4.x.deb
sudo WAZUH_MANAGER='10.10.10.20' WAZUH_AGENT_GROUP='linux-servers' \\
  WAZUH_AGENT_NAME="$(hostname)" dpkg -i ./wazuh-agent_4.x.deb
sudo systemctl enable --now wazuh-agent
sudo /var/ossec/bin/agent_control -l`,
    stepsPt: [
      "Abre no MikroTik o fluxo VLAN origem → VLAN 10 nas portas 1514/1515 TCP (apenas para o IP do manager).",
      "Instala o pacote definindo WAZUH_MANAGER, WAZUH_AGENT_NAME e o grupo correto.",
      "Ativa o serviço e confirma o estado Active no manager com agent_control -l.",
      "Valida o envio de logs: tail -f /var/ossec/logs/ossec.log no agente.",
      "No dashboard, confirma que o agente aparece em Agents com o último keep-alive < 60 s.",
    ],
    stepsEn: [
      "On the MikroTik allow source VLAN → VLAN 10 on TCP 1514/1515 (manager IP only).",
      "Install the package setting WAZUH_MANAGER, WAZUH_AGENT_NAME and the right group.",
      "Enable the service and confirm Active state on the manager with agent_control -l.",
      "Validate log shipping: tail -f /var/ossec/logs/ossec.log on the agent.",
      "In the dashboard, confirm the agent shows in Agents with last keep-alive < 60 s.",
    ],
  },
  {
    id: "agent-windows",
    titlePt: "Agente Windows (workstations VLAN 30)",
    titleEn: "Windows agent (VLAN 30 workstations)",
    introPt: "Em Windows o agente recolhe os canais de Eventos (Security, System, Sysmon) — instala o Sysmon com uma configuração endurecida antes do agente.",
    introEn: "On Windows the agent collects Event channels (Security, System, Sysmon) — install Sysmon with a hardened config before the agent.",
    code: `msiexec /i wazuh-agent-4.x.msi /q ^
  WAZUH_MANAGER="10.10.10.20" WAZUH_AGENT_GROUP="windows-ws" ^
  WAZUH_AGENT_NAME="%COMPUTERNAME%"
NET START WazuhSvc`,
    stepsPt: [
      "Instala o Sysmon com uma config de referência (ex.: SwiftOnSecurity) para gerar eventos ricos de processo e rede.",
      "Instala o MSI em modo silencioso com o manager, o nome e o grupo definidos.",
      "Adiciona no ossec.conf do grupo a leitura do canal Microsoft-Windows-Sysmon/Operational.",
      "Reinicia o serviço WazuhSvc e verifica o registo do agente no dashboard.",
      "Testa com um evento benigno (falha de logon 4625) e confirma o alerta na Threat Hunting.",
    ],
    stepsEn: [
      "Install Sysmon with a reference config (e.g. SwiftOnSecurity) for rich process/network events.",
      "Install the MSI silently with manager, name and group set.",
      "Add the Microsoft-Windows-Sysmon/Operational channel to the group ossec.conf.",
      "Restart the WazuhSvc service and check agent registration in the dashboard.",
      "Test with a benign event (failed logon 4625) and confirm the alert in Threat Hunting.",
    ],
  },
  {
    id: "syslog",
    titlePt: "Ingestão syslog de rede (MikroTik, switches, NAS)",
    titleEn: "Network syslog ingestion (MikroTik, switches, NAS)",
    introPt: "Equipamentos sem agente enviam syslog para o manager. Restringe o allowed-ips às sub-redes do laboratório.",
    introEn: "Agentless devices ship syslog to the manager. Restrict allowed-ips to the lab subnets.",
    code: `<!-- /var/ossec/etc/ossec.conf -->
<remote>
  <connection>syslog</connection>
  <port>514</port>
  <protocol>udp</protocol>
  <allowed-ips>10.10.5.0/24</allowed-ips>
  <allowed-ips>10.10.40.0/24</allowed-ips>
</remote>`,
    stepsPt: [
      "Ativa o bloco <remote> de syslog e reinicia o wazuh-manager.",
      "No MikroTik: /system logging action add name=wazuh target=remote remote=10.10.10.20 remote-port=514.",
      "Envia um evento de teste com logger -n 10.10.10.20 -P 514 'teste wazuh'.",
      "Confirma a chegada em /var/ossec/logs/archives/archives.log (ativa logall se necessário).",
      "Cria um decoder local se o formato do fabricante não for reconhecido.",
    ],
    stepsEn: [
      "Enable the syslog <remote> block and restart wazuh-manager.",
      "On MikroTik: /system logging action add name=wazuh target=remote remote=10.10.10.20 remote-port=514.",
      "Send a test event with logger -n 10.10.10.20 -P 514 'wazuh test'.",
      "Confirm arrival in /var/ossec/logs/archives/archives.log (enable logall if needed).",
      "Write a local decoder if the vendor format is not recognised.",
    ],
  },
];

/** Dashboards nativos e o que ler em cada um. */
export const DASHBOARDS: { name: string; pt: string; en: string; readPt: string; readEn: string }[] = [
  { name: "Security Events / Threat Hunting", pt: "Fluxo cronológico de todos os alertas com filtros por agente, nível e rule.id.", en: "Chronological stream of all alerts filtered by agent, level and rule.id.", readPt: "Começa por rule.level >= 10 e agrupa por rule.description para ver picos anómalos.", readEn: "Start at rule.level >= 10 and group by rule.description to spot anomalous spikes." },
  { name: "Integrity Monitoring (FIM)", pt: "Alterações a ficheiros e registos monitorizados por syscheck.", en: "Changes to files and registry keys monitored by syscheck.", readPt: "Alterações em /etc, /bin ou Run keys fora de janela de manutenção são sinal de comprometimento.", readEn: "Changes in /etc, /bin or Run keys outside maintenance windows signal compromise." },
  { name: "Vulnerability Detection", pt: "Correlação do inventário de pacotes com feeds CVE/NVD.", en: "Correlates the package inventory with CVE/NVD feeds.", readPt: "Filtra por severidade Critical + KEV e alimenta o SLA de patching do ITSM Center.", readEn: "Filter by Critical severity + KEV and feed the ITSM Center patching SLA." },
  { name: "SCA — Security Configuration Assessment", pt: "Avaliação contínua contra políticas CIS Benchmark.", en: "Continuous assessment against CIS Benchmark policies.", readPt: "Usa o score por política e trata os checks failed como itens de plano de remediação.", readEn: "Use the per-policy score and treat failed checks as remediation backlog." },
  { name: "MITRE ATT&CK", pt: "Alertas mapeados a táticas e técnicas ATT&CK.", en: "Alerts mapped to ATT&CK tactics and techniques.", readPt: "Mede cobertura por tática — lacunas indicam fontes de log em falta.", readEn: "Measure coverage per tactic — gaps indicate missing log sources." },
  { name: "Regulatory Compliance", pt: "Vistas por PCI DSS, GDPR, HIPAA, NIST 800-53 e TSC.", en: "Views for PCI DSS, GDPR, HIPAA, NIST 800-53 and TSC.", readPt: "Exporta como evidência de auditoria e cruza com os controlos NIS2 Art. 21.", readEn: "Export as audit evidence and cross-map with NIS2 Art. 21 controls." },
];

/** Fluxo de um alerta, ponta a ponta. */
export const ALERT_FLOW: { step: string; pt: string; en: string }[] = [
  { step: "1. Recolha", pt: "O agente (logcollector/syscheck) ou o syslog remoto entrega o evento bruto ao manager.", en: "The agent (logcollector/syscheck) or remote syslog delivers the raw event to the manager." },
  { step: "2. Pré-decoding", pt: "Extração de timestamp, hostname e programa do cabeçalho do evento.", en: "Extracts timestamp, hostname and program from the event header." },
  { step: "3. Decoding", pt: "O decoder normaliza o corpo em campos (srcip, dstuser, url…). Sem decoder não há campos para as regras.", en: "The decoder normalises the body into fields (srcip, dstuser, url…). No decoder means no fields for rules." },
  { step: "4. Avaliação de regras", pt: "As regras são testadas por ordem de nível/if_sid; a primeira correspondência com maior especificidade vence.", en: "Rules are evaluated by level/if_sid ordering; the most specific match wins." },
  { step: "5. Nível e alerta", pt: "Se rule.level >= 3 (alerts_log) ou >= o limiar configurado, o alerta é escrito em alerts.json.", en: "If rule.level >= 3 (alerts_log) or above the configured threshold, the alert is written to alerts.json." },
  { step: "6. Indexação", pt: "Filebeat envia alerts.json para o indexer, índice wazuh-alerts-4.x-*.", en: "Filebeat ships alerts.json to the indexer, index wazuh-alerts-4.x-*." },
  { step: "7. Active Response / SOAR", pt: "Regras com <active-response> executam firewall-drop no agente ou chamam o motor SOAR (API MikroTik) para bloquear o IP.", en: "Rules with <active-response> run firewall-drop on the agent or call the SOAR engine (MikroTik API) to block the IP." },
  { step: "8. Triagem", pt: "O analista revê no dashboard, classifica falso positivo e ajusta regra/decoder ou cria exceção CDB.", en: "The analyst triages in the dashboard, marks false positives and tunes the rule/decoder or adds a CDB exception." },
];

/** Escrita e afinação de regras. */
export const RULE_BLOCKS: InstructionBlock[] = [
  {
    id: "levels",
    titlePt: "Níveis de severidade (0–15)",
    titleEn: "Severity levels (0–15)",
    introPt: "O nível define se há alerta, e-mail e Active Response. 0 = ignorado, 3–7 = informativo/baixo, 10–12 = ataque provável, 13–15 = crítico.",
    introEn: "The level decides alerting, e-mail and Active Response. 0 = ignored, 3–7 = informational/low, 10–12 = likely attack, 13–15 = critical.",
    stepsPt: [
      "Nível 0–2: eventos silenciados (usa para reduzir ruído sem apagar o log).",
      "Nível 3–7: eventos de sistema normais e falhas isoladas de autenticação.",
      "Nível 8–11: padrões suspeitos e correlações (múltiplas falhas, alterações FIM).",
      "Nível 12–15: comprometimento provável — dispara Active Response e notificação imediata.",
      "Alinha o nível com o SLA de IR do ITSM Center: 12+ = severidade Alta/Crítica.",
    ],
    stepsEn: [
      "Level 0–2: silenced events (use to cut noise without dropping the log).",
      "Level 3–7: normal system events and isolated authentication failures.",
      "Level 8–11: suspicious patterns and correlations (multiple failures, FIM changes).",
      "Level 12–15: likely compromise — triggers Active Response and immediate notification.",
      "Align levels with the ITSM Center IR SLA: 12+ = High/Critical severity.",
    ],
  },
  {
    id: "custom-rule",
    titlePt: "Regra personalizada em local_rules.xml",
    titleEn: "Custom rule in local_rules.xml",
    introPt: "Regras próprias usam IDs a partir de 100000 para não colidirem com o ruleset oficial.",
    introEn: "Custom rules use IDs from 100000 upwards to avoid clashing with the official ruleset.",
    code: `<!-- /var/ossec/etc/rules/local_rules.xml -->
<group name="lab,ssh,">
  <rule id="100010" level="12" frequency="8" timeframe="120">
    <if_matched_sid>5710</if_matched_sid>
    <same_source_ip />
    <description>Brute force SSH: 8 tentativas em 120s do mesmo IP</description>
    <mitre><id>T1110</id></mitre>
    <group>authentication_failures,attack,</group>
  </rule>
</group>`,
    stepsPt: [
      "Identifica o rule.id base do evento no dashboard (campo rule.id) — aqui 5710 (SSH inválido).",
      "Cria a regra de correlação com frequency + timeframe e same_source_ip.",
      "Mapeia a técnica MITRE (T1110) para alimentar o dashboard ATT&CK.",
      "Valida com /var/ossec/bin/wazuh-logtest colando uma linha real de log.",
      "Reinicia o manager (systemctl restart wazuh-manager) e reproduz o ataque no Kali da VLAN 99.",
      "Confirma o alerta com nível 12 e, se configurado, o bloqueio de Active Response.",
    ],
    stepsEn: [
      "Find the base rule.id in the dashboard (rule.id field) — here 5710 (invalid SSH).",
      "Create the correlation rule with frequency + timeframe and same_source_ip.",
      "Map the MITRE technique (T1110) to feed the ATT&CK dashboard.",
      "Validate with /var/ossec/bin/wazuh-logtest pasting a real log line.",
      "Restart the manager (systemctl restart wazuh-manager) and replay the attack from Kali on VLAN 99.",
      "Confirm the level 12 alert and, if configured, the Active Response block.",
    ],
  },
  {
    id: "tuning",
    titlePt: "Afinação e falsos positivos",
    titleEn: "Tuning and false positives",
    introPt: "Nunca edites o ruleset oficial em /var/ossec/ruleset — sobrescreve em local_rules.xml ou usa <rule_exclude>.",
    introEn: "Never edit the official ruleset in /var/ossec/ruleset — override in local_rules.xml or use <rule_exclude>.",
    code: `<rule id="100050" level="0">
  <if_sid>5710</if_sid>
  <srcip>10.10.90.15</srcip>
  <description>Scanner autorizado do SOC — silenciado</description>
</rule>`,
    stepsPt: [
      "Documenta cada exceção: origem, motivo, data e responsável.",
      "Prefere baixar o nível para 0 em vez de remover a regra — mantém o evento nos archives.",
      "Usa CDB lists para allowlists grandes (IPs, hashes, utilizadores de serviço).",
      "Revê as exceções trimestralmente — exceções esquecidas são pontos cegos.",
      "Mede o efeito com a KPI False Positive Rate do ITSM Center antes/depois.",
    ],
    stepsEn: [
      "Document every exception: source, reason, date and owner.",
      "Prefer dropping the level to 0 over deleting the rule — keeps the event in archives.",
      "Use CDB lists for large allowlists (IPs, hashes, service accounts).",
      "Review exceptions quarterly — forgotten exceptions become blind spots.",
      "Measure impact with the ITSM Center False Positive Rate KPI before/after.",
    ],
  },
  {
    id: "active-response",
    titlePt: "Active Response e integração SOAR",
    titleEn: "Active Response and SOAR integration",
    introPt: "O Active Response executa comandos no agente ou no manager quando uma regra dispara. No laboratório encadeia com a API do MikroTik para bloquear o IP na borda.",
    introEn: "Active Response runs commands on the agent or manager when a rule fires. In the lab it chains into the MikroTik API to block the IP at the edge.",
    code: `<command>
  <name>firewall-drop</name>
  <executable>firewall-drop</executable>
  <timeout_allowed>yes</timeout_allowed>
</command>
<active-response>
  <command>firewall-drop</command>
  <location>local</location>
  <rules_id>100010</rules_id>
  <timeout>600</timeout>
</active-response>`,
    stepsPt: [
      "Define o command e associa-o à regra por rules_id (ou rules_group).",
      "Usa timeout para bloqueio temporário e evitar auto-DoS por falso positivo.",
      "Confirma a execução em /var/ossec/logs/active-responses.log.",
      "Para bloqueio na borda, chama o webhook do motor SOAR (VLAN 98) que usa a API REST do MikroTik.",
      "Garante uma allowlist de gestão (VLAN 5) para nunca te bloqueares a ti próprio.",
    ],
    stepsEn: [
      "Define the command and bind it to the rule via rules_id (or rules_group).",
      "Use timeout for temporary blocks and avoid self-DoS from false positives.",
      "Check execution in /var/ossec/logs/active-responses.log.",
      "For edge blocking, call the SOAR engine webhook (VLAN 98) that drives the MikroTik REST API.",
      "Keep a management allowlist (VLAN 5) so you never lock yourself out.",
    ],
  },
];

/** Checklist guiada de integração no laboratório. */
export type ChecklistItem = {
  id: string;
  pt: string;
  en: string;
  validationPt: string;
  validationEn: string;
};
export type ChecklistPhase = {
  id: string;
  titlePt: string;
  titleEn: string;
  items: ChecklistItem[];
};

export const LAB_CHECKLIST: ChecklistPhase[] = [
  {
    id: "network",
    titlePt: "Fase 1 — Rede e VLAN 10",
    titleEn: "Phase 1 — Network and VLAN 10",
    items: [
      { id: "vlan10-ip", pt: "Reservar IP fixo na VLAN 10 (SERVERS) para o Wazuh Manager, ex.: 10.10.10.20/24.", en: "Reserve a static IP on VLAN 10 (SERVERS) for the Wazuh Manager, e.g. 10.10.10.20/24.", validationPt: "ping 10.10.10.20 a partir da VLAN 5 responde.", validationEn: "ping 10.10.10.20 from VLAN 5 replies." },
      { id: "fw-rules", pt: "Criar regras no MikroTik: VLANs 10/15/20/30/40 → VLAN 10 nas portas 1514/1515 TCP e 514 UDP.", en: "Create MikroTik rules: VLANs 10/15/20/30/40 → VLAN 10 on TCP 1514/1515 and UDP 514.", validationPt: "nc -vz 10.10.10.20 1514 devolve succeeded a partir de um endpoint.", validationEn: "nc -vz 10.10.10.20 1514 returns succeeded from an endpoint." },
      { id: "mgmt-only", pt: "Restringir o dashboard (443) e a API (55000) apenas à VLAN 5 (MGMT) e VLAN 90 (SECOPS).", en: "Restrict the dashboard (443) and API (55000) to VLAN 5 (MGMT) and VLAN 90 (SECOPS) only.", validationPt: "Acesso a https://10.10.10.20 falha a partir da VLAN 30.", validationEn: "https://10.10.10.20 is unreachable from VLAN 30." },
      { id: "ntp", pt: "Configurar NTP no manager e em todos os agentes.", en: "Configure NTP on the manager and every agent.", validationPt: "timedatectl mostra System clock synchronized: yes em todos os nós.", validationEn: "timedatectl shows System clock synchronized: yes on all nodes." },
    ],
  },
  {
    id: "server",
    titlePt: "Fase 2 — Servidor Wazuh",
    titleEn: "Phase 2 — Wazuh server",
    items: [
      { id: "install", pt: "Instalar a stack all-in-one e guardar as credenciais em cofre.", en: "Install the all-in-one stack and store credentials in a vault.", validationPt: "systemctl is-active wazuh-manager wazuh-indexer wazuh-dashboard devolve active nos três.", validationEn: "systemctl is-active wazuh-manager wazuh-indexer wazuh-dashboard returns active for all three." },
      { id: "enroll-pass", pt: "Definir password de enrollment em /var/ossec/etc/authd.pass e ativar o wazuh-authd com TLS.", en: "Set the enrollment password in /var/ossec/etc/authd.pass and enable wazuh-authd with TLS.", validationPt: "Um registo sem password é recusado nos logs do authd.", validationEn: "A password-less enrollment is refused in the authd logs." },
      { id: "retention", pt: "Definir retenção de índices (ISM) e alertar quando o disco passar 80%.", en: "Set index retention (ISM) and alert when disk exceeds 80%.", validationPt: "Política ISM visível em Index Management e alerta de disco testado.", validationEn: "ISM policy visible in Index Management and disk alert tested." },
      { id: "backup", pt: "Agendar backup de /var/ossec/etc e dos snapshots do indexer para o TrueNAS (VLAN 40).", en: "Schedule backup of /var/ossec/etc and indexer snapshots to TrueNAS (VLAN 40).", validationPt: "Restauro de teste de um snapshot concluído com sucesso.", validationEn: "Test restore of one snapshot completes successfully." },
    ],
  },
  {
    id: "agents",
    titlePt: "Fase 3 — Agentes",
    titleEn: "Phase 3 — Agents",
    items: [
      { id: "groups", pt: "Criar grupos: linux-servers, windows-ws, dmz, honeypot, storage.", en: "Create groups: linux-servers, windows-ws, dmz, honeypot, storage.", validationPt: "agent_groups -l lista os cinco grupos.", validationEn: "agent_groups -l lists all five groups." },
      { id: "linux-agents", pt: "Instalar agente nos servidores da VLAN 10 e no TrueNAS/jail da VLAN 40.", en: "Install the agent on VLAN 10 servers and the VLAN 40 TrueNAS/jail.", validationPt: "Todos os agentes em estado Active com keep-alive recente.", validationEn: "All agents in Active state with a recent keep-alive." },
      { id: "win-agents", pt: "Instalar agente + Sysmon nas workstations da VLAN 30 (incluindo a máquina alvo).", en: "Install agent + Sysmon on VLAN 30 workstations (including the target machine).", validationPt: "Eventos Sysmon EventID 1 visíveis na Threat Hunting.", validationEn: "Sysmon EventID 1 events visible in Threat Hunting." },
      { id: "honeypot", pt: "Ligar o honeypot Conpot/OpenPLC ao Wazuh por syslog, em grupo próprio e sem Active Response.", en: "Connect the Conpot/OpenPLC honeypot to Wazuh via syslog, in its own group and without Active Response.", validationPt: "Interação com o honeypot gera alerta etiquetado honeypot.", validationEn: "Honeypot interaction produces an alert tagged honeypot." },
      { id: "syslog-net", pt: "Enviar syslog do MikroTik e dos switches HP para o manager.", en: "Ship syslog from the MikroTik and HP switches to the manager.", validationPt: "Eventos de firewall visíveis filtrando por location=syslog.", validationEn: "Firewall events visible filtering by location=syslog." },
    ],
  },
  {
    id: "detection",
    titlePt: "Fase 4 — Deteção e validação",
    titleEn: "Phase 4 — Detection and validation",
    items: [
      { id: "fim", pt: "Ativar FIM em modo realtime para /etc, /bin, /usr/bin e Run keys do Windows.", en: "Enable realtime FIM for /etc, /bin, /usr/bin and Windows Run keys.", validationPt: "touch /etc/teste-fim gera alerta em segundos no dashboard FIM.", validationEn: "touch /etc/fim-test raises an alert within seconds on the FIM dashboard." },
      { id: "sca", pt: "Correr SCA com a política CIS aplicável a cada SO.", en: "Run SCA with the CIS policy matching each OS.", validationPt: "Score SCA por agente disponível e checks failed exportados.", validationEn: "Per-agent SCA score available and failed checks exported." },
      { id: "vuln", pt: "Ativar o vulnerability detector e sincronizar os feeds CVE.", en: "Enable the vulnerability detector and sync CVE feeds.", validationPt: "Dashboard de vulnerabilidades mostra CVEs por agente com severidade.", validationEn: "Vulnerability dashboard shows CVEs per agent with severity." },
      { id: "bruteforce", pt: "Testar brute force SSH a partir do Kali (VLAN 99) contra o alvo da VLAN 30.", en: "Test SSH brute force from Kali (VLAN 99) against the VLAN 30 target.", validationPt: "Regra 100010 dispara com nível 12 e MITRE T1110.", validationEn: "Rule 100010 fires at level 12 with MITRE T1110." },
      { id: "ar", pt: "Validar o Active Response com firewall-drop e timeout de 600 s.", en: "Validate Active Response with firewall-drop and a 600 s timeout.", validationPt: "IP atacante listado em active-responses.log e removido após o timeout.", validationEn: "Attacker IP listed in active-responses.log and removed after the timeout." },
      { id: "soar", pt: "Encadear o alerta crítico no motor SOAR (VLAN 98) para bloqueio na borda MikroTik.", en: "Chain the critical alert into the SOAR engine (VLAN 98) for MikroTik edge blocking.", validationPt: "Address-list do MikroTik recebe o IP em menos de 30 s.", validationEn: "MikroTik address-list receives the IP in under 30 s." },
    ],
  },
  {
    id: "ops",
    titlePt: "Fase 5 — Operação contínua",
    titleEn: "Phase 5 — Continuous operation",
    items: [
      { id: "mttd", pt: "Registar MTTD e MTTR de cada teste no Dashboard SOC do ITSM Center.", en: "Record MTTD and MTTR for each test in the ITSM Center SOC Dashboard.", validationPt: "Série temporal com pelo menos 4 medições registadas.", validationEn: "Time series with at least 4 recorded measurements." },
      { id: "fp", pt: "Rever falsos positivos semanalmente e documentar cada exceção.", en: "Review false positives weekly and document every exception.", validationPt: "Lista de exceções com data, motivo e responsável.", validationEn: "Exception list with date, reason and owner." },
      { id: "nis2", pt: "Mapear os alertas críticos aos prazos NIS2 (24h/72h/1 mês) do módulo de SLA.", en: "Map critical alerts to the NIS2 deadlines (24h/72h/1 month) in the SLA module.", validationPt: "Simulação de incidente produz as três datas-limite corretas.", validationEn: "Incident simulation produces the three correct deadlines." },
      { id: "report", pt: "Exportar um relatório mensal de conformidade a partir do dashboard Regulatory Compliance.", en: "Export a monthly compliance report from the Regulatory Compliance dashboard.", validationPt: "PDF/CSV guardado como evidência no dossiê do laboratório.", validationEn: "PDF/CSV stored as evidence in the lab dossier." },
    ],
  },
];

/** Deck de estudo específico do separador Wazuh (complementa o deck SIEM). */
export const WAZUH_FLASHCARDS: Flashcard[] = [
  { frontPt: "Que portas usa o agente Wazuh?", frontEn: "Which ports does the Wazuh agent use?", backPt: "1514/TCP para eventos e 1515/TCP para enrollment (registo) junto do manager.", backEn: "1514/TCP for events and 1515/TCP for enrollment with the manager." },
  { frontPt: "Onde ficam as regras personalizadas?", frontEn: "Where do custom rules live?", backPt: "/var/ossec/etc/rules/local_rules.xml, com IDs a partir de 100000.", backEn: "/var/ossec/etc/rules/local_rules.xml, with IDs from 100000 upwards." },
  { frontPt: "Para que serve o wazuh-logtest?", frontEn: "What is wazuh-logtest for?", backPt: "Testar decoders e regras colando uma linha de log real antes de reiniciar o manager.", backEn: "Test decoders and rules by pasting a real log line before restarting the manager." },
  { frontPt: "O que faz o módulo syscheck?", frontEn: "What does the syscheck module do?", backPt: "File Integrity Monitoring: deteta criação, alteração e remoção de ficheiros e chaves de registo.", backEn: "File Integrity Monitoring: detects creation, modification and deletion of files and registry keys." },
  { frontPt: "O que é o SCA no Wazuh?", frontEn: "What is SCA in Wazuh?", backPt: "Security Configuration Assessment — avalia o sistema contra políticas CIS Benchmark e dá um score.", backEn: "Security Configuration Assessment — evaluates the system against CIS Benchmark policies and scores it." },
  { frontPt: "Que índice guarda os alertas?", frontEn: "Which index stores alerts?", backPt: "wazuh-alerts-4.x-* no Wazuh Indexer; os eventos completos vão para wazuh-archives-*.", backEn: "wazuh-alerts-4.x-* in the Wazuh Indexer; full events go to wazuh-archives-*." },
  { frontPt: "Como silenciar um falso positivo sem perder o evento?", frontEn: "How to silence a false positive without losing the event?", backPt: "Criar uma regra local com level 0 e if_sid da regra original — o evento continua nos archives.", backEn: "Create a local rule with level 0 and if_sid of the original rule — the event stays in archives." },
  { frontPt: "O que faz o Active Response?", frontEn: "What does Active Response do?", backPt: "Executa um script (ex.: firewall-drop) no agente ou manager quando uma regra dispara, com timeout opcional.", backEn: "Runs a script (e.g. firewall-drop) on the agent or manager when a rule fires, with an optional timeout." },
  { frontPt: "Qual a porta da Wazuh API?", frontEn: "Which port is the Wazuh API on?", backPt: "55000/TCP, autenticada por JWT — usada por SOAR e automações.", backEn: "55000/TCP, JWT-authenticated — used by SOAR and automations." },
  { frontPt: "O que significa frequency + timeframe numa regra?", frontEn: "What do frequency + timeframe mean in a rule?", backPt: "Correlação: N ocorrências da regra base dentro de X segundos disparam a regra composta.", backEn: "Correlation: N occurrences of the base rule within X seconds trigger the composite rule." },
];

export const WAZUH_QUIZ: QuizQuestion[] = [
  { questionPt: "Qual componente executa decoders e regras?", questionEn: "Which component runs decoders and rules?", options: [{ pt: "Wazuh Manager", en: "Wazuh Manager" }, { pt: "Wazuh Indexer", en: "Wazuh Indexer" }, { pt: "Wazuh Dashboard", en: "Wazuh Dashboard" }, { pt: "Filebeat", en: "Filebeat" }], correctIndex: 0, explanationPt: "O manager faz pré-decoding, decoding, avaliação de regras e dispara Active Response.", explanationEn: "The manager performs pre-decoding, decoding, rule evaluation and triggers Active Response." },
  { questionPt: "A partir de que ID se devem criar regras personalizadas?", questionEn: "From which ID should custom rules start?", options: [{ pt: "100000", en: "100000" }, { pt: "1000", en: "1000" }, { pt: "5710", en: "5710" }, { pt: "0", en: "0" }], correctIndex: 0, explanationPt: "IDs abaixo de 100000 pertencem ao ruleset oficial e são sobrescritos em atualizações.", explanationEn: "IDs below 100000 belong to the official ruleset and are overwritten on upgrades." },
  { questionPt: "Que nível de regra indica comprometimento provável?", questionEn: "Which rule level indicates likely compromise?", options: [{ pt: "12–15", en: "12–15" }, { pt: "0–2", en: "0–2" }, { pt: "3–5", en: "3–5" }, { pt: "6–7", en: "6–7" }], correctIndex: 0, explanationPt: "12 a 15 são níveis críticos que justificam Active Response e notificação imediata.", explanationEn: "12 to 15 are critical levels warranting Active Response and immediate notification." },
  { questionPt: "Como validar uma regra antes de reiniciar o manager?", questionEn: "How to validate a rule before restarting the manager?", options: [{ pt: "wazuh-logtest", en: "wazuh-logtest" }, { pt: "agent_control", en: "agent_control" }, { pt: "filebeat test output", en: "filebeat test output" }, { pt: "curl ao indexer", en: "curl to the indexer" }], correctIndex: 0, explanationPt: "wazuh-logtest processa uma linha de log mostrando decoder e regra correspondentes.", explanationEn: "wazuh-logtest processes a log line showing the matching decoder and rule." },
  { questionPt: "Qual dashboard cruza o inventário de pacotes com feeds CVE?", questionEn: "Which dashboard correlates the package inventory with CVE feeds?", options: [{ pt: "Vulnerability Detection", en: "Vulnerability Detection" }, { pt: "Integrity Monitoring", en: "Integrity Monitoring" }, { pt: "MITRE ATT&CK", en: "MITRE ATT&CK" }, { pt: "Regulatory Compliance", en: "Regulatory Compliance" }], correctIndex: 0, explanationPt: "O módulo vulnerability-detector cruza pacotes instalados com NVD/feeds do fornecedor.", explanationEn: "The vulnerability-detector module matches installed packages against NVD/vendor feeds." },
  { questionPt: "Onde ver se um Active Response foi executado?", questionEn: "Where to check whether an Active Response ran?", options: [{ pt: "/var/ossec/logs/active-responses.log", en: "/var/ossec/logs/active-responses.log" }, { pt: "/var/log/syslog", en: "/var/log/syslog" }, { pt: "/var/ossec/etc/ossec.conf", en: "/var/ossec/etc/ossec.conf" }, { pt: "wazuh-alerts index", en: "wazuh-alerts index" }], correctIndex: 0, explanationPt: "O log de active responses regista comando, agente, IP e timeout.", explanationEn: "The active responses log records command, agent, IP and timeout." },
  { questionPt: "Que serviço envia alerts.json para o indexer?", questionEn: "Which service ships alerts.json to the indexer?", options: [{ pt: "Filebeat", en: "Filebeat" }, { pt: "Logstash", en: "Logstash" }, { pt: "rsyslog", en: "rsyslog" }, { pt: "wazuh-authd", en: "wazuh-authd" }], correctIndex: 0, explanationPt: "O Filebeat do manager lê alerts.json e escreve no índice wazuh-alerts-4.x-*.", explanationEn: "The manager's Filebeat reads alerts.json and writes to wazuh-alerts-4.x-*." },
  { questionPt: "No laboratório, que VLAN aloja o Wazuh Manager?", questionEn: "In the lab, which VLAN hosts the Wazuh Manager?", options: [{ pt: "VLAN 10 (SERVERS)", en: "VLAN 10 (SERVERS)" }, { pt: "VLAN 99 (RANGE)", en: "VLAN 99 (RANGE)" }, { pt: "VLAN 30 (WORKSTATIONS)", en: "VLAN 30 (WORKSTATIONS)" }, { pt: "VLAN 20 (PERIPHERALS)", en: "VLAN 20 (PERIPHERALS)" }], correctIndex: 0, explanationPt: "A VLAN 10 é a de servidores; a gestão do dashboard é restrita às VLANs 5 e 90.", explanationEn: "VLAN 10 hosts servers; dashboard management is restricted to VLANs 5 and 90." },
];
