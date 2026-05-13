import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink, ShieldAlert, BookOpen, Settings2, Code2 } from "lucide-react";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";

const RULES = [
  { pt: "Definir HostGroup por ambiente (Prod/Dev/DMZ)", en: "Define HostGroup per environment (Prod/Dev/DMZ)" },
  { pt: "Usar templates oficiais e versionados em Git", en: "Use official, Git-versioned templates" },
  { pt: "Activar PSK ou TLS cert entre Server e Agent", en: "Enable PSK or TLS cert between Server and Agent" },
  { pt: "Desativar Agent passive checks expostos à Internet", en: "Disable Agent passive checks exposed to Internet" },
  { pt: "Usar Active Agent atrás de NAT/firewall", en: "Use Active Agent behind NAT/firewall" },
  { pt: "Definir Heartbeat e Nodata() para falhas de coleta", en: "Set Heartbeat and Nodata() for collection failures" },
  { pt: "Aplicar tags (env, owner, sla) a hosts e triggers", en: "Apply tags (env, owner, sla) to hosts and triggers" },
  { pt: "Usar Macros globais para credenciais e thresholds", en: "Use Global Macros for credentials and thresholds" },
  { pt: "Configurar Maintenance windows para evitar falsos alertas", en: "Configure Maintenance windows to avoid false alerts" },
  { pt: "Activar Housekeeper e definir retenção por tipo de dado", en: "Enable Housekeeper and set per-data-type retention" },
  { pt: "Usar Proxies em sites remotos (latência/segurança)", en: "Use Proxies on remote sites (latency/security)" },
  { pt: "Cifrar comunicação Server↔Proxy com PSK/cert", en: "Encrypt Server↔Proxy with PSK/cert" },
  { pt: "Restringir acesso à Frontend a HTTPS + 2FA SAML/SCIM", en: "Restrict Frontend to HTTPS + 2FA SAML/SCIM" },
  { pt: "Definir RBAC: User Roles, User Groups, Permissões granulares", en: "Define RBAC: User Roles, Groups, granular permissions" },
  { pt: "Auditar logs de Frontend e Server (audit log)", en: "Audit Frontend and Server logs (audit log)" },
  { pt: "Limitar Action Operations por severidade", en: "Limit Action Operations by severity" },
  { pt: "Usar Trigger dependencies para correlação", en: "Use Trigger dependencies for correlation" },
  { pt: "Definir Recovery expression separada do Trigger", en: "Set Recovery expression separate from Trigger" },
  { pt: "Activar Manual close em triggers de evento", en: "Enable Manual close on event triggers" },
  { pt: "Usar Event tags para roteamento por equipa", en: "Use Event tags for per-team routing" },
  { pt: "Integrar com PagerDuty/Opsgenie/Slack via Media Type", en: "Integrate with PagerDuty/Opsgenie/Slack via Media Type" },
  { pt: "Configurar Escalation steps com janelas progressivas", en: "Configure Escalation steps with progressive windows" },
  { pt: "Activar SNMPv3 (authPriv) em vez de v1/v2c", en: "Enable SNMPv3 (authPriv) instead of v1/v2c" },
  { pt: "Usar Low-Level Discovery para interfaces dinâmicas", en: "Use Low-Level Discovery for dynamic interfaces" },
  { pt: "Definir Macros de filter regex em LLD", en: "Define filter regex Macros in LLD" },
  { pt: "Activar Preprocessing JSONPath/XPath para APIs REST", en: "Enable JSONPath/XPath Preprocessing for REST APIs" },
  { pt: "Usar HTTP Agent para webhooks com TLS verify on", en: "Use HTTP Agent for webhooks with TLS verify on" },
  { pt: "Definir Triggers com função change() para anomalias", en: "Use change() function in Triggers for anomalies" },
  { pt: "Activar Anomaly detection com baseline (trendavg)", en: "Enable Anomaly detection via baseline (trendavg)" },
  { pt: "Configurar Service Tree para SLA por serviço", en: "Configure Service Tree for per-service SLA" },
  { pt: "Definir SLA com calendar e exclusion windows", en: "Define SLA with calendar and exclusion windows" },
  { pt: "Backup diário do MySQL/PostgreSQL com mysqldump/pg_dump", en: "Daily MySQL/PostgreSQL backup with mysqldump/pg_dump" },
  { pt: "Particionar tabelas history/trends (TimescaleDB)", en: "Partition history/trends tables (TimescaleDB)" },
  { pt: "Activar HA com Zabbix HA cluster (6.0+)", en: "Enable HA with Zabbix HA cluster (6.0+)" },
  { pt: "Usar VIP/Keepalived para failover do Server", en: "Use VIP/Keepalived for Server failover" },
  { pt: "Replicar BD com Patroni/Galera para DR", en: "Replicate DB with Patroni/Galera for DR" },
  { pt: "Configurar StartPollers/StartTrappers conforme carga", en: "Tune StartPollers/StartTrappers per load" },
  { pt: "Aumentar CacheSize/HistoryCacheSize em monitorização grande", en: "Increase CacheSize/HistoryCacheSize in large monitoring" },
  { pt: "Activar VMware monitoring com vmware.eventlog", en: "Enable VMware monitoring with vmware.eventlog" },
  { pt: "Monitorizar containers via Docker Agent ou Prometheus exporter", en: "Monitor containers via Docker Agent or Prometheus exporter" },
  { pt: "Recolher Kubernetes via kube-state-metrics", en: "Collect Kubernetes via kube-state-metrics" },
  { pt: "Activar Web monitoring (HTTP scenarios) com TLS", en: "Enable Web monitoring (HTTP scenarios) with TLS" },
  { pt: "Usar Browser monitoring (Selenium) para flows críticos", en: "Use Browser monitoring (Selenium) for critical flows" },
  { pt: "Definir Trigger expressions com avg() em vez de last()", en: "Use avg() instead of last() in trigger expressions" },
  { pt: "Activar Trapper item para alertas push de aplicações", en: "Enable Trapper item for app-pushed alerts" },
  { pt: "Configurar Templates Linux/Windows OOTB e fork em Git", en: "Use OOTB Linux/Windows Templates and fork in Git" },
  { pt: "Restringir AgentAllowKey/AgentDenyKey", en: "Restrict AgentAllowKey/AgentDenyKey" },
  { pt: "Bloquear comandos remotos do Server (DenyKey=system.run[*])", en: "Block Server remote commands (DenyKey=system.run[*])" },
  { pt: "Activar Audit Log (rsyslog/syslog-ng) externo", en: "Enable external Audit Log (rsyslog/syslog-ng)" },
  { pt: "Rotação de PSK e certificados a cada 12 meses", en: "Rotate PSK and certificates every 12 months" },
  { pt: "Documentar Runbooks no campo URL do Trigger", en: "Document Runbooks in Trigger URL field" },
  { pt: "Gerar dashboards por equipa com filtros por tag", en: "Generate per-team dashboards with tag filters" },
  { pt: "Usar Calculated items para SLI compostos", en: "Use Calculated items for composite SLIs" },
  { pt: "Activar Aggregate items para clusters", en: "Enable Aggregate items for clusters" },
  { pt: "Configurar Time-period em Trigger para horários laborais", en: "Configure trigger Time-period for business hours" },
  { pt: "Definir Severity por SLA (Disaster=NIS2 24h)", en: "Define Severity per SLA (Disaster=NIS2 24h)" },
  { pt: "Activar Auto-registration com host metadata", en: "Enable Auto-registration with host metadata" },
  { pt: "Restringir Auto-registration a IP/CIDR conhecidos", en: "Restrict Auto-registration to known IP/CIDR" },
  { pt: "Aplicar Network Discovery com rate limit", en: "Apply Network Discovery with rate limit" },
  { pt: "Configurar Inventory mode = Automatic", en: "Set Inventory mode = Automatic" },
  { pt: "Sincronizar inventário com CMDB (iTop/GLPI) via API", en: "Sync inventory with CMDB (iTop/GLPI) via API" },
  { pt: "Activar Webhook Media para Microsoft Teams", en: "Enable Webhook Media for Microsoft Teams" },
  { pt: "Cifrar conexão DB↔Server (TLS Postgres/MySQL)", en: "Encrypt DB↔Server (TLS Postgres/MySQL)" },
  { pt: "Limitar privilégios DB user a SELECT/INSERT/UPDATE/DELETE", en: "Limit DB user privileges to CRUD" },
  { pt: "Activar SELinux/AppArmor no Server", en: "Enable SELinux/AppArmor on Server" },
  { pt: "Reverse-proxy Nginx com headers HSTS/CSP", en: "Nginx reverse-proxy with HSTS/CSP headers" },
  { pt: "Bloquear access.php a IPs internos via firewall", en: "Block access.php to internal IPs via firewall" },
  { pt: "Usar Zabbix API com tokens (não user/pwd)", en: "Use Zabbix API with tokens (not user/pwd)" },
  { pt: "Rate-limit API por user role", en: "Rate-limit API per user role" },
  { pt: "Versionar configuração com YAML import/export", en: "Version config via YAML import/export" },
  { pt: "CI/CD de templates com zabbix-cli/community pipelines", en: "CI/CD templates with zabbix-cli/community pipelines" },
  { pt: "Definir Notification de Resolved separada de Problem", en: "Separate Resolved from Problem notifications" },
  { pt: "Activar Acknowledge obrigatório para Disaster", en: "Mandatory Acknowledge for Disaster" },
  { pt: "Capturar root cause via Trigger description detalhado", en: "Capture root cause via detailed Trigger description" },
  { pt: "Usar Tag-based filtering em dashboards", en: "Use Tag-based filtering on dashboards" },
  { pt: "Configurar SLA reports com export PDF/CSV", en: "Configure SLA reports with PDF/CSV export" },
  { pt: "Activar Anomaly via timeshift e baseline 7d", en: "Enable Anomaly via timeshift and 7d baseline" },
  { pt: "Definir Trigger de capacity (CPU>80% por 15m)", en: "Define capacity Trigger (CPU>80% 15m)" },
  { pt: "Monitorizar disco com vfs.fs.size e fstype filter", en: "Monitor disk with vfs.fs.size and fstype filter" },
  { pt: "Recolher SMART de discos via smartctl externo", en: "Collect SMART via external smartctl" },
  { pt: "Recolher logs com log[] / logrt[] e regex", en: "Collect logs with log[]/logrt[] and regex" },
  { pt: "Encaminhar eventos críticos para SIEM (rsyslog → Splunk/Wazuh)", en: "Forward critical events to SIEM (rsyslog→Splunk/Wazuh)" },
  { pt: "Activar Geomap para sites multi-região", en: "Enable Geomap for multi-region sites" },
  { pt: "Definir Maps com weighted links (perda/lat)", en: "Define Maps with weighted links (loss/latency)" },
  { pt: "Configurar Action de auto-remediation com SSH script", en: "Configure auto-remediation Action via SSH script" },
  { pt: "Limitar SSH script a host bastion controlado", en: "Restrict SSH script to controlled bastion host" },
  { pt: "Versionar External scripts em /usr/lib/zabbix/externalscripts via Git", en: "Version External scripts in /usr/lib/zabbix/externalscripts via Git" },
  { pt: "Validar entrada de External scripts (sanitize args)", en: "Validate External script input (sanitize args)" },
  { pt: "Activar Long-term storage com export para data lake (Kafka/S3)", en: "Enable Long-term storage exporting to data lake (Kafka/S3)" },
  { pt: "Usar realtime export (problems.export, history.export)", en: "Use realtime export (problems.export, history.export)" },
  { pt: "Configurar Severity colors consistentes com runbook", en: "Configure Severity colors consistent with runbook" },
  { pt: "Treinar operadores em filtragem de Problem view", en: "Train operators on Problem view filtering" },
  { pt: "Documentar SOP de criação de Templates", en: "Document Template creation SOP" },
  { pt: "Auditar trimestralmente Hosts órfãos/desativados", en: "Quarterly audit of orphan/disabled hosts" },
  { pt: "Revisar User access reviews (semestral)", en: "Semi-annual user access reviews" },
  { pt: "Activar Login throttling/Lockout no Frontend", en: "Enable Login throttling/Lockout on Frontend" },
  { pt: "Forçar password complexity (Settings → Authentication)", en: "Enforce password complexity" },
  { pt: "Integrar SAML 2.0 com IdP corporativo (Keycloak/Azure AD)", en: "Integrate SAML 2.0 with corporate IdP (Keycloak/Azure AD)" },
  { pt: "Provisionamento JIT/SCIM de utilizadores", en: "JIT/SCIM user provisioning" },
  { pt: "Limitar concurrent sessions por user", en: "Limit concurrent sessions per user" },
  { pt: "Definir TimeOut em Server/Proxy adequados (≥30s para snmpwalk)", en: "Set adequate Server/Proxy TimeOut (≥30s for snmpwalk)" },
  { pt: "Activar IPMI monitoring para hardware OOB", en: "Enable IPMI monitoring for OOB hardware" },
  { pt: "Recolher KPIs ITSM (MTTA/MTTR) via Calculated items", en: "Collect ITSM KPIs (MTTA/MTTR) via Calculated items" },
  { pt: "Exportar dashboards para Grafana via plugin oficial", en: "Export dashboards to Grafana via official plugin" },
  { pt: "Validar templates com zabbix_get antes de promover", en: "Validate templates with zabbix_get before promoting" }
];

