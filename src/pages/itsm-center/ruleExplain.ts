// Small helper that builds a per-rule step-by-step explanation and a focused
// example (also step-by-step) for Zabbix and Grafana configuration rules.
// Generic enough to cover all rules without hand-writing 100+ entries.

export type RuleExplain = {
  stepsPt: string[];
  stepsEn: string[];
  exampleTitle: string;
  examplePt: string;
  exampleEn: string;
  exampleStepsPt: string[];
  exampleStepsEn: string[];
};

type Tool = "zabbix" | "grafana";

type ExampleEntry = {
  title: string;
  pt: string;
  en: string;
  stepsPt: string[];
  stepsEn: string[];
};

// keyword → pre-built example (PT/EN) with its own step-by-step.
const EXAMPLES: Record<Tool, Array<{ kws: string[]; ex: ExampleEntry }>> = {
  zabbix: [
    {
      kws: ["psk", "tls", "cert", "encrypt", "criptograf", "https"],
      ex: {
        title: "PSK + TLS no Zabbix Agent",
        pt: "openssl rand -hex 64 > /etc/zabbix/zabbix.psk\nchmod 600 /etc/zabbix/zabbix.psk\n# /etc/zabbix/zabbix_agentd.conf\nTLSConnect=psk\nTLSAccept=psk\nTLSPSKIdentity=PSK 001\nTLSPSKFile=/etc/zabbix/zabbix.psk",
        en: "openssl rand -hex 64 > /etc/zabbix/zabbix.psk\nchmod 600 /etc/zabbix/zabbix.psk\n# /etc/zabbix/zabbix_agentd.conf\nTLSConnect=psk\nTLSAccept=psk\nTLSPSKIdentity=PSK 001\nTLSPSKFile=/etc/zabbix/zabbix.psk",
        stepsPt: [
          "Gerar a PSK com `openssl rand -hex 64` e proteger o ficheiro (chmod 600, owner zabbix).",
          "Editar `zabbix_agentd.conf` definindo TLSConnect/TLSAccept=psk.",
          "Configurar TLSPSKIdentity (id lógica) e TLSPSKFile (caminho do ficheiro).",
          "Reiniciar o agente: `systemctl restart zabbix-agent`.",
          "No Frontend, abrir o Host → Encryption e colar a mesma identity/PSK; testar com `zabbix_get`.",
        ],
        stepsEn: [
          "Generate the PSK with `openssl rand -hex 64` and protect the file (chmod 600, owner zabbix).",
          "Edit `zabbix_agentd.conf` setting TLSConnect/TLSAccept=psk.",
          "Configure TLSPSKIdentity (logical id) and TLSPSKFile (file path).",
          "Restart the agent: `systemctl restart zabbix-agent`.",
          "In the Frontend, open Host → Encryption and paste the same identity/PSK; test with `zabbix_get`.",
        ],
      },
    },
    {
      kws: ["snmp", "snmpv3", "v1/v2c"],
      ex: {
        title: "Host SNMPv3 (authPriv)",
        pt: "Host → Interface SNMP, port 161\nMacros:\n  {$SNMP_USERNAME} = zbx\n  {$SNMP_AUTH_PASSPHRASE} = ********\n  {$SNMP_PRIV_PASSPHRASE} = ********\nSecurityLevel = authPriv (SHA + AES)\nTemplate = Generic SNMP",
        en: "Host → SNMP interface, port 161\nMacros:\n  {$SNMP_USERNAME} = zbx\n  {$SNMP_AUTH_PASSPHRASE} = ********\n  {$SNMP_PRIV_PASSPHRASE} = ********\nSecurityLevel = authPriv (SHA + AES)\nTemplate = Generic SNMP",
        stepsPt: [
          "No equipamento de rede, criar utilizador SNMPv3 com auth SHA e priv AES.",
          "No Zabbix, criar Host com Interface SNMP no IP do equipamento (porta 161).",
          "Adicionar macros do host com username, auth e priv passphrase.",
          "Definir SecurityLevel=authPriv no template/host.",
          "Aplicar template 'Generic SNMP' e validar items em Latest Data.",
        ],
        stepsEn: [
          "On the network device, create the SNMPv3 user with SHA auth and AES priv.",
          "In Zabbix, create a Host with SNMP interface on the device IP (port 161).",
          "Add host macros with username, auth and priv passphrases.",
          "Set SecurityLevel=authPriv on template/host.",
          "Apply 'Generic SNMP' template and validate items in Latest Data.",
        ],
      },
    },
    {
      kws: ["macro", "credenc", "credential", "secret"],
      ex: {
        title: "Macro segura (Secret text)",
        pt: "Administration → Macros\n{$DB_PASS}    Value type: Secret text   Value: ********\n{$API_TOKEN}  Value type: Secret text   Value: ********",
        en: "Administration → Macros\n{$DB_PASS}    Value type: Secret text   Value: ********\n{$API_TOKEN}  Value type: Secret text   Value: ********",
        stepsPt: [
          "Abrir Administration → Macros (ou Host → Macros para escopo local).",
          "Criar `{$DB_PASS}` com Value type = Secret text.",
          "Referenciar a macro nos items/scripts em vez de credenciais em claro.",
          "Restringir acesso ao role/equipa correctos (RBAC).",
          "Auditar com Audit log para detectar leituras indevidas.",
        ],
        stepsEn: [
          "Open Administration → Macros (or Host → Macros for local scope).",
          "Create `{$DB_PASS}` with Value type = Secret text.",
          "Reference the macro in items/scripts instead of clear-text credentials.",
          "Restrict access to the right role/team (RBAC).",
          "Audit with the Audit log to detect improper reads.",
        ],
      },
    },
    {
      kws: ["proxy", "proxies", "site remoto", "remote site"],
      ex: {
        title: "Zabbix Proxy (Active)",
        pt: "# /etc/zabbix/zabbix_proxy.conf\nProxyMode=0\nServer=zbx.central.example.com\nHostname=proxy-lisboa\nDBName=/var/lib/zabbix/zabbix_proxy.sqlite3\nTLSConnect=psk\nTLSPSKIdentity=PROXY-LX\nTLSPSKFile=/etc/zabbix/proxy.psk",
        en: "# /etc/zabbix/zabbix_proxy.conf\nProxyMode=0\nServer=zbx.central.example.com\nHostname=proxy-lisbon\nDBName=/var/lib/zabbix/zabbix_proxy.sqlite3\nTLSConnect=psk\nTLSPSKIdentity=PROXY-LX\nTLSPSKFile=/etc/zabbix/proxy.psk",
        stepsPt: [
          "Instalar `zabbix-proxy-sqlite3` (ou MySQL) no site remoto.",
          "Configurar Hostname e Server apontando para o Zabbix central.",
          "Activar PSK/cert para cifrar Server↔Proxy.",
          "No Frontend, criar Proxy em Administration → Proxies com o mesmo Hostname.",
          "Atribuir hosts remotos ao Proxy e validar comunicação no Audit log.",
        ],
        stepsEn: [
          "Install `zabbix-proxy-sqlite3` (or MySQL) at the remote site.",
          "Configure Hostname and Server pointing to the central Zabbix.",
          "Enable PSK/cert to encrypt Server↔Proxy.",
          "In the Frontend, create the Proxy in Administration → Proxies with the same Hostname.",
          "Assign remote hosts to the Proxy and validate the channel in the Audit log.",
        ],
      },
    },
    {
      kws: ["lld", "low-level discovery", "discovery"],
      ex: {
        title: "LLD com filtro regex",
        pt: "Discovery rule: vfs.fs.discovery\nFilter:\n  {#FSNAME} matches ^(/|/data|/var)$\nItem prototype:\n  vfs.fs.size[{#FSNAME},pused]",
        en: "Discovery rule: vfs.fs.discovery\nFilter:\n  {#FSNAME} matches ^(/|/data|/var)$\nItem prototype:\n  vfs.fs.size[{#FSNAME},pused]",
        stepsPt: [
          "Criar Discovery rule no template (ex.: vfs.fs.discovery).",
          "Adicionar filtros LLD com regex para incluir apenas filesystems críticos.",
          "Definir item/trigger prototypes (ex.: % usado > 90%).",
          "Aplicar template ao host e aguardar 1–2 ciclos de discovery.",
          "Confirmar entidades descobertas em Hosts → Discovery.",
        ],
        stepsEn: [
          "Create the Discovery rule in the template (e.g. vfs.fs.discovery).",
          "Add LLD filters with regex to include only critical filesystems.",
          "Define item/trigger prototypes (e.g. % used > 90%).",
          "Apply template to host and wait 1–2 discovery cycles.",
          "Confirm discovered entities under Hosts → Discovery.",
        ],
      },
    },
    {
      kws: ["maintenance", "manuten"],
      ex: {
        title: "Maintenance window",
        pt: "Configuration → Maintenance → Create\nName: Patch Tuesday\nMaintenance type: With data collection\nActive since/till: 2026-05-12 22:00 → 2026-05-13 02:00\nHosts/Groups: Linux Servers",
        en: "Configuration → Maintenance → Create\nName: Patch Tuesday\nMaintenance type: With data collection\nActive since/till: 2026-05-12 22:00 → 2026-05-13 02:00\nHosts/Groups: Linux Servers",
        stepsPt: [
          "Abrir Configuration → Maintenance → Create.",
          "Definir nome, tipo e janela (active since/till).",
          "Selecionar Hosts/HostGroups abrangidos.",
          "Adicionar Periods (one-time/daily/weekly).",
          "Validar que triggers ficam suprimidos durante a janela.",
        ],
        stepsEn: [
          "Open Configuration → Maintenance → Create.",
          "Set name, type and window (active since/till).",
          "Select covered Hosts/HostGroups.",
          "Add Periods (one-time/daily/weekly).",
          "Validate triggers are suppressed during the window.",
        ],
      },
    },
    {
      kws: ["api", "rest", "webhook", "json", "http agent"],
      ex: {
        title: "Item HTTP Agent (REST)",
        pt: "Item type: HTTP agent\nURL: https://api.example.com/health\nRequest type: GET\nHeaders: Authorization: Bearer {$API_TOKEN}\nPreprocessing: JSONPath  $.status",
        en: "Item type: HTTP agent\nURL: https://api.example.com/health\nRequest type: GET\nHeaders: Authorization: Bearer {$API_TOKEN}\nPreprocessing: JSONPath  $.status",
        stepsPt: [
          "Criar item do tipo HTTP agent no template/host.",
          "Definir URL e método (GET/POST).",
          "Adicionar header Authorization usando macro `{$API_TOKEN}`.",
          "Adicionar preprocessing JSONPath para extrair o valor pretendido.",
          "Validar último valor em Latest data e criar trigger sobre o resultado.",
        ],
        stepsEn: [
          "Create an HTTP agent item in the template/host.",
          "Set URL and method (GET/POST).",
          "Add the Authorization header using `{$API_TOKEN}` macro.",
          "Add JSONPath preprocessing to extract the desired value.",
          "Validate latest value in Latest data and create a trigger on it.",
        ],
      },
    },
    {
      kws: ["trigger", "alerta", "alert", "anomal", "nodata", "recovery"],
      ex: {
        title: "Trigger CPU + Recovery",
        pt: "Expression: avg(/Linux/system.cpu.util[,user],15m)>80\nRecovery expression: avg(/Linux/system.cpu.util[,user],15m)<70\nManual close: Yes\nAllow manual close: Yes",
        en: "Expression: avg(/Linux/system.cpu.util[,user],15m)>80\nRecovery expression: avg(/Linux/system.cpu.util[,user],15m)<70\nManual close: Yes\nAllow manual close: Yes",
        stepsPt: [
          "Editar template e criar Trigger com Expression descrita.",
          "Definir Recovery expression separada (histerese para evitar flapping).",
          "Activar `Allow manual close` para casos de falsos positivos.",
          "Adicionar Tags (env, owner, sla) para roteamento.",
          "Testar em laboratório forçando carga (`stress -c 4`).",
        ],
        stepsEn: [
          "Edit template and create the Trigger with the described expression.",
          "Set a separate Recovery expression (hysteresis to avoid flapping).",
          "Enable `Allow manual close` for false-positive handling.",
          "Add Tags (env, owner, sla) for routing.",
          "Test in lab by forcing load (`stress -c 4`).",
        ],
      },
    },
    {
      kws: ["rbac", "user role", "permiss", "permission", "saml", "scim", "2fa"],
      ex: {
        title: "RBAC + SAML/2FA",
        pt: "Administration → User roles → Create role 'soc-readonly'\nUI sections: Monitoring, Reports (read-only)\nAPI methods: history.*, item.get\nUser group: SOC → role soc-readonly\nAuth: SAML (IdP corporativo) + 2FA",
        en: "Administration → User roles → Create role 'soc-readonly'\nUI sections: Monitoring, Reports (read-only)\nAPI methods: history.*, item.get\nUser group: SOC → role soc-readonly\nAuth: SAML (corporate IdP) + 2FA",
        stepsPt: [
          "Criar role com permissões mínimas necessárias (least privilege).",
          "Restringir UI sections e API methods permitidos.",
          "Associar User group ao role e mapear utilizadores via SAML.",
          "Activar 2FA no IdP corporativo.",
          "Auditar acessos no Audit log e exportar para SIEM.",
        ],
        stepsEn: [
          "Create the role with the minimum required permissions (least privilege).",
          "Restrict allowed UI sections and API methods.",
          "Associate the User group to the role and map users via SAML.",
          "Enable 2FA in the corporate IdP.",
          "Audit access in the Audit log and export to SIEM.",
        ],
      },
    },
    {
      kws: ["housekeeper", "retenção", "retention"],
      ex: {
        title: "Housekeeper + retenção",
        pt: "Administration → Housekeeping\nEnable internal housekeeper: Yes\nHistory: 30d\nTrends: 365d\nEvents/Alerts: 90d\n(Override em items específicos via 'History storage period')",
        en: "Administration → Housekeeping\nEnable internal housekeeper: Yes\nHistory: 30d\nTrends: 365d\nEvents/Alerts: 90d\n(Override at item level via 'History storage period')",
        stepsPt: [
          "Abrir Administration → Housekeeping.",
          "Activar housekeeper interno (ou usar partitioning em TimescaleDB).",
          "Definir retenção por tipo (history/trends/events/alerts).",
          "Override valores agressivos em items de alta cardinalidade.",
          "Monitorizar tamanho da BD com item 'zabbix[host,pgsql,db_size]'.",
        ],
        stepsEn: [
          "Open Administration → Housekeeping.",
          "Enable internal housekeeper (or use partitioning in TimescaleDB).",
          "Set retention per type (history/trends/events/alerts).",
          "Override aggressive values on high-cardinality items.",
          "Monitor DB size with item 'zabbix[host,pgsql,db_size]'.",
        ],
      },
    },
  ],
  grafana: [
    {
      kws: ["tls", "https", "reverse-proxy", "nginx", "traefik", "csp"],
      ex: {
        title: "Nginx reverse-proxy com TLS",
        pt: "server {\n  listen 443 ssl http2;\n  server_name grafana.example.com;\n  ssl_certificate     /etc/ssl/grafana.crt;\n  ssl_certificate_key /etc/ssl/grafana.key;\n  add_header Content-Security-Policy \"default-src 'self'\";\n  location / { proxy_pass http://127.0.0.1:3000; proxy_set_header Host $host; }\n}",
        en: "server {\n  listen 443 ssl http2;\n  server_name grafana.example.com;\n  ssl_certificate     /etc/ssl/grafana.crt;\n  ssl_certificate_key /etc/ssl/grafana.key;\n  add_header Content-Security-Policy \"default-src 'self'\";\n  location / { proxy_pass http://127.0.0.1:3000; proxy_set_header Host $host; }\n}",
        stepsPt: [
          "Emitir/instalar certificado TLS (ex.: Let's Encrypt) para o hostname.",
          "Criar vhost Nginx com listen 443 ssl http2.",
          "Adicionar header CSP e HSTS para hardening.",
          "Apontar `proxy_pass` para 127.0.0.1:3000 (Grafana local).",
          "Reiniciar Nginx e validar com `curl -I https://grafana.example.com`.",
        ],
        stepsEn: [
          "Issue/install TLS certificate (e.g. Let's Encrypt) for the hostname.",
          "Create Nginx vhost with listen 443 ssl http2.",
          "Add CSP and HSTS headers for hardening.",
          "Point `proxy_pass` to 127.0.0.1:3000 (local Grafana).",
          "Reload Nginx and validate with `curl -I https://grafana.example.com`.",
        ],
      },
    },
    {
      kws: ["oauth", "oidc", "sso", "keycloak", "azure", "okta"],
      ex: {
        title: "OIDC (Generic OAuth)",
        pt: "[auth.generic_oauth]\nenabled = true\nclient_id = grafana\nclient_secret = $__env{OIDC_SECRET}\nauth_url   = https://idp/realms/main/protocol/openid-connect/auth\ntoken_url  = https://idp/realms/main/protocol/openid-connect/token\napi_url    = https://idp/realms/main/protocol/openid-connect/userinfo\nrole_attribute_path = contains(roles[*], 'grafana-admin') && 'Admin' || 'Viewer'",
        en: "[auth.generic_oauth]\nenabled = true\nclient_id = grafana\nclient_secret = $__env{OIDC_SECRET}\nauth_url   = https://idp/realms/main/protocol/openid-connect/auth\ntoken_url  = https://idp/realms/main/protocol/openid-connect/token\napi_url    = https://idp/realms/main/protocol/openid-connect/userinfo\nrole_attribute_path = contains(roles[*], 'grafana-admin') && 'Admin' || 'Viewer'",
        stepsPt: [
          "Registar a aplicação 'grafana' no IdP (Keycloak/Azure AD/Okta).",
          "Definir Redirect URI: https://grafana.example.com/login/generic_oauth.",
          "Colocar client_id/secret em variáveis de ambiente do serviço.",
          "Configurar `role_attribute_path` para mapear claims → Org Role.",
          "Reiniciar o Grafana e validar login via IdP.",
        ],
        stepsEn: [
          "Register the 'grafana' app in the IdP (Keycloak/Azure AD/Okta).",
          "Set Redirect URI: https://grafana.example.com/login/generic_oauth.",
          "Place client_id/secret in service environment variables.",
          "Configure `role_attribute_path` to map claims → Org Role.",
          "Restart Grafana and validate IdP login.",
        ],
      },
    },
    {
      kws: ["saml"],
      ex: {
        title: "SAML com IdP corporativo",
        pt: "[auth.saml]\nenabled = true\ncertificate_path = /etc/grafana/saml.crt\nprivate_key_path = /etc/grafana/saml.key\nidp_metadata_url = https://idp.example.com/metadata\nassertion_attribute_login = mail\nassertion_attribute_role  = grafana-role",
        en: "[auth.saml]\nenabled = true\ncertificate_path = /etc/grafana/saml.crt\nprivate_key_path = /etc/grafana/saml.key\nidp_metadata_url = https://idp.example.com/metadata\nassertion_attribute_login = mail\nassertion_attribute_role  = grafana-role",
        stepsPt: [
          "Gerar par de chaves/certificado para SP (Grafana).",
          "Registar SP no IdP corporativo e exportar metadata IdP.",
          "Configurar [auth.saml] com paths e idp_metadata_url.",
          "Mapear atributos (mail, role) via assertion_attribute_*.",
          "Activar 2FA no IdP e testar login SAML.",
        ],
        stepsEn: [
          "Generate keypair/certificate for the SP (Grafana).",
          "Register the SP in the corporate IdP and export IdP metadata.",
          "Configure [auth.saml] with paths and idp_metadata_url.",
          "Map attributes (mail, role) via assertion_attribute_*.",
          "Enable 2FA in the IdP and test SAML login.",
        ],
      },
    },
    {
      kws: ["service account", "api key", "token"],
      ex: {
        title: "Service Account + token rotacionado",
        pt: "Administration → Service accounts → New\nName: ci-deploy\nRole: Editor\n→ Add token (TTL 90d) → guardar em vault/secret manager\n# Uso:\ncurl -H \"Authorization: Bearer $TOKEN\" https://grafana/api/dashboards/uid/abc",
        en: "Administration → Service accounts → New\nName: ci-deploy\nRole: Editor\n→ Add token (TTL 90d) → store in vault/secret manager\n# Usage:\ncurl -H \"Authorization: Bearer $TOKEN\" https://grafana/api/dashboards/uid/abc",
        stepsPt: [
          "Criar Service Account com role mínima necessária.",
          "Gerar token com TTL ≤ 90 dias.",
          "Guardar token num gestor de segredos (Vault/AWS SM/Azure KV).",
          "Usar o token via header Authorization nos pipelines/CI.",
          "Agendar rotação automática do token e revogar antigos.",
        ],
        stepsEn: [
          "Create a Service Account with the minimum required role.",
          "Generate a token with TTL ≤ 90 days.",
          "Store the token in a secret manager (Vault/AWS SM/Azure KV).",
          "Use the token via Authorization header in pipelines/CI.",
          "Schedule automatic rotation and revoke old tokens.",
        ],
      },
    },
    {
      kws: ["provisioning", "yaml", "datasource"],
      ex: {
        title: "Provisioning datasource (YAML)",
        pt: "# /etc/grafana/provisioning/datasources/prom.yaml\napiVersion: 1\ndatasources:\n  - name: Prometheus\n    type: prometheus\n    url: https://prom:9090\n    jsonData: { tlsAuth: true, httpHeaderName1: Authorization }\n    secureJsonData: { httpHeaderValue1: Bearer $__env{PROM_TOKEN} }",
        en: "# /etc/grafana/provisioning/datasources/prom.yaml\napiVersion: 1\ndatasources:\n  - name: Prometheus\n    type: prometheus\n    url: https://prom:9090\n    jsonData: { tlsAuth: true, httpHeaderName1: Authorization }\n    secureJsonData: { httpHeaderValue1: Bearer $__env{PROM_TOKEN} }",
        stepsPt: [
          "Criar `/etc/grafana/provisioning/datasources/prom.yaml`.",
          "Definir o datasource declarativamente (apiVersion: 1).",
          "Usar `secureJsonData` para credenciais (não vão para o JSON exportado).",
          "Reiniciar Grafana para reler provisioning.",
          "Validar em Connections → Data sources e fazer 'Test'.",
        ],
        stepsEn: [
          "Create `/etc/grafana/provisioning/datasources/prom.yaml`.",
          "Declare the datasource (apiVersion: 1).",
          "Use `secureJsonData` for credentials (not exported to JSON).",
          "Restart Grafana to re-read provisioning.",
          "Validate in Connections → Data sources and click 'Test'.",
        ],
      },
    },
    {
      kws: ["loki", "logql", "log"],
      ex: {
        title: "LogQL com line filter primeiro",
        pt: "{job=\"nginx\", env=\"prod\"} |= \"500\"\n  | json\n  | latency > 1s\n  | line_format \"{{.path}} {{.latency}}\"",
        en: "{job=\"nginx\", env=\"prod\"} |= \"500\"\n  | json\n  | latency > 1s\n  | line_format \"{{.path}} {{.latency}}\"",
        stepsPt: [
          "Iniciar pelo selector de labels minimal (`{job=...}`).",
          "Aplicar `|= \"500\"` (line filter) antes de parsers — reduz dados muito mais cedo.",
          "Só depois aplicar `| json` e filtros por campo.",
          "Usar `line_format` para projetar apenas o que vai ser visualizado.",
          "Validar latência da query no inspector (Query inspector).",
        ],
        stepsEn: [
          "Start with the minimal label selector (`{job=...}`).",
          "Apply `|= \"500\"` (line filter) before parsers — reduces data much earlier.",
          "Only then apply `| json` and per-field filters.",
          "Use `line_format` to project just what will be displayed.",
          "Check query latency in the Query inspector.",
        ],
      },
    },
    {
      kws: ["prometheus", "promql", "recording", "rate"],
      ex: {
        title: "PromQL com rate() e Recording rule",
        pt: "# query\nrate(http_requests_total{job=\"api\"}[5m])\n\n# /etc/prometheus/rules/api.yaml\ngroups:\n  - name: api\n    rules:\n      - record: job:http_requests:rate5m\n        expr: rate(http_requests_total{job=\"api\"}[5m])",
        en: "# query\nrate(http_requests_total{job=\"api\"}[5m])\n\n# /etc/prometheus/rules/api.yaml\ngroups:\n  - name: api\n    rules:\n      - record: job:http_requests:rate5m\n        expr: rate(http_requests_total{job=\"api\"}[5m])",
        stepsPt: [
          "Escrever query com `rate(...[5m])` (evita subqueries longas).",
          "Mover queries pesadas para Recording rules em Prometheus.",
          "Reload do Prometheus (`curl -X POST http://prom:9090/-/reload`).",
          "Atualizar painel para usar a métrica pré-agregada `job:http_requests:rate5m`.",
          "Validar redução de tempo de query no Inspector.",
        ],
        stepsEn: [
          "Write query with `rate(...[5m])` (avoid long subqueries).",
          "Move heavy queries to Recording rules in Prometheus.",
          "Reload Prometheus (`curl -X POST http://prom:9090/-/reload`).",
          "Update the panel to use the pre-aggregated metric `job:http_requests:rate5m`.",
          "Validate the query-time reduction in the Inspector.",
        ],
      },
    },
    {
      kws: ["plugin"],
      ex: {
        title: "Plugin signing + install",
        pt: "[plugins]\nallow_loading_unsigned_plugins =\nplugin_admin_enabled = false\n\n# Instalar apenas plugins assinados:\ngrafana-cli plugins install grafana-piechart-panel",
        en: "[plugins]\nallow_loading_unsigned_plugins =\nplugin_admin_enabled = false\n\n# Install signed plugins only:\ngrafana-cli plugins install grafana-piechart-panel",
        stepsPt: [
          "Em `grafana.ini`, deixar `allow_loading_unsigned_plugins` vazio.",
          "Desactivar `plugin_admin_enabled` para evitar instalação ad-hoc pela UI.",
          "Instalar plugins via CLI a partir do catálogo oficial.",
          "Reiniciar Grafana para registar o plugin.",
          "Auditar plugins instalados com `grafana-cli plugins ls`.",
        ],
        stepsEn: [
          "In `grafana.ini`, leave `allow_loading_unsigned_plugins` empty.",
          "Disable `plugin_admin_enabled` to prevent ad-hoc UI installs.",
          "Install plugins via CLI from the official catalog.",
          "Restart Grafana to register the plugin.",
          "Audit installed plugins with `grafana-cli plugins ls`.",
        ],
      },
    },
    {
      kws: ["alert", "alerta", "contact point", "notification"],
      ex: {
        title: "Alerting unificado + contact point",
        pt: "Alerting → Contact points → New\nType: Slack | URL: $__env{SLACK_WEBHOOK}\nNotification policies:\n  - matcher: severity = critical\n    receiver: slack-soc-critical",
        en: "Alerting → Contact points → New\nType: Slack | URL: $__env{SLACK_WEBHOOK}\nNotification policies:\n  - matcher: severity = critical\n    receiver: slack-soc-critical",
        stepsPt: [
          "Criar Contact point (Slack/Teams/PagerDuty/Email).",
          "Definir Notification policy raiz e child policies por equipa.",
          "Adicionar matchers por labels (severity, team, env).",
          "Configurar mute timings para janelas de manutenção.",
          "Testar com alerta sintético (`for: 1m`) antes de produção.",
        ],
        stepsEn: [
          "Create a Contact point (Slack/Teams/PagerDuty/Email).",
          "Define the root Notification policy and per-team child policies.",
          "Add label matchers (severity, team, env).",
          "Configure mute timings for maintenance windows.",
          "Test with a synthetic alert (`for: 1m`) before production.",
        ],
      },
    },
    {
      kws: ["dashboard", "tag", "folder", "variable"],
      ex: {
        title: "Folder + RBAC + tags",
        pt: "Folder: SRE\n  Permissions: Team SRE = Edit, Team Dev = View\n  Dashboard tags: ['sre','prod','golden-signals']\n  Variables: $env (refresh: On time-range change)",
        en: "Folder: SRE\n  Permissions: Team SRE = Edit, Team Dev = View\n  Dashboard tags: ['sre','prod','golden-signals']\n  Variables: $env (refresh: On time-range change)",
        stepsPt: [
          "Criar Folder por equipa/produto (ex.: SRE).",
          "Definir Permissions por Team (least privilege).",
          "Aplicar tags consistentes (env, equipa, tipo).",
          "Adicionar Template Variables com refresh on time-range change.",
          "Versionar JSON do dashboard em Git.",
        ],
        stepsEn: [
          "Create a Folder per team/product (e.g. SRE).",
          "Set Permissions per Team (least privilege).",
          "Apply consistent tags (env, team, type).",
          "Add Template Variables with refresh on time-range change.",
          "Version the dashboard JSON in Git.",
        ],
      },
    },
  ],
};

