import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink, ShieldAlert, BookOpen, Settings2, Code2 } from "lucide-react";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";

const RULES = [
  { pt: "Activar Grafana Enterprise/OSS com TLS no listener", en: "Enable Grafana OSS/Enterprise with TLS on listener" },
  { pt: "Forçar HTTPS via reverse-proxy Nginx/Traefik", en: "Force HTTPS via Nginx/Traefik reverse-proxy" },
  { pt: "Definir admin password forte (não 'admin/admin')", en: "Set strong admin password (no 'admin/admin')" },
  { pt: "Activar Anonymous=false em produção", en: "Disable Anonymous in production" },
  { pt: "Integrar SSO via OAuth/OIDC (Keycloak, Azure AD, Okta)", en: "Integrate SSO via OAuth/OIDC (Keycloak, Azure AD, Okta)" },
  { pt: "Forçar SAML com IdP corporativo + 2FA", en: "Enforce SAML with corporate IdP + 2FA" },
  { pt: "Provisionamento de Org/Team via auto_assign_org_role", en: "Provision Org/Team via auto_assign_org_role" },
  { pt: "RBAC granular (Viewer/Editor/Admin) por Folder", en: "Granular RBAC (Viewer/Editor/Admin) per Folder" },
  { pt: "Activar Service Accounts em vez de API keys", en: "Use Service Accounts instead of API keys" },
  { pt: "Rotacionar tokens de Service Account a cada 90d", en: "Rotate Service Account tokens every 90d" },
  { pt: "Restringir CORS allowed_origins", en: "Restrict CORS allowed_origins" },
  { pt: "Activar Cookie SameSite=strict + Secure", en: "Enable Cookie SameSite=strict + Secure" },
  { pt: "Configurar CSP no reverse-proxy", en: "Configure CSP at reverse-proxy" },
  { pt: "Limitar login attempts (login_maximum_inactive_lifetime)", en: "Limit login attempts" },
  { pt: "Bloquear assinatura de plugins não verificados", en: "Block unsigned plugin loading" },
  { pt: "Activar plugin signing verification", en: "Enable plugin signing verification" },
  { pt: "Versionar dashboards via Grafonnet/JSONnet", en: "Version dashboards via Grafonnet/JSONnet" },
  { pt: "Usar Provisioning YAML para datasources/dashboards", en: "Use Provisioning YAML for datasources/dashboards" },
  { pt: "Folder structure por equipa/produto", en: "Folder structure per team/product" },
  { pt: "Definir Tags consistentes em dashboards", en: "Define consistent Dashboard Tags" },
  { pt: "Activar Variables com refresh on time-range change", en: "Enable Variables with refresh on time-range change" },
  { pt: "Usar Template Variables com regex de filtragem", en: "Use Template Variables with filter regex" },
  { pt: "Definir Default time-range adequado por dashboard", en: "Define appropriate default time-range per dashboard" },
  { pt: "Activar Auto-refresh mínimo de 30s", en: "Enable minimum 30s Auto-refresh" },
  { pt: "Limitar Max data points (perf)", en: "Limit Max data points (perf)" },
  { pt: "Usar Query caching (Enterprise) por datasource", en: "Use Query caching (Enterprise) per datasource" },
  { pt: "Configurar datasource Prometheus com TLS+Bearer", en: "Configure Prometheus datasource with TLS+Bearer" },
  { pt: "Activar Recording rules em Prometheus para queries pesadas", en: "Enable Prometheus Recording rules for heavy queries" },
  { pt: "Usar PromQL com rate()[5m] e avoid subqueries longas", en: "Use rate()[5m] PromQL and avoid long subqueries" },
  { pt: "Datasource Loki com label cardinality controlada", en: "Loki datasource with controlled label cardinality" },
  { pt: "Configurar LogQL com line filters antes de label filters", en: "Use LogQL line filters before label filters" },
  { pt: "Datasource Elasticsearch com index pattern por dia", en: "Elasticsearch datasource with daily index pattern" },
  { pt: "Activar Trace correlation (Tempo/Jaeger)", en: "Enable Trace correlation (Tempo/Jaeger)" },
  { pt: "Configurar Exemplars Prometheus → Tempo", en: "Configure Exemplars Prometheus → Tempo" },
  { pt: "Usar Mixed datasource para correlação metric/log/trace", en: "Use Mixed datasource for metric/log/trace correlation" },
  { pt: "Definir Alerting unificado (Grafana 9+)", en: "Define unified Alerting (Grafana 9+)" },
  { pt: "Migrar legacy alerts para Unified Alerting", en: "Migrate legacy alerts to Unified Alerting" },
  { pt: "Configurar Contact points (PagerDuty/Slack/Email)", en: "Configure Contact points (PagerDuty/Slack/Email)" },
  { pt: "Definir Notification policies por severidade", en: "Define Notification policies per severity" },
  { pt: "Activar Mute timings para janelas de manutenção", en: "Enable Mute timings for maintenance windows" },
  { pt: "Usar Silences ad-hoc com TTL curto", en: "Use ad-hoc Silences with short TTL" },
  { pt: "Definir Alert rules com for: 5m mínimo", en: "Define Alert rules with for: 5m minimum" },
  { pt: "Configurar No data state explicitamente", en: "Configure No data state explicitly" },
  { pt: "Activar Alert grouping para reduzir ruído", en: "Enable Alert grouping to reduce noise" },
  { pt: "Definir Templated annotations com runbook URL", en: "Define Templated annotations with runbook URL" },
  { pt: "Backup diário de DB Grafana (sqlite/postgres/mysql)", en: "Daily Grafana DB backup (sqlite/postgres/mysql)" },
  { pt: "Migrar de SQLite para PostgreSQL em produção", en: "Migrate from SQLite to PostgreSQL in production" },
  { pt: "Activar HA com 2+ réplicas + DB partilhada", en: "Enable HA with 2+ replicas + shared DB" },
  { pt: "Usar Image renderer service em container separado", en: "Use Image renderer service in separate container" },
  { pt: "Configurar Reporting (Enterprise) PDF semanal", en: "Configure Reporting (Enterprise) weekly PDF" },
  { pt: "Activar Audit log (Enterprise) → SIEM", en: "Enable Audit log (Enterprise) → SIEM" },
  { pt: "Restringir admin/api endpoints por IP allow-list", en: "Restrict admin/api endpoints by IP allow-list" },
  { pt: "Bloquear /metrics endpoint a leitores externos", en: "Block /metrics endpoint from external readers" },
  { pt: "Auditar plugins instalados trimestralmente", en: "Quarterly audit of installed plugins" },
  { pt: "Activar plugin allow-list (allow_loading_unsigned_plugins=)", en: "Enable plugin allow-list" },
  { pt: "Restringir Sandbox de plugins (frontend)", en: "Restrict frontend Plugin Sandbox" },
  { pt: "Usar Public dashboards apenas com expiry curto", en: "Use Public dashboards only with short expiry" },
  { pt: "Bloquear Snapshot externo (snapshots.external_enabled=false)", en: "Block external Snapshots (snapshots.external_enabled=false)" },
  { pt: "Configurar Data source permissions por team", en: "Configure per-team Data source permissions" },
  { pt: "Activar Query inspector para troubleshooting", en: "Enable Query inspector for troubleshooting" },
  { pt: "Definir Time zone organizacional", en: "Define organizational Time zone" },
  { pt: "Standardizar Color schemes por tipo de painel", en: "Standardize Color schemes per panel type" },
  { pt: "Usar Threshold colors consistentes com SLO", en: "Use Threshold colors consistent with SLO" },
  { pt: "Activar Light/Dark theme por user preference", en: "Enable Light/Dark theme per user preference" },
  { pt: "Definir Home dashboard por team", en: "Define Home dashboard per team" },
  { pt: "Configurar Notifier para incidents (OnCall)", en: "Configure Notifier for incidents (OnCall)" },
  { pt: "Integrar com Grafana OnCall para escalation", en: "Integrate with Grafana OnCall for escalation" },
  { pt: "Usar Grafana Incident para post-mortems", en: "Use Grafana Incident for post-mortems" },
  { pt: "Activar SLO with Sloth/Pyrra recording rules", en: "Enable SLO with Sloth/Pyrra recording rules" },
  { pt: "Definir Error budget burn alerts", en: "Define Error budget burn alerts" },
  { pt: "Configurar Multi-window multi-burn-rate alerts", en: "Configure Multi-window multi-burn-rate alerts" },
  { pt: "Usar Stat panel para KPI summary", en: "Use Stat panel for KPI summary" },
  { pt: "Usar Time series panel para tendências", en: "Use Time series panel for trends" },
  { pt: "Usar Bar gauge para SLO compliance", en: "Use Bar gauge for SLO compliance" },
  { pt: "Usar Heatmap para distribuições de latência", en: "Use Heatmap for latency distributions" },
  { pt: "Usar Histogram para análise de cardinality", en: "Use Histogram for cardinality analysis" },
  { pt: "Activar Annotations linkadas a deploys", en: "Enable Annotations linked to deploys" },
  { pt: "Integrar com GitHub Actions/GitLab via webhook → Annotations", en: "Integrate GitHub Actions/GitLab via webhook → Annotations" },
  { pt: "Definir Dashboard refresh ≥30s para reduzir carga", en: "Set Dashboard refresh ≥30s to reduce load" },
  { pt: "Limitar nº de Panels por dashboard (<30)", en: "Limit number of Panels per dashboard (<30)" },
  { pt: "Activar Lazy loading de panels invisíveis", en: "Enable Lazy loading of invisible panels" },
  { pt: "Usar Repeat panels com cuidado (cardinality)", en: "Use Repeat panels carefully (cardinality)" },
  { pt: "Documentar SLO/SLI em README do Folder", en: "Document SLO/SLI in Folder README" },
  { pt: "Treinar utilizadores em Explore para queries ad-hoc", en: "Train users on Explore for ad-hoc queries" },
  { pt: "Activar Query history e shared queries", en: "Enable Query history and shared queries" },
  { pt: "Usar Transformations para formatação no front-end", en: "Use Transformations for front-end formatting" },
  { pt: "Aplicar Field overrides por unidade (bytes/ms)", en: "Apply per-unit Field overrides (bytes/ms)" },
  { pt: "Configurar Dashboard variables com chained variables", en: "Configure Dashboard variables with chained variables" },
  { pt: "Validar dashboards com grafana-toolkit em CI", en: "Validate dashboards with grafana-toolkit in CI" },
  { pt: "Versionar via Git + provisioning auto-pull", en: "Version via Git + provisioning auto-pull" },
  { pt: "Backup de dashboards via API (curl + jq)", en: "Backup dashboards via API (curl + jq)" },
  { pt: "Activar Snapshot interno só para sharing curto", en: "Enable internal Snapshot only for short-term sharing" },
  { pt: "Usar Permissions inheritance em folders", en: "Use Permissions inheritance in folders" },
  { pt: "Definir Quotas por org (max dashboards, alerts)", en: "Set Quotas per org (max dashboards, alerts)" },
  { pt: "Limitar uploads de plugins a admins", en: "Limit plugin uploads to admins" },
  { pt: "Forçar TLS Min v1.2 no servidor", en: "Force TLS Min v1.2 on server" },
  { pt: "Activar HSTS no reverse-proxy", en: "Enable HSTS on reverse-proxy" },
  { pt: "Auditar acesso a datasources sensíveis (BD prod)", en: "Audit access to sensitive datasources (prod DB)" },
  { pt: "Mascaramento de dados PII em logs (Loki)", en: "Mask PII data in logs (Loki)" },
  { pt: "Configurar log_level=warn em produção", en: "Set log_level=warn in production" },
  { pt: "Encaminhar logs do Grafana para SIEM", en: "Forward Grafana logs to SIEM" },
  { pt: "Monitorizar Grafana com Prometheus exporter próprio", en: "Monitor Grafana with its own Prometheus exporter" },
  { pt: "Configurar self-monitoring dashboard (queries/sec, errors)", en: "Configure self-monitoring dashboard" },
  { pt: "Usar feature_toggles com cuidado em produção", en: "Use feature_toggles cautiously in production" },
  { pt: "Documentar runbooks em Folder description", en: "Document runbooks in Folder description" }
];