const EXAMPLES = [
  { title: "zabbix_agentd.conf — modo Active seguro", code: "Server=10.0.0.10\nServerActive=10.0.0.10\nHostname=web01.prod\nTLSConnect=psk\nTLSAccept=psk\nTLSPSKIdentity=PSK 001\nTLSPSKFile=/etc/zabbix/zabbix.psk" },
  { title: "Gerar PSK", code: "openssl rand -hex 64 > /etc/zabbix/zabbix.psk\nchmod 600 /etc/zabbix/zabbix.psk\nchown zabbix:zabbix /etc/zabbix/zabbix.psk" },
  { title: "zabbix_get test", code: "zabbix_get -s 10.0.0.20 -k system.cpu.load[all,avg1] --tls-connect=psk --tls-psk-identity=\"PSK 001\" --tls-psk-file=/etc/zabbix/zabbix.psk" },
  { title: "Trigger CPU>80% por 15m", code: "{Template OS Linux:system.cpu.util[,user].avg(15m)}>80" },
  { title: "Recovery expression", code: "{Template OS Linux:system.cpu.util[,user].avg(15m)}<70" },
  { title: "Trigger Nodata 5m", code: "nodata(/Template OS Linux/agent.ping,5m)=1" },
  { title: "Item HTTP Agent (REST)", code: "URL: https://api.example.com/health\nRequest: GET\nHeaders: Authorization: Bearer {$API_TOKEN}\nPreprocessing: JSONPath $.status" },
  { title: "LLD Filter regex", code: "{#FSNAME} matches ^(/|/data|/var)$" },
  { title: "Trigger anomalia (baseline 7d)", code: "last(/Host/cpu)>avg(/Host/cpu,1h:now-7d)*2" },
  { title: "Macro segura", code: "{$DB_PASS} → Value type: Secret text" },
  { title: "Webhook Teams", code: "try {\n  var resp = JSON.parse(value);\n  Zabbix.log(4, \"Sent\");\n  return JSON.stringify({tags:{__send_status:\"OK\"}});\n} catch (e) { throw e; }" },
  { title: "MySQL backup script", code: "/usr/bin/mysqldump --single-transaction --routines --triggers zabbix | gzip > /backup/zabbix-$(date +%F).sql.gz" },
  { title: "PostgreSQL TimescaleDB partition", code: "SELECT create_hypertable('history', 'clock', chunk_time_interval => 86400);" },
  { title: "Server tuning", code: "StartPollers=50\nStartTrappers=10\nCacheSize=512M\nHistoryCacheSize=128M\nValueCacheSize=512M" },
  { title: "API token (curl)", code: "curl -X POST -H \"Content-Type: application/json-rpc\" -d '{\"jsonrpc\":\"2.0\",\"method\":\"host.get\",\"params\":{\"output\":[\"host\"]},\"auth\":\"TOKEN\",\"id\":1}' https://zabbix.example.com/api_jsonrpc.php" },
  { title: "Auto-registration metadata", code: "Agent2 conf: HostMetadataItem=system.uname" },
  { title: "Maintenance via API", code: "maintenance.create with active_since/active_till" },
  { title: "SNMPv3 item", code: "snmp.get[1.3.6.1.2.1.1.3.0] community type=v3 authPriv SHA AES" },
  { title: "Calculated item (SLI)", code: "last(/web/http.test[home])*last(/web/http.test[login])" },
  { title: "External script (sanitized)", code: "#!/bin/bash\nHOST=\"${1//[^a-zA-Z0-9.-]/}\"\nping -c1 \"$HOST\" >/dev/null && echo 1 || echo 0" },
  { title: "Service Tree SLA 99.9", code: "SLA: 99.9%, Service period: business hours, weight: 5" },
  { title: "Audit log forwarding", code: "rsyslog: zabbix-server.log → @@siem.example.com:514" },
  { title: "Proxy config", code: "ProxyMode=0\nServer=zbx-srv.example.com\nHostname=proxy-dc1\nDBName=zabbix_proxy" },
  { title: "HA cluster node", code: "HANodeName=node1\nNodeAddress=10.0.0.10:10051" },
  { title: "Template export", code: "Configuration → Templates → Export → YAML → commit no Git" },
  { title: "Importar template via CLI", code: "zabbix-cli configuration_import --rules templates --file template.yaml" },
  { title: "Frontend behind Nginx", code: "add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;\nadd_header Content-Security-Policy \"default-src 'self'\";" },
  { title: "RBAC: read-only role", code: "User Role: API methods = host.get only; UI sections = Monitoring" },
  { title: "Trigger dependency", code: "Dependency: Host down → CPU high (suprime CPU se host down)" },
  { title: "Action escalation", code: "Step 1 (0m): SOC L1 email\nStep 2 (15m): SOC L2 SMS\nStep 3 (30m): Manager call" },
  { title: "Event tag routing", code: "Tag: team=db → Action condition: tag value = db" },
  { title: "Web scenario", code: "Scenario: Login flow → Step 1 GET /login → Step 2 POST /auth → check string=Welcome" },
  { title: "Browser monitoring (Selenium)", code: "browser.execute(selenium_script.js, args)" },
  { title: "Realtime export", code: "Server.conf: ExportDir=/var/lib/zabbix/export\nExportFileSize=1G\nExportType=events,history,trends" },
  { title: "Geomap config", code: "Map element: Latitude=38.7, Longitude=-9.1, Host group=\"DC Lisbon\"" },
  { title: "Inventory mode automatic", code: "Host → Inventory → Automatic, populate from Item value (system.hw.serialnumber)" },
  { title: "CMDB sync (curl)", code: "curl -H \"App-Token: $TOKEN\" \"https://itop.example.com/webservices/rest.php\" -d \"...\"" },
  { title: "Grafana plugin (datasource)", code: "grafana-cli plugins install alexanderzobnin-zabbix-app && systemctl restart grafana-server" },
  { title: "Zabbix API monitoring host", code: "host.create {host:\"web01\", interfaces:[...], groups:[...], templates:[...]}" },
  { title: "Disable insecure agent v1 keys", code: "AgentDenyKey=system.run[*]\nAgentAllowKey=system.cpu.*" },
  { title: "Trigger time-period", code: "last(/Host/queue.size)>1000 and time()>=080000 and time()<=200000" },
  { title: "Login throttling", code: "Settings → Authentication → Login attempts: 5, lockout 30m" },
  { title: "SAML config", code: "Authentication → SAML → IdP entity ID, SSO URL, X.509 cert" },
  { title: "Alert script integration (PagerDuty)", code: "media type: webhook → PagerDuty Events API v2" },
  { title: "Severity mapping NIS2", code: "Disaster=NIS2 24h notify, High=NIS2 72h, Average=internal report" },
  { title: "Trigger function avg vs last", code: "avg(/Host/system.cpu.util,5m)>80  // melhor que last()>80" },
  { title: "Trapper item via zabbix_sender", code: "zabbix_sender -z server -s \"host01\" -k \"app.errors\" -o 5" },
  { title: "Encrypt DB connection", code: "DBTLSConnect=verify_full\nDBTLSCAFile=/etc/zabbix/ca.pem" },
  { title: "Audit Hosts órfãos", code: "host.get filter status=disabled, output: hostid,name,last_seen" },
  { title: "Healthcheck Server", code: "curl http://localhost/api_jsonrpc.php → expect 200 + JSON" }
];