const DEFAULT_EXAMPLE: Record<Tool, ExampleEntry> = {
  zabbix: {
    title: "Aplicar a regra (template Git)",
    pt: "git clone git@git.example.com:obs/zabbix-templates.git\ncd zabbix-templates\n# editar XML do template, commit e abrir PR\ngit checkout -b feat/rule-update\ngit commit -am \"apply rule\"\n# após review:\nzabbix_get -s 10.0.0.20 -k system.uname  # validação manual",
    en: "git clone git@git.example.com:obs/zabbix-templates.git\ncd zabbix-templates\n# edit template XML, commit and open PR\ngit checkout -b feat/rule-update\ngit commit -am \"apply rule\"\n# after review:\nzabbix_get -s 10.0.0.20 -k system.uname  # manual validation",
    stepsPt: [
      "Clonar o repositório de templates versionados.",
      "Criar branch e aplicar a alteração que a regra exige.",
      "Abrir Pull Request com descrição e impacto.",
      "Após review, importar o template no Frontend (Configuration → Templates → Import).",
      "Validar com `zabbix_get` ou nos Latest data do host de teste.",
    ],
    stepsEn: [
      "Clone the versioned templates repository.",
      "Create a branch and apply the change required by the rule.",
      "Open a Pull Request describing scope and impact.",
      "After review, import the template in the Frontend (Configuration → Templates → Import).",
      "Validate with `zabbix_get` or via Latest data on the test host.",
    ],
  },
  grafana: {
    title: "Aplicar a regra (provisioning Git)",
    pt: "git clone git@git.example.com:obs/grafana.git\n# alterar provisioning/, dashboards/ ou grafana.ini\ngit commit -am \"apply rule\"\n# pipeline aplica via Ansible/Helm:\nkubectl rollout restart deploy/grafana",
    en: "git clone git@git.example.com:obs/grafana.git\n# edit provisioning/, dashboards/ or grafana.ini\ngit commit -am \"apply rule\"\n# pipeline applies via Ansible/Helm:\nkubectl rollout restart deploy/grafana",
    stepsPt: [
      "Clonar o repositório de configuração do Grafana.",
      "Aplicar a alteração nos ficheiros de provisioning ou `grafana.ini`.",
      "Commit + PR com descrição da regra e impacto.",
      "Pipeline (Ansible/Helm/Argo) aplica em ambiente de teste.",
      "Validar em Grafana → Connections / Administration e promover para produção.",
    ],
    stepsEn: [
      "Clone the Grafana configuration repository.",
      "Apply the change in provisioning files or `grafana.ini`.",
      "Commit + PR describing the rule and impact.",
      "Pipeline (Ansible/Helm/Argo) deploys to staging.",
      "Validate in Grafana → Connections / Administration and promote to production.",
    ],
  },
};