const EXAMPLES = [
  { title: "Reverse proxy Nginx", code: "server { listen 443 ssl; server_name grafana.example.com;\n  ssl_certificate /etc/ssl/grafana.crt;\n  location / { proxy_pass http://127.0.0.1:3000; proxy_set_header Host $host; }\n}" },
  { title: "grafana.ini — security", code: "[security]\nadmin_password = $__file{/etc/grafana/admin_pwd}\ncookie_secure = true\ncookie_samesite = strict\nstrict_transport_security = true\nallow_embedding = false" },
  { title: "Disable anonymous", code: "[auth.anonymous]\nenabled = false" },
  { title: "OIDC config", code: "[auth.generic_oauth]\nenabled = true\nclient_id = grafana\nclient_secret = $__env{OIDC_SECRET}\nauth_url = https://idp/auth\ntoken_url = https://idp/token\napi_url = https://idp/userinfo" },
  { title: "SAML config", code: "[auth.saml]\nenabled = true\ncertificate_path = /etc/grafana/saml.crt\nprivate_key_path = /etc/grafana/saml.key\nidp_metadata_url = https://idp/metadata" },
  { title: "Provisioning datasource (YAML)", code: "apiVersion: 1\ndatasources:\n  - name: Prometheus\n    type: prometheus\n    url: https://prom:9090\n    jsonData:\n      tlsAuth: true\n    secureJsonData:\n      httpHeaderValue1: Bearer $__env{PROM_TOKEN}" },
  { title: "Provisioning dashboard", code: "apiVersion: 1\nproviders:\n  - name: default\n    folder: SRE\n    type: file\n    options:\n      path: /var/lib/grafana/dashboards" },
  { title: "Service account token (API)", code: "curl -H \"Authorization: Bearer $TOKEN\" https://grafana/api/dashboards/uid/abc" },
  { title: "Backup dashboards", code: "for uid in $(curl -s -H \"Authorization: Bearer $T\" https://g/api/search?type=dash-db | jq -r .[].uid); do curl -s -H \"Authorization: Bearer $T\" https://g/api/dashboards/uid/$uid > $uid.json; done" },
  { title: "Promtail → Loki client", code: "clients:\n  - url: https://loki:3100/loki/api/v1/push\n    tls_config: { ca_file: /etc/ssl/ca.pem }" },
  { title: "LogQL line filter primeiro", code: "{job=\"nginx\"} |= \"500\" | json | latency > 1s" },
  { title: "PromQL rate", code: "rate(http_requests_total{job=\"api\"}[5m])" },
  { title: "Recording rule", code: "groups:\n - name: api\n   rules:\n   - record: job:http_requests:rate5m\n     expr: sum by (job) (rate(http_requests_total[5m]))" },
  { title: "Alert rule (unified)", code: "expr: rate(http_5xx[5m]) > 0.05\nfor: 5m\nlabels: { severity: critical }\nannotations: { runbook: https://wiki/api-5xx }" },
  { title: "Mute timing", code: "mute_time_intervals:\n  - name: maintenance\n    time_intervals:\n      - times: [{start_time: \"02:00\", end_time: \"04:00\"}]\n        weekdays: [\"sunday\"]" },
  { title: "Notification policy", code: "route:\n  receiver: pager\n  group_by: [alertname, severity]\n  routes:\n    - matchers: [severity=\"critical\"]\n      receiver: pagerduty" },
  { title: "Contact point Slack", code: "name: slack-soc\ntype: slack\nsettings: { url: https://hooks.slack.com/..., title: \"{{ .CommonLabels.alertname }}\" }" },
  { title: "Image renderer service (Docker)", code: "docker run -d --name renderer -p 8081:8081 grafana/grafana-image-renderer:latest" },
  { title: "HA Postgres datasource for Grafana", code: "[database]\ntype = postgres\nhost = pg.example.com:5432\nname = grafana\nuser = grafana\nssl_mode = require" },
  { title: "Quotas", code: "[quota]\nenabled = true\norg_dashboard = 200\norg_alert_rule = 100" },
  { title: "Public dashboards expiry", code: "Public dashboard: time selection enabled, expiry 7 days" },
  { title: "Snapshot disabled external", code: "[snapshots]\nexternal_enabled = false" },
  { title: "Plugin allow-list", code: "[plugins]\nallow_loading_unsigned_plugins = \"\"\nplugin_admin_enabled = false" },
  { title: "Dashboard JSON com tags", code: "\"tags\": [\"sre\",\"prod\",\"slo\"], \"timezone\": \"Europe/Lisbon\"" },
  { title: "Variable Prometheus", code: "Name: instance\nQuery: label_values(node_cpu_seconds_total, instance)\nRefresh: On Time Range Change" },
  { title: "Threshold colors SLO", code: "Steps: 0=red, 99=yellow, 99.9=green" },
  { title: "Heatmap latency", code: "Datasource Prometheus: histogram_quantile(0.95, sum by (le) (rate(http_duration_bucket[5m])))" },
  { title: "Annotations from deploy", code: "POST /api/annotations { \"tags\":[\"deploy\"], \"text\":\"v1.2.3\", \"time\": ts_ms }" },
  { title: "Trace correlation Tempo", code: "Datasource Tempo → Trace to logs → Loki query: {pod=\"$pod\"} |= \"$traceID\"" },
  { title: "Exemplars Prometheus", code: "Datasource Prometheus → Exemplars: enabled, link to Tempo" },
  { title: "Mixed datasource", code: "Panel datasource: -- Mixed -- → Query A=Prom, Query B=Loki" },
  { title: "Transformations", code: "Reduce → calculate Mean per series → Filter rows by name" },
  { title: "Field overrides", code: "Override: Field {name=latency_ms} → Unit: ms, Decimals: 2" },
  { title: "Repeat panels", code: "Panel options → Repeat by variable: instance (cuidado com cardinality)" },
  { title: "Stat panel KPI", code: "Reduce: last, Color: thresholds, Sparkline: enabled" },
  { title: "Bar gauge SLO", code: "Display: gradient, Orientation: horizontal, Min=0 Max=100" },
  { title: "CSP at Nginx", code: "add_header Content-Security-Policy \"default-src 'self'; script-src 'self' 'unsafe-eval'\";" },
  { title: "HSTS at Nginx", code: "add_header Strict-Transport-Security \"max-age=63072000; includeSubDomains\" always;" },
  { title: "Block /metrics externally", code: "location /metrics { allow 10.0.0.0/8; deny all; proxy_pass http://127.0.0.1:3000; }" },
  { title: "OnCall integration", code: "Grafana OnCall → Integration: Grafana Alerting → escalation chain L1→L2→Manager" },
  { title: "Sloth SLO", code: "sloth generate -i slo.yaml -o slo-rules.yaml  # gera recording+alerting rules" },
  { title: "Multi-burn-rate alert", code: "expr: (slo:burnrate1h > 14.4) and (slo:burnrate5m > 14.4)" },
  { title: "Grafana CLI plugin install", code: "grafana-cli plugins install grafana-piechart-panel" },
  { title: "Audit log forward", code: "[log]\nmode = console file\n[log.file]\nlevel = info\nlog_rotate = true" },
  { title: "Self monitoring", code: "Datasource Prometheus → query grafana_http_request_duration_seconds_bucket" },
  { title: "Anonymous dashboard org-scoped", code: "[auth.anonymous]\nenabled = true\norg_name = Public\norg_role = Viewer" },
  { title: "RBAC folder permissions", code: "Folder SRE → Team SRE: Edit; Team Dev: View" },
  { title: "Grafonnet dashboard", code: "local g = import \"grafana.libsonnet\";\ng.dashboard.new(\"API SLO\").addPanel(g.statPanel.new(\"Availability\"))" },
  { title: "CI dashboards JSON validation", code: "jq empty dashboards/*.json && grafana-toolkit dashboard:lint" },
  { title: "Image renderer secret", code: "[rendering]\nserver_url = http://renderer:8081/render\ncallback_url = http://grafana:3000/" },
  { title: "Reporting (Enterprise)", code: "Reports → New → Schedule: weekly Mon 08:00 → PDF → email distribution list" },
  { title: "Login throttling", code: "[security]\nlogin_maximum_inactive_lifetime_duration = 7d" }
];