export default function ZabbixCenterPage() {
  const { t, pick } = useLang();
  return (
    <ItsmShell>
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.18em] font-mono mb-1" style={{ color: "#dc1a1a" }}>
          ITSM · Monitoring
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Zabbix</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">{pick("Zabbix é uma plataforma open-source de monitorização de infraestrutura, redes, aplicações e serviços, com triggers, escalation, dashboards, mapas e SLA. Suporta agentes activos/passivos, SNMP, IPMI, JMX, HTTP e proxies em sites remotos.", "Zabbix is an open-source platform for monitoring infrastructure, networks, applications and services, with triggers, escalation, dashboards, maps and SLA. Supports active/passive agents, SNMP, IPMI, JMX, HTTP and remote-site proxies.")}</p>
      </header>

      <Tabs defaultValue="about" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="about"><BookOpen className="h-3.5 w-3.5 mr-1.5" />{t("Sobre", "About")}</TabsTrigger>
          <TabsTrigger value="config"><Settings2 className="h-3.5 w-3.5 mr-1.5" />{t("Regras de configuração (100+)", "Configuration rules (100+)")}</TabsTrigger>
          <TabsTrigger value="examples"><Code2 className="h-3.5 w-3.5 mr-1.5" />{t("Exemplos (50+)", "Examples (50+)")}</TabsTrigger>
          <TabsTrigger value="link"><ExternalLink className="h-3.5 w-3.5 mr-1.5" />{t("Site oficial", "Official site")}</TabsTrigger>
          <TabsTrigger value="legal"><ShieldAlert className="h-3.5 w-3.5 mr-1.5" />{t("Avisos legais", "Legal notice")}</TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="mt-4 space-y-4">
          <div className="rounded-xl border border-border/60 bg-card/60 p-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>{pick("Zabbix é uma plataforma open-source de monitorização de infraestrutura, redes, aplicações e serviços, com triggers, escalation, dashboards, mapas e SLA. Suporta agentes activos/passivos, SNMP, IPMI, JMX, HTTP e proxies em sites remotos.", "Zabbix is an open-source platform for monitoring infrastructure, networks, applications and services, with triggers, escalation, dashboards, maps and SLA. Supports active/passive agents, SNMP, IPMI, JMX, HTTP and remote-site proxies.")}</p>
            <p>{t(
              "Este separador é educativo. Reúne boas práticas, configurações típicas e exemplos para acelerar a aprendizagem em ambiente de laboratório. Não substitui a documentação oficial do fabricante.",
              "This tab is educational. It compiles best practices, typical configurations and examples to accelerate lab learning. It does not replace the vendor's official documentation."
            )}</p>
          </div>
        </TabsContent>

        <TabsContent value="config" className="mt-4">
          <div className="rounded-xl border border-border/60 bg-card/60 p-5">
            <ol className="space-y-1.5 text-sm text-foreground/85 list-decimal pl-5">
              {RULES.map((r, i) => (
                <li key={i}>{pick(r.pt, r.en)}</li>
              ))}
            </ol>
          </div>
        </TabsContent>

        <TabsContent value="examples" className="mt-4 space-y-3">
          {EXAMPLES.map((e, i) => (
            <div key={i} className="rounded-xl border border-border/60 bg-card/60 p-4">
              <div className="text-xs font-mono uppercase tracking-wider mb-2" style={{ color: "#dc1a1a" }}>{e.title}</div>
              <pre className="text-xs bg-secondary/40 rounded-md p-3 overflow-x-auto whitespace-pre-wrap text-foreground/90">{e.code}</pre>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="link" className="mt-4">
          <a href={"https://www.zabbix.com"} target="_blank" rel="noopener noreferrer"
             className="block rounded-xl border border-border/60 bg-card/60 p-5 hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-2 text-foreground font-semibold">
              <ExternalLink className="h-4 w-4" />
              {t("Site oficial de", "Official site of")} Zabbix
            </div>
            <div className="text-sm text-muted-foreground mt-1 break-all">https://www.zabbix.com</div>
          </a>
        </TabsContent>

        <TabsContent value="legal" className="mt-4">
          <div className="rounded-xl border border-warning/30 bg-warning/5 p-5 text-sm leading-relaxed">
            <div className="font-semibold text-warning mb-2">{t("Aviso legal · Educativo", "Legal notice · Educational")}</div>
            <ul className="list-disc pl-5 space-y-1.5 text-foreground/85">
              <li>{t("Conteúdos meramente educativos. Zabbix é marca registada do respetivo fabricante.", "Content for educational purposes only. Zabbix is a registered trademark of its vendor.")}</li>
              <li>{t("Use sempre a documentação oficial e versão suportada em produção.", "Always rely on official documentation and supported versions in production.")}</li>
              <li>{t("Não usar os exemplos diretamente em produção sem revisão pelo responsável de segurança.", "Do not deploy examples to production without security owner review.")}</li>
              <li>{t("Os autores não se responsabilizam por uso indevido dos exemplos apresentados.", "Authors are not liable for misuse of the examples shown.")}</li>
            </ul>
          </div>
        </TabsContent>
      </Tabs>
    </ItsmShell>
  );
}