function genericSteps(rulePt: string, ruleEn: string): { pt: string[]; en: string[] } {
  return {
    pt: [
      `Identificar o âmbito da regra «${rulePt}» (que hosts, templates, ambientes ou dashboards são abrangidos).`,
      "Validar pré-requisitos (versão suportada, permissões de admin, backup do template/dashboard antes de mudar).",
      "Aplicar a alteração primeiro num ambiente de laboratório/staging.",
      "Verificar o resultado: dados corretos, sem alertas falsos, sem regressões de performance.",
      "Documentar a alteração e abrir change/PR para promover a produção.",
    ],
    en: [
      `Identify the scope of the rule “${ruleEn}” (which hosts, templates, environments or dashboards are covered).`,
      "Validate prerequisites (supported version, admin permissions, backup of template/dashboard before changing).",
      "Apply the change first in a lab/staging environment.",
      "Verify the result: correct data, no false alerts, no performance regressions.",
      "Document the change and open a change/PR to promote it to production.",
    ],
  };
}

export function buildRuleExplain(rulePt: string, ruleEn: string, tool: Tool): RuleExplain {
  const haystack = `${rulePt} ${ruleEn}`.toLowerCase();
  const match = EXAMPLES[tool].find(({ kws }) => kws.some(k => haystack.includes(k)));
  const ex = match ? match.ex : DEFAULT_EXAMPLE[tool];
  const generic = genericSteps(rulePt, ruleEn);
  return {
    stepsPt: generic.pt,
    stepsEn: generic.en,
    exampleTitle: ex.title,
    examplePt: ex.pt,
    exampleEn: ex.en,
    exampleStepsPt: ex.stepsPt,
    exampleStepsEn: ex.stepsEn,
  };
}