export default function GrafanaCenterPage() {
  const { t, pick } = useLang();
  return (
    <ItsmShell>
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.18em] font-mono mb-1" style={{ color: "#f46800" }}>
          ITSM · Monitoring
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Grafana</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">{pick("Grafana é a plataforma open-source líder de visualização e alerting unificado para métricas, logs e traces, com integração nativa com Prometheus, Loki, Tempo, Elasticsearch, InfluxDB, Postgres, MySQL e dezenas de fontes adicionais.", "Grafana is the leading open-source platform for unified visualization and alerting on metrics, logs and traces, with native integration for Prometheus, Loki, Tempo, Elasticsearch, InfluxDB, Postgres, MySQL and many other sources.")}</p>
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
            <p>{pick("Grafana é a plataforma open-source líder de visualização e alerting unificado para métricas, logs e traces, com integração nativa com Prometheus, Loki, Tempo, Elasticsearch, InfluxDB, Postgres, MySQL e dezenas de fontes adicionais.", "Grafana is the leading open-source platform for unified visualization and alerting on metrics, logs and traces, with native integration for Prometheus, Loki, Tempo, Elasticsearch, InfluxDB, Postgres, MySQL and many other sources.")}</p>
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
              <div className="text-xs font-mono uppercase tracking-wider mb-2" style={{ color: "#f46800" }}>{e.title}</div>
              <pre className="text-xs bg-secondary/40 rounded-md p-3 overflow-x-auto whitespace-pre-wrap text-foreground/90">{e.code}</pre>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="link" className="mt-4">
          <a href={"https://grafana.com"} target="_blank" rel="noopener noreferrer"
             className="block rounded-xl border border-border/60 bg-card/60 p-5 hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-2 text-foreground font-semibold">
              <ExternalLink className="h-4 w-4" />
              {t("Site oficial de", "Official site of")} Grafana
            </div>
            <div className="text-sm text-muted-foreground mt-1 break-all">https://grafana.com</div>
          </a>
        </TabsContent>

        <TabsContent value="legal" className="mt-4">
          <div className="rounded-xl border border-warning/30 bg-warning/5 p-5 text-sm leading-relaxed">
            <div className="font-semibold text-warning mb-2">{t("Aviso legal · Educativo", "Legal notice · Educational")}</div>
            <ul className="list-disc pl-5 space-y-1.5 text-foreground/85">
              <li>{t("Conteúdos meramente educativos. Grafana é marca registada do respetivo fabricante.", "Content for educational purposes only. Grafana is a registered trademark of its vendor.")}</li>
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
