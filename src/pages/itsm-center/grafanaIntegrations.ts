// Auto-generated. 200 educational integrations for Grafana with parallel PT/EN content.
export const GRAFANA_INTEGRATIONS = [
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Active Directory (AD)",
    "descPt": "Monitorar serviços de diretório.",
    "descEn": "Directory services monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Active Directory (AD) no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Active Directory (AD)' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Active Directory (AD)' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Active Directory (AD)' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Active Directory (AD) in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Active Directory (AD)' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Active Directory (AD)' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Active Directory (AD)' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Active Directory (AD) (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Active Directory (AD)'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Active Directory (AD)' (Test) e ajustar autenticação (ACTIVE_DIRECTORY_AD_TOKEN via env var).",
      "Importar dashboard oficial para 'Active Directory (AD)' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Active Directory (AD)'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Active Directory (AD) (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Active Directory (AD)' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Active Directory (AD)' (Test) and tune authentication (ACTIVE_DIRECTORY_AD_TOKEN via env var).",
      "Import the official dashboard for 'Active Directory (AD)' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Active Directory (AD)'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Airbrake",
    "descPt": "Erros em produção.",
    "descEn": "Production error tracking.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Airbrake no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Airbrake' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Airbrake' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Airbrake' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Airbrake in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Airbrake' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Airbrake' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Airbrake' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Airbrake (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Airbrake'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Airbrake' (Test) e ajustar autenticação (AIRBRAKE_TOKEN via env var).",
      "Importar dashboard oficial para 'Airbrake' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Airbrake'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Airbrake (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Airbrake' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Airbrake' (Test) and tune authentication (AIRBRAKE_TOKEN via env var).",
      "Import the official dashboard for 'Airbrake' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Airbrake'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "AlertOps",
    "descPt": "Roteamento de alertas multi-equipa.",
    "descEn": "Multi-team alert routing.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para AlertOps no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'AlertOps' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'AlertOps' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'AlertOps' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for AlertOps in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'AlertOps' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'AlertOps' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'AlertOps' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para AlertOps (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'AlertOps'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'AlertOps' (Test) e ajustar autenticação (ALERTOPS_TOKEN via env var).",
      "Importar dashboard oficial para 'AlertOps' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'AlertOps'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for AlertOps (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'AlertOps' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'AlertOps' (Test) and tune authentication (ALERTOPS_TOKEN via env var).",
      "Import the official dashboard for 'AlertOps' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'AlertOps'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "Amazon CloudWatch",
    "descPt": "Monitorar métricas AWS.",
    "descEn": "Monitor AWS metrics.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Amazon CloudWatch no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Amazon CloudWatch' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Amazon CloudWatch' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Amazon CloudWatch' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Amazon CloudWatch in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Amazon CloudWatch' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Amazon CloudWatch' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Amazon CloudWatch' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Amazon CloudWatch (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Amazon CloudWatch'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Amazon CloudWatch' (Test) e ajustar autenticação (AMAZON_CLOUDWATCH_TOKEN via env var).",
      "Importar dashboard oficial para 'Amazon CloudWatch' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Amazon CloudWatch'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Amazon CloudWatch (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Amazon CloudWatch' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Amazon CloudWatch' (Test) and tune authentication (AMAZON_CLOUDWATCH_TOKEN via env var).",
      "Import the official dashboard for 'Amazon CloudWatch' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Amazon CloudWatch'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Email",
    "name": "Amazon SES",
    "descPt": "Envio escalável de e-mails de alerta na AWS.",
    "descEn": "Scalable AWS email alerting.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Amazon SES no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Amazon SES' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Amazon SES' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Amazon SES' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Amazon SES in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Amazon SES' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Amazon SES' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Amazon SES' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Amazon SES (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Amazon SES'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Amazon SES' (Test) e ajustar autenticação (AMAZON_SES_TOKEN via env var).",
      "Importar dashboard oficial para 'Amazon SES' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Amazon SES'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Amazon SES (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Amazon SES' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Amazon SES' (Test) and tune authentication (AMAZON_SES_TOKEN via env var).",
      "Import the official dashboard for 'Amazon SES' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Amazon SES'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "Ansible",
    "descPt": "Automatizar instalação do Zabbix Agent.",
    "descEn": "Automate Zabbix Agent install.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Ansible no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Ansible' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Ansible' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Ansible' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Ansible in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Ansible' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Ansible' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Ansible' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Ansible (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Ansible'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Ansible' (Test) e ajustar autenticação (ANSIBLE_TOKEN via env var).",
      "Importar dashboard oficial para 'Ansible' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Ansible'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Ansible (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Ansible' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Ansible' (Test) and tune authentication (ANSIBLE_TOKEN via env var).",
      "Import the official dashboard for 'Ansible' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Ansible'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "Apache HTTPD",
    "descPt": "Servidor web Apache.",
    "descEn": "Apache web server.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Apache HTTPD no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Apache HTTPD' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Apache HTTPD' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Apache HTTPD' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Apache HTTPD in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Apache HTTPD' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Apache HTTPD' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Apache HTTPD' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Apache HTTPD (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Apache HTTPD'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Apache HTTPD' (Test) e ajustar autenticação (APACHE_HTTPD_TOKEN via env var).",
      "Importar dashboard oficial para 'Apache HTTPD' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Apache HTTPD'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Apache HTTPD (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Apache HTTPD' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Apache HTTPD' (Test) and tune authentication (APACHE_HTTPD_TOKEN via env var).",
      "Import the official dashboard for 'Apache HTTPD' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Apache HTTPD'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria/Filas",
    "name": "Apache Kafka",
    "descPt": "Streaming de eventos para data lake.",
    "descEn": "Event streaming to data lake.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Apache Kafka no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Apache Kafka' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Apache Kafka' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Apache Kafka' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Apache Kafka in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Apache Kafka' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Apache Kafka' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Apache Kafka' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Apache Kafka (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Apache Kafka'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Apache Kafka' (Test) e ajustar autenticação (APACHE_KAFKA_TOKEN via env var).",
      "Importar dashboard oficial para 'Apache Kafka' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Apache Kafka'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Apache Kafka (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Apache Kafka' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Apache Kafka' (Test) and tune authentication (APACHE_KAFKA_TOKEN via env var).",
      "Import the official dashboard for 'Apache Kafka' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Apache Kafka'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "AppDynamics",
    "descPt": "APM empresarial Cisco.",
    "descEn": "Cisco enterprise APM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para AppDynamics no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'AppDynamics' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'AppDynamics' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'AppDynamics' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for AppDynamics in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'AppDynamics' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'AppDynamics' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'AppDynamics' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para AppDynamics (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'AppDynamics'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'AppDynamics' (Test) e ajustar autenticação (APPDYNAMICS_TOKEN via env var).",
      "Importar dashboard oficial para 'AppDynamics' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'AppDynamics'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for AppDynamics (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'AppDynamics' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'AppDynamics' (Test) and tune authentication (APPDYNAMICS_TOKEN via env var).",
      "Import the official dashboard for 'AppDynamics' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'AppDynamics'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Asterisk",
    "descPt": "Monitoramento de VoIP.",
    "descEn": "VoIP monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Asterisk no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Asterisk' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Asterisk' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Asterisk' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Asterisk in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Asterisk' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Asterisk' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Asterisk' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Asterisk (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Asterisk'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Asterisk' (Test) e ajustar autenticação (ASTERISK_TOKEN via env var).",
      "Importar dashboard oficial para 'Asterisk' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Asterisk'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Asterisk (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Asterisk' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Asterisk' (Test) and tune authentication (ASTERISK_TOKEN via env var).",
      "Import the official dashboard for 'Asterisk' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Asterisk'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Atera",
    "descPt": "RMM + helpdesk para MSP.",
    "descEn": "RMM + MSP helpdesk.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Atera no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Atera' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Atera' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Atera' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Atera in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Atera' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Atera' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Atera' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Atera (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Atera'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Atera' (Test) e ajustar autenticação (ATERA_TOKEN via env var).",
      "Importar dashboard oficial para 'Atera' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Atera'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Atera (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Atera' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Atera' (Test) and tune authentication (ATERA_TOKEN via env var).",
      "Import the official dashboard for 'Atera' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Atera'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Status page",
    "name": "Atlassian Statuspage",
    "descPt": "Publicação de incidentes para clientes.",
    "descEn": "Customer-facing incident publishing.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Atlassian Statuspage no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Atlassian Statuspage' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Atlassian Statuspage' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Atlassian Statuspage' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Atlassian Statuspage in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Atlassian Statuspage' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Atlassian Statuspage' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Atlassian Statuspage' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Atlassian Statuspage (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Atlassian Statuspage'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Atlassian Statuspage' (Test) e ajustar autenticação (ATLASSIAN_STATUSPAGE_TOKEN via env var).",
      "Importar dashboard oficial para 'Atlassian Statuspage' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Atlassian Statuspage'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Atlassian Statuspage (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Atlassian Statuspage' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Atlassian Statuspage' (Test) and tune authentication (ATLASSIAN_STATUSPAGE_TOKEN via env var).",
      "Import the official dashboard for 'Atlassian Statuspage' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Atlassian Statuspage'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Autotask PSA",
    "descPt": "PSA Datto/Kaseya.",
    "descEn": "Datto/Kaseya PSA.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Autotask PSA no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Autotask PSA' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Autotask PSA' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Autotask PSA' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Autotask PSA in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Autotask PSA' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Autotask PSA' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Autotask PSA' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Autotask PSA (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Autotask PSA'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Autotask PSA' (Test) e ajustar autenticação (AUTOTASK_PSA_TOKEN via env var).",
      "Importar dashboard oficial para 'Autotask PSA' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Autotask PSA'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Autotask PSA (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Autotask PSA' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Autotask PSA' (Test) and tune authentication (AUTOTASK_PSA_TOKEN via env var).",
      "Import the official dashboard for 'Autotask PSA' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Autotask PSA'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Auvik",
    "descPt": "Monitorização cloud-based para MSP.",
    "descEn": "Cloud-based MSP monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Auvik no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Auvik' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Auvik' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Auvik' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Auvik in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Auvik' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Auvik' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Auvik' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Auvik (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Auvik'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Auvik' (Test) e ajustar autenticação (AUVIK_TOKEN via env var).",
      "Importar dashboard oficial para 'Auvik' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Auvik'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Auvik (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Auvik' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Auvik' (Test) and tune authentication (AUVIK_TOKEN via env var).",
      "Import the official dashboard for 'Auvik' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Auvik'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "AWS S3",
    "descPt": "Armazenar backups da BD Zabbix.",
    "descEn": "Store Zabbix DB backups.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para AWS S3 no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'AWS S3' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'AWS S3' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'AWS S3' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for AWS S3 in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'AWS S3' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'AWS S3' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'AWS S3' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para AWS S3 (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'AWS S3'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'AWS S3' (Test) e ajustar autenticação (AWS_S3_TOKEN via env var).",
      "Importar dashboard oficial para 'AWS S3' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'AWS S3'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for AWS S3 (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'AWS S3' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'AWS S3' (Test) and tune authentication (AWS_S3_TOKEN via env var).",
      "Import the official dashboard for 'AWS S3' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'AWS S3'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "DevOps/SCM",
    "name": "Azure DevOps",
    "descPt": "ALM Azure DevOps.",
    "descEn": "Azure DevOps ALM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Azure DevOps no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Azure DevOps' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Azure DevOps' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Azure DevOps' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Azure DevOps in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Azure DevOps' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Azure DevOps' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Azure DevOps' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Azure DevOps (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Azure DevOps'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Azure DevOps' (Test) e ajustar autenticação (AZURE_DEVOPS_TOKEN via env var).",
      "Importar dashboard oficial para 'Azure DevOps' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Azure DevOps'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Azure DevOps (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Azure DevOps' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Azure DevOps' (Test) and tune authentication (AZURE_DEVOPS_TOKEN via env var).",
      "Import the official dashboard for 'Azure DevOps' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Azure DevOps'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Backup",
    "name": "Bacula",
    "descPt": "Backup empresarial open-source.",
    "descEn": "Open-source enterprise backup.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Bacula no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Bacula' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Bacula' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Bacula' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Bacula in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Bacula' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Bacula' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Bacula' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Bacula (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Bacula'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Bacula' (Test) e ajustar autenticação (BACULA_TOKEN via env var).",
      "Importar dashboard oficial para 'Bacula' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Bacula'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Bacula (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Bacula' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Bacula' (Test) and tune authentication (BACULA_TOKEN via env var).",
      "Import the official dashboard for 'Bacula' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Bacula'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Backup",
    "name": "Bareos",
    "descPt": "Fork do Bacula.",
    "descEn": "Bacula fork.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Bareos no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Bareos' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Bareos' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Bareos' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Bareos in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Bareos' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Bareos' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Bareos' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Bareos (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Bareos'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Bareos' (Test) e ajustar autenticação (BAREOS_TOKEN via env var).",
      "Importar dashboard oficial para 'Bareos' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Bareos'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Bareos (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Bareos' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Bareos' (Test) and tune authentication (BAREOS_TOKEN via env var).",
      "Import the official dashboard for 'Bareos' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Bareos'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "Better Stack",
    "descPt": "Alerting e on-call simplificados.",
    "descEn": "Simplified alerting and on-call.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Better Stack no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Better Stack' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Better Stack' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Better Stack' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Better Stack in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Better Stack' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Better Stack' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Better Stack' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Better Stack (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Better Stack'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Better Stack' (Test) e ajustar autenticação (BETTER_STACK_TOKEN via env var).",
      "Importar dashboard oficial para 'Better Stack' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Better Stack'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Better Stack (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Better Stack' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Better Stack' (Test) and tune authentication (BETTER_STACK_TOKEN via env var).",
      "Import the official dashboard for 'Better Stack' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Better Stack'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Bugsnag",
    "descPt": "Erros em apps web/mobile.",
    "descEn": "Web/mobile app errors.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Bugsnag no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Bugsnag' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Bugsnag' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Bugsnag' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Bugsnag in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Bugsnag' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Bugsnag' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Bugsnag' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Bugsnag (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Bugsnag'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Bugsnag' (Test) e ajustar autenticação (BUGSNAG_TOKEN via env var).",
      "Importar dashboard oficial para 'Bugsnag' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Bugsnag'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Bugsnag (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Bugsnag' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Bugsnag' (Test) and tune authentication (BUGSNAG_TOKEN via env var).",
      "Import the official dashboard for 'Bugsnag' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Bugsnag'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Status page",
    "name": "Cachet",
    "descPt": "Status page open-source.",
    "descEn": "Open-source status page.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Cachet no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Cachet' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Cachet' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Cachet' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Cachet in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Cachet' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Cachet' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Cachet' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Cachet (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Cachet'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Cachet' (Test) e ajustar autenticação (CACHET_TOKEN via env var).",
      "Importar dashboard oficial para 'Cachet' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Cachet'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Cachet (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Cachet' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Cachet' (Test) and tune authentication (CACHET_TOKEN via env var).",
      "Import the official dashboard for 'Cachet' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Cachet'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Cacti",
    "descPt": "Gráficos RRD/SNMP.",
    "descEn": "RRD/SNMP graphing.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Cacti no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Cacti' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Cacti' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Cacti' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Cacti in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Cacti' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Cacti' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Cacti' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Cacti (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Cacti'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Cacti' (Test) e ajustar autenticação (CACTI_TOKEN via env var).",
      "Importar dashboard oficial para 'Cacti' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Cacti'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Cacti (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Cacti' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Cacti' (Test) and tune authentication (CACTI_TOKEN via env var).",
      "Import the official dashboard for 'Cacti' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Cacti'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "Caddy",
    "descPt": "Servidor web com TLS auto.",
    "descEn": "Auto-TLS web server.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Caddy no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Caddy' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Caddy' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Caddy' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Caddy in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Caddy' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Caddy' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Caddy' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Caddy (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Caddy'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Caddy' (Test) e ajustar autenticação (CADDY_TOKEN via env var).",
      "Importar dashboard oficial para 'Caddy' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Caddy'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Caddy (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Caddy' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Caddy' (Test) and tune authentication (CADDY_TOKEN via env var).",
      "Import the official dashboard for 'Caddy' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Caddy'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Centreon",
    "descPt": "Monitor empresarial.",
    "descEn": "Enterprise monitor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Centreon no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Centreon' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Centreon' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Centreon' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Centreon in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Centreon' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Centreon' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Centreon' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Centreon (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Centreon'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Centreon' (Test) e ajustar autenticação (CENTREON_TOKEN via env var).",
      "Importar dashboard oficial para 'Centreon' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Centreon'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Centreon (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Centreon' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Centreon' (Test) and tune authentication (CENTREON_TOKEN via env var).",
      "Import the official dashboard for 'Centreon' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Centreon'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Storage/NAS",
    "name": "Ceph",
    "descPt": "Object/block/file storage.",
    "descEn": "Object/block/file storage.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Ceph no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Ceph' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Ceph' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Ceph' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Ceph in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Ceph' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Ceph' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Ceph' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Ceph (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Ceph'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Ceph' (Test) e ajustar autenticação (CEPH_TOKEN via env var).",
      "Importar dashboard oficial para 'Ceph' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Ceph'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Ceph (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Ceph' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Ceph' (Test) and tune authentication (CEPH_TOKEN via env var).",
      "Import the official dashboard for 'Ceph' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Ceph'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "Check Point Quantum",
    "descPt": "Firewalls Check Point.",
    "descEn": "Check Point firewalls.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Check Point Quantum no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Check Point Quantum' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Check Point Quantum' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Check Point Quantum' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Check Point Quantum in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Check Point Quantum' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Check Point Quantum' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Check Point Quantum' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Check Point Quantum (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Check Point Quantum'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Check Point Quantum' (Test) e ajustar autenticação (CHECK_POINT_QUANTUM_TOKEN via env var).",
      "Importar dashboard oficial para 'Check Point Quantum' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Check Point Quantum'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Check Point Quantum (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Check Point Quantum' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Check Point Quantum' (Test) and tune authentication (CHECK_POINT_QUANTUM_TOKEN via env var).",
      "Import the official dashboard for 'Check Point Quantum' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Check Point Quantum'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Checkmk",
    "descPt": "Correlação multi-plataforma.",
    "descEn": "Cross-platform correlation.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Checkmk no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Checkmk' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Checkmk' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Checkmk' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Checkmk in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Checkmk' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Checkmk' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Checkmk' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Checkmk (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Checkmk'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Checkmk' (Test) e ajustar autenticação (CHECKMK_TOKEN via env var).",
      "Importar dashboard oficial para 'Checkmk' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Checkmk'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Checkmk (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Checkmk' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Checkmk' (Test) and tune authentication (CHECKMK_TOKEN via env var).",
      "Import the official dashboard for 'Checkmk' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Checkmk'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "Chef",
    "descPt": "Gestão de configuração.",
    "descEn": "Configuration management.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Chef no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Chef' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Chef' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Chef' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Chef in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Chef' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Chef' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Chef' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Chef (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Chef'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Chef' (Test) e ajustar autenticação (CHEF_TOKEN via env var).",
      "Importar dashboard oficial para 'Chef' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Chef'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Chef (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Chef' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Chef' (Test) and tune authentication (CHEF_TOKEN via env var).",
      "Import the official dashboard for 'Chef' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Chef'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Cherwell",
    "descPt": "ITSM low-code.",
    "descEn": "Low-code ITSM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Cherwell no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Cherwell' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Cherwell' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Cherwell' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Cherwell in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Cherwell' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Cherwell' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Cherwell' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Cherwell (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Cherwell'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Cherwell' (Test) e ajustar autenticação (CHERWELL_TOKEN via env var).",
      "Importar dashboard oficial para 'Cherwell' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Cherwell'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Cherwell (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Cherwell' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Cherwell' (Test) and tune authentication (CHERWELL_TOKEN via env var).",
      "Import the official dashboard for 'Cherwell' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Cherwell'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Cisco",
    "descPt": "Monitoramento de switches/routers.",
    "descEn": "Switch/router monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Cisco no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Cisco' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Cisco' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Cisco' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Cisco in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Cisco' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Cisco' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Cisco' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Cisco (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Cisco'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Cisco' (Test) e ajustar autenticação (CISCO_TOKEN via env var).",
      "Importar dashboard oficial para 'Cisco' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Cisco'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Cisco (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Cisco' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Cisco' (Test) and tune authentication (CISCO_TOKEN via env var).",
      "Import the official dashboard for 'Cisco' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Cisco'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Cisco Webex",
    "descPt": "Mensagens em espaços/equipas Webex.",
    "descEn": "Notifications to Webex spaces.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Cisco Webex no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Cisco Webex' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Cisco Webex' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Cisco Webex' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Cisco Webex in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Cisco Webex' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Cisco Webex' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Cisco Webex' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Cisco Webex (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Cisco Webex'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Cisco Webex' (Test) e ajustar autenticação (CISCO_WEBEX_TOKEN via env var).",
      "Importar dashboard oficial para 'Cisco Webex' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Cisco Webex'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Cisco Webex (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Cisco Webex' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Cisco Webex' (Test) and tune authentication (CISCO_WEBEX_TOKEN via env var).",
      "Import the official dashboard for 'Cisco Webex' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Cisco Webex'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "ClickHouse",
    "descPt": "OLAP colunar.",
    "descEn": "Columnar OLAP.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para ClickHouse no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'ClickHouse' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'ClickHouse' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'ClickHouse' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for ClickHouse in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'ClickHouse' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'ClickHouse' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'ClickHouse' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para ClickHouse (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'ClickHouse'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'ClickHouse' (Test) e ajustar autenticação (CLICKHOUSE_TOKEN via env var).",
      "Importar dashboard oficial para 'ClickHouse' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'ClickHouse'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for ClickHouse (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'ClickHouse' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'ClickHouse' (Test) and tune authentication (CLICKHOUSE_TOKEN via env var).",
      "Import the official dashboard for 'ClickHouse' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'ClickHouse'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Produtividade",
    "name": "ClickUp",
    "descPt": "Gestão de projetos all-in-one.",
    "descEn": "All-in-one PM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para ClickUp no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'ClickUp' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'ClickUp' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'ClickUp' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for ClickUp in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'ClickUp' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'ClickUp' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'ClickUp' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para ClickUp (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'ClickUp'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'ClickUp' (Test) e ajustar autenticação (CLICKUP_TOKEN via env var).",
      "Importar dashboard oficial para 'ClickUp' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'ClickUp'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for ClickUp (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'ClickUp' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'ClickUp' (Test) and tune authentication (CLICKUP_TOKEN via env var).",
      "Import the official dashboard for 'ClickUp' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'ClickUp'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "Cloudflare",
    "descPt": "Métricas de borda e WAF.",
    "descEn": "Edge metrics and WAF.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Cloudflare no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Cloudflare' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Cloudflare' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Cloudflare' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Cloudflare in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Cloudflare' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Cloudflare' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Cloudflare' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Cloudflare (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Cloudflare'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Cloudflare' (Test) e ajustar autenticação (CLOUDFLARE_TOKEN via env var).",
      "Importar dashboard oficial para 'Cloudflare' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Cloudflare'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Cloudflare (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Cloudflare' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Cloudflare' (Test) and tune authentication (CLOUDFLARE_TOKEN via env var).",
      "Import the official dashboard for 'Cloudflare' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Cloudflare'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "ConnectWise Manage",
    "descPt": "PSA para MSP.",
    "descEn": "MSP PSA.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para ConnectWise Manage no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'ConnectWise Manage' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'ConnectWise Manage' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'ConnectWise Manage' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for ConnectWise Manage in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'ConnectWise Manage' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'ConnectWise Manage' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'ConnectWise Manage' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para ConnectWise Manage (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'ConnectWise Manage'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'ConnectWise Manage' (Test) e ajustar autenticação (CONNECTWISE_MANAGE_TOKEN via env var).",
      "Importar dashboard oficial para 'ConnectWise Manage' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'ConnectWise Manage'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for ConnectWise Manage (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'ConnectWise Manage' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'ConnectWise Manage' (Test) and tune authentication (CONNECTWISE_MANAGE_TOKEN via env var).",
      "Import the official dashboard for 'ConnectWise Manage' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'ConnectWise Manage'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Cronitor",
    "descPt": "Cron & uptime monitor.",
    "descEn": "Cron & uptime monitor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Cronitor no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Cronitor' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Cronitor' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Cronitor' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Cronitor in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Cronitor' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Cronitor' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Cronitor' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Cronitor (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Cronitor'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Cronitor' (Test) e ajustar autenticação (CRONITOR_TOKEN via env var).",
      "Importar dashboard oficial para 'Cronitor' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Cronitor'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Cronitor (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Cronitor' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Cronitor' (Test) and tune authentication (CRONITOR_TOKEN via env var).",
      "Import the official dashboard for 'Cronitor' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Cronitor'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Datadog",
    "descPt": "Encaminhamento de métricas/eventos.",
    "descEn": "Metrics/events forwarding.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Datadog no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Datadog' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Datadog' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Datadog' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Datadog in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Datadog' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Datadog' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Datadog' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Datadog (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Datadog'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Datadog' (Test) e ajustar autenticação (DATADOG_TOKEN via env var).",
      "Importar dashboard oficial para 'Datadog' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Datadog'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Datadog (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Datadog' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Datadog' (Test) and tune authentication (DATADOG_TOKEN via env var).",
      "Import the official dashboard for 'Datadog' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Datadog'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Datadog Cloud SIEM",
    "descPt": "SIEM no Datadog.",
    "descEn": "Datadog SIEM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Datadog Cloud SIEM no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Datadog Cloud SIEM' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Datadog Cloud SIEM' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Datadog Cloud SIEM' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Datadog Cloud SIEM in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Datadog Cloud SIEM' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Datadog Cloud SIEM' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Datadog Cloud SIEM' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Datadog Cloud SIEM (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Datadog Cloud SIEM'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Datadog Cloud SIEM' (Test) e ajustar autenticação (DATADOG_CLOUD_SIEM_TOKEN via env var).",
      "Importar dashboard oficial para 'Datadog Cloud SIEM' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Datadog Cloud SIEM'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Datadog Cloud SIEM (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Datadog Cloud SIEM' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Datadog Cloud SIEM' (Test) and tune authentication (DATADOG_CLOUD_SIEM_TOKEN via env var).",
      "Import the official dashboard for 'Datadog Cloud SIEM' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Datadog Cloud SIEM'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "Device42",
    "descPt": "CMDB e dependências.",
    "descEn": "CMDB & dependencies.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Device42 no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Device42' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Device42' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Device42' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Device42 in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Device42' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Device42' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Device42' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Device42 (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Device42'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Device42' (Test) e ajustar autenticação (DEVICE42_TOKEN via env var).",
      "Importar dashboard oficial para 'Device42' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Device42'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Device42 (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Device42' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Device42' (Test) and tune authentication (DEVICE42_TOKEN via env var).",
      "Import the official dashboard for 'Device42' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Device42'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Discord",
    "descPt": "Webhook nativo para notificações.",
    "descEn": "Native webhook notifications.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Discord no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Discord' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Discord' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Discord' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Discord in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Discord' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Discord' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Discord' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Discord (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Discord'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Discord' (Test) e ajustar autenticação (DISCORD_TOKEN via env var).",
      "Importar dashboard oficial para 'Discord' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Discord'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Discord (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Discord' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Discord' (Test) and tune authentication (DISCORD_TOKEN via env var).",
      "Import the official dashboard for 'Discord' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Discord'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "Docker",
    "descPt": "Monitorar containers via API.",
    "descEn": "Monitor containers via API.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Docker no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Docker' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Docker' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Docker' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Docker in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Docker' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Docker' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Docker' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Docker (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Docker'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Docker' (Test) e ajustar autenticação (DOCKER_TOKEN via env var).",
      "Importar dashboard oficial para 'Docker' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Docker'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Docker (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Docker' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Docker' (Test) and tune authentication (DOCKER_TOKEN via env var).",
      "Import the official dashboard for 'Docker' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Docker'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Domotz",
    "descPt": "Monitor remoto de redes.",
    "descEn": "Remote network monitor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Domotz no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Domotz' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Domotz' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Domotz' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Domotz in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Domotz' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Domotz' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Domotz' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Domotz (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Domotz'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Domotz' (Test) e ajustar autenticação (DOMOTZ_TOKEN via env var).",
      "Importar dashboard oficial para 'Domotz' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Domotz'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Domotz (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Domotz' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Domotz' (Test) and tune authentication (DOMOTZ_TOKEN via env var).",
      "Import the official dashboard for 'Domotz' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Domotz'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Backup",
    "name": "Duplicati",
    "descPt": "Backup cloud encriptado.",
    "descEn": "Encrypted cloud backup.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Duplicati no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Duplicati' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Duplicati' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Duplicati' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Duplicati in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Duplicati' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Duplicati' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Duplicati' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Duplicati (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Duplicati'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Duplicati' (Test) e ajustar autenticação (DUPLICATI_TOKEN via env var).",
      "Importar dashboard oficial para 'Duplicati' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Duplicati'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Duplicati (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Duplicati' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Duplicati' (Test) and tune authentication (DUPLICATI_TOKEN via env var).",
      "Import the official dashboard for 'Duplicati' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Duplicati'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Dynatrace",
    "descPt": "APM com Davis AI.",
    "descEn": "Davis AI APM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Dynatrace no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Dynatrace' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Dynatrace' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Dynatrace' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Dynatrace in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Dynatrace' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Dynatrace' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Dynatrace' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Dynatrace (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Dynatrace'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Dynatrace' (Test) e ajustar autenticação (DYNATRACE_TOKEN via env var).",
      "Importar dashboard oficial para 'Dynatrace' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Dynatrace'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Dynatrace (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Dynatrace' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Dynatrace' (Test) and tune authentication (DYNATRACE_TOKEN via env var).",
      "Import the official dashboard for 'Dynatrace' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Dynatrace'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "EasyVista",
    "descPt": "ITSM modular europeu.",
    "descEn": "European modular ITSM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para EasyVista no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'EasyVista' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'EasyVista' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'EasyVista' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for EasyVista in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'EasyVista' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'EasyVista' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'EasyVista' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para EasyVista (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'EasyVista'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'EasyVista' (Test) e ajustar autenticação (EASYVISTA_TOKEN via env var).",
      "Importar dashboard oficial para 'EasyVista' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'EasyVista'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for EasyVista (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'EasyVista' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'EasyVista' (Test) and tune authentication (EASYVISTA_TOKEN via env var).",
      "Import the official dashboard for 'EasyVista' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'EasyVista'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Elastic APM",
    "descPt": "APM no stack Elastic.",
    "descEn": "Elastic stack APM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Elastic APM no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Elastic APM' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Elastic APM' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Elastic APM' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Elastic APM in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Elastic APM' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Elastic APM' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Elastic APM' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Elastic APM (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Elastic APM'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Elastic APM' (Test) e ajustar autenticação (ELASTIC_APM_TOKEN via env var).",
      "Importar dashboard oficial para 'Elastic APM' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Elastic APM'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Elastic APM (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Elastic APM' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Elastic APM' (Test) and tune authentication (ELASTIC_APM_TOKEN via env var).",
      "Import the official dashboard for 'Elastic APM' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Elastic APM'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Elasticsearch",
    "descPt": "Armazenamento de dados.",
    "descEn": "Data storage.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Elasticsearch no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Elasticsearch' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Elasticsearch' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Elasticsearch' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Elasticsearch in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Elasticsearch' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Elasticsearch' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Elasticsearch' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Elasticsearch (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Elasticsearch'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Elasticsearch' (Test) e ajustar autenticação (ELASTICSEARCH_TOKEN via env var).",
      "Importar dashboard oficial para 'Elasticsearch' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Elasticsearch'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Elasticsearch (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Elasticsearch' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Elasticsearch' (Test) and tune authentication (ELASTICSEARCH_TOKEN via env var).",
      "Import the official dashboard for 'Elasticsearch' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Elasticsearch'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Element (Matrix)",
    "descPt": "Notificações em rooms Matrix.",
    "descEn": "Matrix room notifications.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Element (Matrix) no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Element (Matrix)' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Element (Matrix)' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Element (Matrix)' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Element (Matrix) in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Element (Matrix)' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Element (Matrix)' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Element (Matrix)' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Element (Matrix) (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Element (Matrix)'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Element (Matrix)' (Test) e ajustar autenticação (ELEMENT_MATRIX_TOKEN via env var).",
      "Importar dashboard oficial para 'Element (Matrix)' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Element (Matrix)'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Element (Matrix) (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Element (Matrix)' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Element (Matrix)' (Test) and tune authentication (ELEMENT_MATRIX_TOKEN via env var).",
      "Import the official dashboard for 'Element (Matrix)' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Element (Matrix)'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "FireHydrant",
    "descPt": "Gestão de incidentes e on-call.",
    "descEn": "Incident management & on-call.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para FireHydrant no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'FireHydrant' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'FireHydrant' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'FireHydrant' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for FireHydrant in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'FireHydrant' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'FireHydrant' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'FireHydrant' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para FireHydrant (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'FireHydrant'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'FireHydrant' (Test) e ajustar autenticação (FIREHYDRANT_TOKEN via env var).",
      "Importar dashboard oficial para 'FireHydrant' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'FireHydrant'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for FireHydrant (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'FireHydrant' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'FireHydrant' (Test) and tune authentication (FIREHYDRANT_TOKEN via env var).",
      "Import the official dashboard for 'FireHydrant' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'FireHydrant'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Flock",
    "descPt": "Mensagens de equipa.",
    "descEn": "Team messaging.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Flock no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Flock' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Flock' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Flock' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Flock in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Flock' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Flock' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Flock' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Flock (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Flock'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Flock' (Test) e ajustar autenticação (FLOCK_TOKEN via env var).",
      "Importar dashboard oficial para 'Flock' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Flock'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Flock (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Flock' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Flock' (Test) and tune authentication (FLOCK_TOKEN via env var).",
      "Import the official dashboard for 'Flock' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Flock'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Fluent Bit",
    "descPt": "Log forwarder leve.",
    "descEn": "Lightweight log forwarder.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Fluent Bit no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Fluent Bit' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Fluent Bit' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Fluent Bit' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Fluent Bit in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Fluent Bit' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Fluent Bit' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Fluent Bit' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Fluent Bit (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Fluent Bit'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Fluent Bit' (Test) e ajustar autenticação (FLUENT_BIT_TOKEN via env var).",
      "Importar dashboard oficial para 'Fluent Bit' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Fluent Bit'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Fluent Bit (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Fluent Bit' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Fluent Bit' (Test) and tune authentication (FLUENT_BIT_TOKEN via env var).",
      "Import the official dashboard for 'Fluent Bit' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Fluent Bit'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Fluentd",
    "descPt": "Unified logging layer.",
    "descEn": "Unified logging layer.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Fluentd no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Fluentd' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Fluentd' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Fluentd' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Fluentd in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Fluentd' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Fluentd' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Fluentd' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Fluentd (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Fluentd'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Fluentd' (Test) e ajustar autenticação (FLUENTD_TOKEN via env var).",
      "Importar dashboard oficial para 'Fluentd' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Fluentd'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Fluentd (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Fluentd' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Fluentd' (Test) and tune authentication (FLUENTD_TOKEN via env var).",
      "Import the official dashboard for 'Fluentd' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Fluentd'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "Fortinet FortiGate",
    "descPt": "SNMP/Syslog para inventário e alertas.",
    "descEn": "SNMP/Syslog for inventory and alerts.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Fortinet FortiGate no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Fortinet FortiGate' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Fortinet FortiGate' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Fortinet FortiGate' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Fortinet FortiGate in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Fortinet FortiGate' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Fortinet FortiGate' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Fortinet FortiGate' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Fortinet FortiGate (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Fortinet FortiGate'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Fortinet FortiGate' (Test) e ajustar autenticação (FORTINET_FORTIGATE_TOKEN via env var).",
      "Importar dashboard oficial para 'Fortinet FortiGate' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Fortinet FortiGate'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Fortinet FortiGate (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Fortinet FortiGate' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Fortinet FortiGate' (Test) and tune authentication (FORTINET_FORTIGATE_TOKEN via env var).",
      "Import the official dashboard for 'Fortinet FortiGate' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Fortinet FortiGate'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "Freshdesk",
    "descPt": "Atendimento ao cliente.",
    "descEn": "Customer service.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Freshdesk no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Freshdesk' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Freshdesk' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Freshdesk' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Freshdesk in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Freshdesk' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Freshdesk' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Freshdesk' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Freshdesk (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Freshdesk'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Freshdesk' (Test) e ajustar autenticação (FRESHDESK_TOKEN via env var).",
      "Importar dashboard oficial para 'Freshdesk' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Freshdesk'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Freshdesk (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Freshdesk' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Freshdesk' (Test) and tune authentication (FRESHDESK_TOKEN via env var).",
      "Import the official dashboard for 'Freshdesk' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Freshdesk'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Front",
    "descPt": "Caixa partilhada e atribuição.",
    "descEn": "Shared inbox & assignment.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Front no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Front' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Front' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Front' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Front in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Front' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Front' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Front' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Front (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Front'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Front' (Test) e ajustar autenticação (FRONT_TOKEN via env var).",
      "Importar dashboard oficial para 'Front' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Front'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Front (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Front' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Front' (Test) and tune authentication (FRONT_TOKEN via env var).",
      "Import the official dashboard for 'Front' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Front'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "GitHub",
    "descPt": "Repositório de scripts/templates.",
    "descEn": "Scripts/templates repository.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para GitHub no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'GitHub' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'GitHub' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'GitHub' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for GitHub in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'GitHub' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'GitHub' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'GitHub' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para GitHub (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'GitHub'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'GitHub' (Test) e ajustar autenticação (GITHUB_TOKEN via env var).",
      "Importar dashboard oficial para 'GitHub' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'GitHub'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for GitHub (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'GitHub' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'GitHub' (Test) and tune authentication (GITHUB_TOKEN via env var).",
      "Import the official dashboard for 'GitHub' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'GitHub'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "GitLab",
    "descPt": "CI/CD para templates Zabbix.",
    "descEn": "CI/CD for Zabbix templates.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para GitLab no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'GitLab' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'GitLab' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'GitLab' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for GitLab in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'GitLab' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'GitLab' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'GitLab' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para GitLab (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'GitLab'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'GitLab' (Test) e ajustar autenticação (GITLAB_TOKEN via env var).",
      "Importar dashboard oficial para 'GitLab' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'GitLab'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for GitLab (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'GitLab' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'GitLab' (Test) and tune authentication (GITLAB_TOKEN via env var).",
      "Import the official dashboard for 'GitLab' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'GitLab'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "GLPI",
    "descPt": "Gestão de ativos e ITSM.",
    "descEn": "Asset management and ITSM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para GLPI no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'GLPI' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'GLPI' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'GLPI' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for GLPI in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'GLPI' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'GLPI' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'GLPI' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para GLPI (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'GLPI'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'GLPI' (Test) e ajustar autenticação (GLPI_TOKEN via env var).",
      "Importar dashboard oficial para 'GLPI' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'GLPI'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for GLPI (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'GLPI' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'GLPI' (Test) and tune authentication (GLPI_TOKEN via env var).",
      "Import the official dashboard for 'GLPI' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'GLPI'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Inventário",
    "name": "GLPI Inventory",
    "descPt": "Inventário automatizado de hardware/software.",
    "descEn": "Automated HW/SW inventory.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para GLPI Inventory no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'GLPI Inventory' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'GLPI Inventory' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'GLPI Inventory' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for GLPI Inventory in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'GLPI Inventory' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'GLPI Inventory' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'GLPI Inventory' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para GLPI Inventory (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'GLPI Inventory'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'GLPI Inventory' (Test) e ajustar autenticação (GLPI_INVENTORY_TOKEN via env var).",
      "Importar dashboard oficial para 'GLPI Inventory' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'GLPI Inventory'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for GLPI Inventory (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'GLPI Inventory' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'GLPI Inventory' (Test) and tune authentication (GLPI_INVENTORY_TOKEN via env var).",
      "Import the official dashboard for 'GLPI Inventory' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'GLPI Inventory'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Google",
    "name": "Gmail",
    "descPt": "Envio de alertas de e-mail.",
    "descEn": "Email alerts.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Gmail no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Gmail' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Gmail' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Gmail' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Gmail in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Gmail' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Gmail' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Gmail' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Gmail (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Gmail'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Gmail' (Test) e ajustar autenticação (GMAIL_TOKEN via env var).",
      "Importar dashboard oficial para 'Gmail' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Gmail'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Gmail (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Gmail' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Gmail' (Test) and tune authentication (GMAIL_TOKEN via env var).",
      "Import the official dashboard for 'Gmail' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Gmail'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Google",
    "name": "Google Calendar",
    "descPt": "Agendar janelas de manutenção.",
    "descEn": "Schedule maintenance windows.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Google Calendar no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Google Calendar' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Google Calendar' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Google Calendar' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Google Calendar in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Google Calendar' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Google Calendar' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Google Calendar' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Google Calendar (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Google Calendar'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Google Calendar' (Test) e ajustar autenticação (GOOGLE_CALENDAR_TOKEN via env var).",
      "Importar dashboard oficial para 'Google Calendar' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Google Calendar'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Google Calendar (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Google Calendar' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Google Calendar' (Test) and tune authentication (GOOGLE_CALENDAR_TOKEN via env var).",
      "Import the official dashboard for 'Google Calendar' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Google Calendar'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Visualização e Dashboards",
    "name": "Google Charts API",
    "descPt": "Gráficos personalizados.",
    "descEn": "Custom charts.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Google Charts API no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Google Charts API' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Google Charts API' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Google Charts API' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Google Charts API in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Google Charts API' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Google Charts API' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Google Charts API' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Google Charts API (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Google Charts API'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Google Charts API' (Test) e ajustar autenticação (GOOGLE_CHARTS_API_TOKEN via env var).",
      "Importar dashboard oficial para 'Google Charts API' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Google Charts API'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Google Charts API (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Google Charts API' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Google Charts API' (Test) and tune authentication (GOOGLE_CHARTS_API_TOKEN via env var).",
      "Import the official dashboard for 'Google Charts API' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Google Charts API'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Google",
    "name": "Google Chat",
    "descPt": "Notificações de problemas em salas.",
    "descEn": "Room notifications.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Google Chat no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Google Chat' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Google Chat' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Google Chat' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Google Chat in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Google Chat' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Google Chat' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Google Chat' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Google Chat (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Google Chat'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Google Chat' (Test) e ajustar autenticação (GOOGLE_CHAT_TOKEN via env var).",
      "Importar dashboard oficial para 'Google Chat' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Google Chat'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Google Chat (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Google Chat' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Google Chat' (Test) and tune authentication (GOOGLE_CHAT_TOKEN via env var).",
      "Import the official dashboard for 'Google Chat' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Google Chat'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Google",
    "name": "Google Cloud Platform (GCP)",
    "descPt": "Monitorar instâncias Compute Engine.",
    "descEn": "Monitor Compute Engine instances.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Google Cloud Platform (GCP) no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Google Cloud Platform (GCP)' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Google Cloud Platform (GCP)' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Google Cloud Platform (GCP)' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Google Cloud Platform (GCP) in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Google Cloud Platform (GCP)' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Google Cloud Platform (GCP)' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Google Cloud Platform (GCP)' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Google Cloud Platform (GCP) (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Google Cloud Platform (GCP)'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Google Cloud Platform (GCP)' (Test) e ajustar autenticação (GOOGLE_CLOUD_PLATFORM_GCP_TOKEN via env var).",
      "Importar dashboard oficial para 'Google Cloud Platform (GCP)' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Google Cloud Platform (GCP)'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Google Cloud Platform (GCP) (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Google Cloud Platform (GCP)' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Google Cloud Platform (GCP)' (Test) and tune authentication (GOOGLE_CLOUD_PLATFORM_GCP_TOKEN via env var).",
      "Import the official dashboard for 'Google Cloud Platform (GCP)' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Google Cloud Platform (GCP)'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Google",
    "name": "Google Drive",
    "descPt": "Armazenar logs de eventos.",
    "descEn": "Store event logs.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Google Drive no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Google Drive' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Google Drive' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Google Drive' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Google Drive in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Google Drive' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Google Drive' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Google Drive' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Google Drive (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Google Drive'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Google Drive' (Test) e ajustar autenticação (GOOGLE_DRIVE_TOKEN via env var).",
      "Importar dashboard oficial para 'Google Drive' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Google Drive'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Google Drive (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Google Drive' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Google Drive' (Test) and tune authentication (GOOGLE_DRIVE_TOKEN via env var).",
      "Import the official dashboard for 'Google Drive' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Google Drive'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Google",
    "name": "Google Gemini / AI Studio",
    "descPt": "Análise automática de alertas e diagnóstico.",
    "descEn": "Automatic alert analysis and diagnostics.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Google Gemini / AI Studio no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Google Gemini / AI Studio' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Google Gemini / AI Studio' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Google Gemini / AI Studio' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Google Gemini / AI Studio in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Google Gemini / AI Studio' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Google Gemini / AI Studio' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Google Gemini / AI Studio' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Google Gemini / AI Studio (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Google Gemini / AI Studio'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Google Gemini / AI Studio' (Test) e ajustar autenticação (GOOGLE_GEMINI_AI_STUDIO_TOKEN via env var).",
      "Importar dashboard oficial para 'Google Gemini / AI Studio' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Google Gemini / AI Studio'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Google Gemini / AI Studio (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Google Gemini / AI Studio' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Google Gemini / AI Studio' (Test) and tune authentication (GOOGLE_GEMINI_AI_STUDIO_TOKEN via env var).",
      "Import the official dashboard for 'Google Gemini / AI Studio' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Google Gemini / AI Studio'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Google",
    "name": "Google Maps",
    "descPt": "Visualização geográfica no mapa do Zabbix.",
    "descEn": "Geographic view on Zabbix map.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Google Maps no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Google Maps' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Google Maps' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Google Maps' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Google Maps in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Google Maps' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Google Maps' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Google Maps' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Google Maps (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Google Maps'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Google Maps' (Test) e ajustar autenticação (GOOGLE_MAPS_TOKEN via env var).",
      "Importar dashboard oficial para 'Google Maps' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Google Maps'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Google Maps (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Google Maps' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Google Maps' (Test) and tune authentication (GOOGLE_MAPS_TOKEN via env var).",
      "Import the official dashboard for 'Google Maps' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Google Maps'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Google",
    "name": "Google Sheets",
    "descPt": "Exportar relatórios de disponibilidade.",
    "descEn": "Export availability reports.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Google Sheets no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Google Sheets' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Google Sheets' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Google Sheets' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Google Sheets in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Google Sheets' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Google Sheets' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Google Sheets' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Google Sheets (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Google Sheets'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Google Sheets' (Test) e ajustar autenticação (GOOGLE_SHEETS_TOKEN via env var).",
      "Importar dashboard oficial para 'Google Sheets' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Google Sheets'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Google Sheets (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Google Sheets' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Google Sheets' (Test) and tune authentication (GOOGLE_SHEETS_TOKEN via env var).",
      "Import the official dashboard for 'Google Sheets' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Google Sheets'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Visualização e Dashboards",
    "name": "Grafana",
    "descPt": "Visualização avançada de dados.",
    "descEn": "Advanced data visualization.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Grafana no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Grafana' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Grafana' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Grafana' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Grafana in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Grafana' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Grafana' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Grafana' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Grafana (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Grafana'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Grafana' (Test) e ajustar autenticação (GRAFANA_TOKEN via env var).",
      "Importar dashboard oficial para 'Grafana' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Grafana'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Grafana (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Grafana' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Grafana' (Test) and tune authentication (GRAFANA_TOKEN via env var).",
      "Import the official dashboard for 'Grafana' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Grafana'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Grafana Loki",
    "descPt": "Encaminhamento de logs centralizados.",
    "descEn": "Centralized log forwarding.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Grafana Loki no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Grafana Loki' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Grafana Loki' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Grafana Loki' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Grafana Loki in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Grafana Loki' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Grafana Loki' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Grafana Loki' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Grafana Loki (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Grafana Loki'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Grafana Loki' (Test) e ajustar autenticação (GRAFANA_LOKI_TOKEN via env var).",
      "Importar dashboard oficial para 'Grafana Loki' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Grafana Loki'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Grafana Loki (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Grafana Loki' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Grafana Loki' (Test) and tune authentication (GRAFANA_LOKI_TOKEN via env var).",
      "Import the official dashboard for 'Grafana Loki' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Grafana Loki'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Graylog",
    "descPt": "Monitoramento de logs.",
    "descEn": "Log monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Graylog no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Graylog' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Graylog' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Graylog' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Graylog in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Graylog' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Graylog' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Graylog' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Graylog (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Graylog'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Graylog' (Test) e ajustar autenticação (GRAYLOG_TOKEN via env var).",
      "Importar dashboard oficial para 'Graylog' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Graylog'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Graylog (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Graylog' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Graylog' (Test) and tune authentication (GRAYLOG_TOKEN via env var).",
      "Import the official dashboard for 'Graylog' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Graylog'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Graylog Operations",
    "descPt": "Plataforma de logs comercial.",
    "descEn": "Commercial log platform.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Graylog Operations no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Graylog Operations' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Graylog Operations' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Graylog Operations' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Graylog Operations in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Graylog Operations' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Graylog Operations' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Graylog Operations' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Graylog Operations (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Graylog Operations'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Graylog Operations' (Test) e ajustar autenticação (GRAYLOG_OPERATIONS_TOKEN via env var).",
      "Importar dashboard oficial para 'Graylog Operations' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Graylog Operations'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Graylog Operations (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Graylog Operations' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Graylog Operations' (Test) and tune authentication (GRAYLOG_OPERATIONS_TOKEN via env var).",
      "Import the official dashboard for 'Graylog Operations' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Graylog Operations'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "HappyFox",
    "descPt": "Suporte ao cliente e tickets.",
    "descEn": "Customer support & tickets.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para HappyFox no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'HappyFox' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'HappyFox' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'HappyFox' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for HappyFox in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'HappyFox' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'HappyFox' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'HappyFox' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para HappyFox (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'HappyFox'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'HappyFox' (Test) e ajustar autenticação (HAPPYFOX_TOKEN via env var).",
      "Importar dashboard oficial para 'HappyFox' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'HappyFox'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for HappyFox (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'HappyFox' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'HappyFox' (Test) and tune authentication (HAPPYFOX_TOKEN via env var).",
      "Import the official dashboard for 'HappyFox' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'HappyFox'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "HAProxy",
    "descPt": "Load balancing e estatísticas.",
    "descEn": "Load balancing and stats endpoint.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para HAProxy no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'HAProxy' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'HAProxy' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'HAProxy' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for HAProxy in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'HAProxy' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'HAProxy' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'HAProxy' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para HAProxy (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'HAProxy'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'HAProxy' (Test) e ajustar autenticação (HAPROXY_TOKEN via env var).",
      "Importar dashboard oficial para 'HAProxy' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'HAProxy'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for HAProxy (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'HAProxy' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'HAProxy' (Test) and tune authentication (HAPROXY_TOKEN via env var).",
      "Import the official dashboard for 'HAProxy' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'HAProxy'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Healthchecks.io",
    "descPt": "Cron job monitoring.",
    "descEn": "Cron job monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Healthchecks.io no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Healthchecks.io' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Healthchecks.io' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Healthchecks.io' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Healthchecks.io in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Healthchecks.io' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Healthchecks.io' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Healthchecks.io' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Healthchecks.io (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Healthchecks.io'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Healthchecks.io' (Test) e ajustar autenticação (HEALTHCHECKS_IO_TOKEN via env var).",
      "Importar dashboard oficial para 'Healthchecks.io' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Healthchecks.io'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Healthchecks.io (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Healthchecks.io' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Healthchecks.io' (Test) and tune authentication (HEALTHCHECKS_IO_TOKEN via env var).",
      "Import the official dashboard for 'Healthchecks.io' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Healthchecks.io'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Help Scout",
    "descPt": "Suporte por e-mail e chat.",
    "descEn": "Email & chat support.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Help Scout no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Help Scout' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Help Scout' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Help Scout' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Help Scout in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Help Scout' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Help Scout' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Help Scout' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Help Scout (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Help Scout'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Help Scout' (Test) e ajustar autenticação (HELP_SCOUT_TOKEN via env var).",
      "Importar dashboard oficial para 'Help Scout' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Help Scout'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Help Scout (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Help Scout' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Help Scout' (Test) and tune authentication (HELP_SCOUT_TOKEN via env var).",
      "Import the official dashboard for 'Help Scout' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Help Scout'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Hiver",
    "descPt": "Helpdesk dentro do Gmail.",
    "descEn": "Gmail-native helpdesk.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Hiver no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Hiver' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Hiver' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Hiver' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Hiver in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Hiver' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Hiver' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Hiver' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Hiver (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Hiver'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Hiver' (Test) e ajustar autenticação (HIVER_TOKEN via env var).",
      "Importar dashboard oficial para 'Hiver' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Hiver'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Hiver (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Hiver' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Hiver' (Test) and tune authentication (HIVER_TOKEN via env var).",
      "Import the official dashboard for 'Hiver' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Hiver'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Honeycomb",
    "descPt": "Observabilidade events-based.",
    "descEn": "Event-based observability.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Honeycomb no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Honeycomb' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Honeycomb' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Honeycomb' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Honeycomb in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Honeycomb' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Honeycomb' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Honeycomb' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Honeycomb (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Honeycomb'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Honeycomb' (Test) e ajustar autenticação (HONEYCOMB_TOKEN via env var).",
      "Importar dashboard oficial para 'Honeycomb' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Honeycomb'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Honeycomb (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Honeycomb' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Honeycomb' (Test) and tune authentication (HONEYCOMB_TOKEN via env var).",
      "Import the official dashboard for 'Honeycomb' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Honeycomb'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Status page",
    "name": "Hund",
    "descPt": "Status page corporativa.",
    "descEn": "Corporate status page.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Hund no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Hund' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Hund' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Hund' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Hund in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Hund' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Hund' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Hund' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Hund (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Hund'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Hund' (Test) e ajustar autenticação (HUND_TOKEN via env var).",
      "Importar dashboard oficial para 'Hund' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Hund'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Hund (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Hund' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Hund' (Test) and tune authentication (HUND_TOKEN via env var).",
      "Import the official dashboard for 'Hund' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Hund'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "i-doit",
    "descPt": "CMDB modular.",
    "descEn": "Modular CMDB.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para i-doit no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'i-doit' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'i-doit' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'i-doit' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for i-doit in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'i-doit' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'i-doit' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'i-doit' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para i-doit (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'i-doit'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'i-doit' (Test) e ajustar autenticação (I_DOIT_TOKEN via env var).",
      "Importar dashboard oficial para 'i-doit' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'i-doit'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for i-doit (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'i-doit' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'i-doit' (Test) and tune authentication (I_DOIT_TOKEN via env var).",
      "Import the official dashboard for 'i-doit' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'i-doit'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "IBM QRadar",
    "descPt": "Eventos de monitorização em SIEM.",
    "descEn": "Monitoring events into SIEM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para IBM QRadar no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'IBM QRadar' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'IBM QRadar' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'IBM QRadar' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for IBM QRadar in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'IBM QRadar' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'IBM QRadar' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'IBM QRadar' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para IBM QRadar (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'IBM QRadar'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'IBM QRadar' (Test) e ajustar autenticação (IBM_QRADAR_TOKEN via env var).",
      "Importar dashboard oficial para 'IBM QRadar' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'IBM QRadar'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for IBM QRadar (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'IBM QRadar' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'IBM QRadar' (Test) and tune authentication (IBM_QRADAR_TOKEN via env var).",
      "Import the official dashboard for 'IBM QRadar' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'IBM QRadar'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Icinga 2",
    "descPt": "Federação e dashboards conjuntos.",
    "descEn": "Federation and joint dashboards.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Icinga 2 no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Icinga 2' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Icinga 2' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Icinga 2' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Icinga 2 in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Icinga 2' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Icinga 2' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Icinga 2' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Icinga 2 (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Icinga 2'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Icinga 2' (Test) e ajustar autenticação (ICINGA_2_TOKEN via env var).",
      "Importar dashboard oficial para 'Icinga 2' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Icinga 2'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Icinga 2 (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Icinga 2' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Icinga 2' (Test) and tune authentication (ICINGA_2_TOKEN via env var).",
      "Import the official dashboard for 'Icinga 2' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Icinga 2'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "iLert",
    "descPt": "On-call e ChatOps integrados.",
    "descEn": "On-call and integrated ChatOps.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para iLert no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'iLert' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'iLert' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'iLert' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for iLert in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'iLert' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'iLert' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'iLert' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para iLert (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'iLert'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'iLert' (Test) e ajustar autenticação (ILERT_TOKEN via env var).",
      "Importar dashboard oficial para 'iLert' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'iLert'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for iLert (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'iLert' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'iLert' (Test) and tune authentication (ILERT_TOKEN via env var).",
      "Import the official dashboard for 'iLert' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'iLert'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "incident.io",
    "descPt": "Coordenação de incidentes em Slack.",
    "descEn": "Slack-native incident coordination.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para incident.io no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'incident.io' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'incident.io' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'incident.io' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for incident.io in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'incident.io' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'incident.io' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'incident.io' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para incident.io (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'incident.io'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'incident.io' (Test) e ajustar autenticação (INCIDENT_IO_TOKEN via env var).",
      "Importar dashboard oficial para 'incident.io' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'incident.io'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for incident.io (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'incident.io' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'incident.io' (Test) and tune authentication (INCIDENT_IO_TOKEN via env var).",
      "Import the official dashboard for 'incident.io' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'incident.io'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "InfluxDB",
    "descPt": "Exportação de métricas long-term.",
    "descEn": "Long-term metrics export.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para InfluxDB no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'InfluxDB' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'InfluxDB' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'InfluxDB' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for InfluxDB in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'InfluxDB' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'InfluxDB' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'InfluxDB' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para InfluxDB (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'InfluxDB'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'InfluxDB' (Test) e ajustar autenticação (INFLUXDB_TOKEN via env var).",
      "Importar dashboard oficial para 'InfluxDB' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'InfluxDB'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for InfluxDB (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'InfluxDB' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'InfluxDB' (Test) and tune authentication (INFLUXDB_TOKEN via env var).",
      "Import the official dashboard for 'InfluxDB' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'InfluxDB'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Instana",
    "descPt": "APM IBM.",
    "descEn": "IBM APM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Instana no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Instana' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Instana' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Instana' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Instana in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Instana' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Instana' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Instana' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Instana (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Instana'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Instana' (Test) e ajustar autenticação (INSTANA_TOKEN via env var).",
      "Importar dashboard oficial para 'Instana' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Instana'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Instana (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Instana' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Instana' (Test) and tune authentication (INSTANA_TOKEN via env var).",
      "Import the official dashboard for 'Instana' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Instana'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Status page",
    "name": "Instatus",
    "descPt": "Status page pública.",
    "descEn": "Public status page.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Instatus no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Instatus' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Instatus' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Instatus' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Instatus in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Instatus' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Instatus' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Instatus' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Instatus (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Instatus'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Instatus' (Test) e ajustar autenticação (INSTATUS_TOKEN via env var).",
      "Importar dashboard oficial para 'Instatus' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Instatus'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Instatus (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Instatus' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Instatus' (Test) and tune authentication (INSTATUS_TOKEN via env var).",
      "Import the official dashboard for 'Instatus' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Instatus'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "IRC (irssi/ZNC)",
    "descPt": "Notificações em canais IRC.",
    "descEn": "IRC channel notifications.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para IRC (irssi/ZNC) no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'IRC (irssi/ZNC)' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'IRC (irssi/ZNC)' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'IRC (irssi/ZNC)' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for IRC (irssi/ZNC) in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'IRC (irssi/ZNC)' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'IRC (irssi/ZNC)' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'IRC (irssi/ZNC)' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para IRC (irssi/ZNC) (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'IRC (irssi/ZNC)'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'IRC (irssi/ZNC)' (Test) e ajustar autenticação (IRC_IRSSI_ZNC_TOKEN via env var).",
      "Importar dashboard oficial para 'IRC (irssi/ZNC)' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'IRC (irssi/ZNC)'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for IRC (irssi/ZNC) (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'IRC (irssi/ZNC)' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'IRC (irssi/ZNC)' (Test) and tune authentication (IRC_IRSSI_ZNC_TOKEN via env var).",
      "Import the official dashboard for 'IRC (irssi/ZNC)' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'IRC (irssi/ZNC)'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "iTop ITSM",
    "descPt": "CMDB e ITSM open-source.",
    "descEn": "Open-source CMDB and ITSM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para iTop ITSM no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'iTop ITSM' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'iTop ITSM' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'iTop ITSM' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for iTop ITSM in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'iTop ITSM' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'iTop ITSM' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'iTop ITSM' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para iTop ITSM (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'iTop ITSM'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'iTop ITSM' (Test) e ajustar autenticação (ITOP_ITSM_TOKEN via env var).",
      "Importar dashboard oficial para 'iTop ITSM' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'iTop ITSM'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for iTop ITSM (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'iTop ITSM' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'iTop ITSM' (Test) and tune authentication (ITOP_ITSM_TOKEN via env var).",
      "Import the official dashboard for 'iTop ITSM' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'iTop ITSM'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Ivanti Neurons ITSM",
    "descPt": "ITSM com automação Neurons.",
    "descEn": "Neurons-powered ITSM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Ivanti Neurons ITSM no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Ivanti Neurons ITSM' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Ivanti Neurons ITSM' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Ivanti Neurons ITSM' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Ivanti Neurons ITSM in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Ivanti Neurons ITSM' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Ivanti Neurons ITSM' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Ivanti Neurons ITSM' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Ivanti Neurons ITSM (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Ivanti Neurons ITSM'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Ivanti Neurons ITSM' (Test) e ajustar autenticação (IVANTI_NEURONS_ITSM_TOKEN via env var).",
      "Importar dashboard oficial para 'Ivanti Neurons ITSM' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Ivanti Neurons ITSM'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Ivanti Neurons ITSM (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Ivanti Neurons ITSM' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Ivanti Neurons ITSM' (Test) and tune authentication (IVANTI_NEURONS_ITSM_TOKEN via env var).",
      "Import the official dashboard for 'Ivanti Neurons ITSM' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Ivanti Neurons ITSM'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "Jenkins",
    "descPt": "Monitorar status de builds.",
    "descEn": "Monitor build status.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Jenkins no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Jenkins' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Jenkins' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Jenkins' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Jenkins in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Jenkins' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Jenkins' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Jenkins' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Jenkins (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Jenkins'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Jenkins' (Test) e ajustar autenticação (JENKINS_TOKEN via env var).",
      "Importar dashboard oficial para 'Jenkins' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Jenkins'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Jenkins (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Jenkins' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Jenkins' (Test) and tune authentication (JENKINS_TOKEN via env var).",
      "Import the official dashboard for 'Jenkins' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Jenkins'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "Jira",
    "descPt": "Abertura automática de chamados.",
    "descEn": "Automatic ticket creation.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Jira no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Jira' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Jira' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Jira' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Jira in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Jira' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Jira' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Jira' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Jira (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Jira'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Jira' (Test) e ajustar autenticação (JIRA_TOKEN via env var).",
      "Importar dashboard oficial para 'Jira' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Jira'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Jira (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Jira' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Jira' (Test) and tune authentication (JIRA_TOKEN via env var).",
      "Import the official dashboard for 'Jira' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Jira'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Jitbit Helpdesk",
    "descPt": "Tickets e SLA empresariais.",
    "descEn": "Enterprise tickets & SLA.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Jitbit Helpdesk no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Jitbit Helpdesk' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Jitbit Helpdesk' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Jitbit Helpdesk' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Jitbit Helpdesk in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Jitbit Helpdesk' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Jitbit Helpdesk' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Jitbit Helpdesk' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Jitbit Helpdesk (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Jitbit Helpdesk'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Jitbit Helpdesk' (Test) e ajustar autenticação (JITBIT_HELPDESK_TOKEN via env var).",
      "Importar dashboard oficial para 'Jitbit Helpdesk' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Jitbit Helpdesk'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Jitbit Helpdesk (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Jitbit Helpdesk' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Jitbit Helpdesk' (Test) and tune authentication (JITBIT_HELPDESK_TOKEN via env var).",
      "Import the official dashboard for 'Jitbit Helpdesk' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Jitbit Helpdesk'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Kayako",
    "descPt": "Helpdesk multicanal.",
    "descEn": "Multi-channel helpdesk.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Kayako no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Kayako' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Kayako' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Kayako' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Kayako in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Kayako' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Kayako' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Kayako' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Kayako (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Kayako'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Kayako' (Test) e ajustar autenticação (KAYAKO_TOKEN via env var).",
      "Importar dashboard oficial para 'Kayako' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Kayako'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Kayako (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Kayako' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Kayako' (Test) and tune authentication (KAYAKO_TOKEN via env var).",
      "Import the official dashboard for 'Kayako' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Kayako'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Visualização e Dashboards",
    "name": "Kibana (ELK)",
    "descPt": "Dashboards de logs.",
    "descEn": "Log dashboards.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Kibana (ELK) no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Kibana (ELK)' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Kibana (ELK)' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Kibana (ELK)' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Kibana (ELK) in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Kibana (ELK)' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Kibana (ELK)' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Kibana (ELK)' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Kibana (ELK) (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Kibana (ELK)'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Kibana (ELK)' (Test) e ajustar autenticação (KIBANA_ELK_TOKEN via env var).",
      "Importar dashboard oficial para 'Kibana (ELK)' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Kibana (ELK)'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Kibana (ELK) (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Kibana (ELK)' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Kibana (ELK)' (Test) and tune authentication (KIBANA_ELK_TOKEN via env var).",
      "Import the official dashboard for 'Kibana (ELK)' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Kibana (ELK)'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "Kubernetes",
    "descPt": "Monitoramento de contentores.",
    "descEn": "Container monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Kubernetes no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Kubernetes' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Kubernetes' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Kubernetes' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Kubernetes in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Kubernetes' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Kubernetes' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Kubernetes' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Kubernetes (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Kubernetes'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Kubernetes' (Test) e ajustar autenticação (KUBERNETES_TOKEN via env var).",
      "Importar dashboard oficial para 'Kubernetes' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Kubernetes'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Kubernetes (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Kubernetes' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Kubernetes' (Test) and tune authentication (KUBERNETES_TOKEN via env var).",
      "Import the official dashboard for 'Kubernetes' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Kubernetes'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Virtualização",
    "name": "KVM/libvirt",
    "descPt": "Virtualização Linux.",
    "descEn": "Linux virtualization.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para KVM/libvirt no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'KVM/libvirt' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'KVM/libvirt' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'KVM/libvirt' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for KVM/libvirt in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'KVM/libvirt' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'KVM/libvirt' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'KVM/libvirt' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para KVM/libvirt (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'KVM/libvirt'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'KVM/libvirt' (Test) e ajustar autenticação (KVM_LIBVIRT_TOKEN via env var).",
      "Importar dashboard oficial para 'KVM/libvirt' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'KVM/libvirt'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for KVM/libvirt (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'KVM/libvirt' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'KVM/libvirt' (Test) and tune authentication (KVM_LIBVIRT_TOKEN via env var).",
      "Import the official dashboard for 'KVM/libvirt' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'KVM/libvirt'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "Lansweeper",
    "descPt": "Descoberta e inventário IT.",
    "descEn": "IT discovery & inventory.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Lansweeper no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Lansweeper' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Lansweeper' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Lansweeper' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Lansweeper in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Lansweeper' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Lansweeper' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Lansweeper' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Lansweeper (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Lansweeper'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Lansweeper' (Test) e ajustar autenticação (LANSWEEPER_TOKEN via env var).",
      "Importar dashboard oficial para 'Lansweeper' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Lansweeper'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Lansweeper (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Lansweeper' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Lansweeper' (Test) and tune authentication (LANSWEEPER_TOKEN via env var).",
      "Import the official dashboard for 'Lansweeper' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Lansweeper'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "LibreNMS",
    "descPt": "Monitorização de rede SNMP.",
    "descEn": "SNMP network monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para LibreNMS no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'LibreNMS' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'LibreNMS' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'LibreNMS' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for LibreNMS in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'LibreNMS' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'LibreNMS' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'LibreNMS' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para LibreNMS (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'LibreNMS'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'LibreNMS' (Test) e ajustar autenticação (LIBRENMS_TOKEN via env var).",
      "Importar dashboard oficial para 'LibreNMS' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'LibreNMS'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for LibreNMS (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'LibreNMS' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'LibreNMS' (Test) and tune authentication (LIBRENMS_TOKEN via env var).",
      "Import the official dashboard for 'LibreNMS' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'LibreNMS'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Lightstep",
    "descPt": "Observabilidade distribuída.",
    "descEn": "Distributed observability.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Lightstep no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Lightstep' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Lightstep' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Lightstep' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Lightstep in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Lightstep' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Lightstep' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Lightstep' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Lightstep (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Lightstep'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Lightstep' (Test) e ajustar autenticação (LIGHTSTEP_TOKEN via env var).",
      "Importar dashboard oficial para 'Lightstep' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Lightstep'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Lightstep (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Lightstep' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Lightstep' (Test) and tune authentication (LIGHTSTEP_TOKEN via env var).",
      "Import the official dashboard for 'Lightstep' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Lightstep'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Line Notify",
    "descPt": "Push de alertas para grupos LINE.",
    "descEn": "Push alerts to LINE groups.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Line Notify no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Line Notify' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Line Notify' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Line Notify' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Line Notify in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Line Notify' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Line Notify' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Line Notify' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Line Notify (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Line Notify'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Line Notify' (Test) e ajustar autenticação (LINE_NOTIFY_TOKEN via env var).",
      "Importar dashboard oficial para 'Line Notify' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Line Notify'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Line Notify (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Line Notify' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Line Notify' (Test) and tune authentication (LINE_NOTIFY_TOKEN via env var).",
      "Import the official dashboard for 'Line Notify' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Line Notify'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Cloud",
    "name": "Linode (Akamai)",
    "descPt": "Cloud Akamai/Linode.",
    "descEn": "Akamai/Linode cloud.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Linode (Akamai) no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Linode (Akamai)' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Linode (Akamai)' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Linode (Akamai)' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Linode (Akamai) in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Linode (Akamai)' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Linode (Akamai)' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Linode (Akamai)' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Linode (Akamai) (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Linode (Akamai)'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Linode (Akamai)' (Test) e ajustar autenticação (LINODE_AKAMAI_TOKEN via env var).",
      "Importar dashboard oficial para 'Linode (Akamai)' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Linode (Akamai)'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Linode (Akamai) (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Linode (Akamai)' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Linode (Akamai)' (Test) and tune authentication (LINODE_AKAMAI_TOKEN via env var).",
      "Import the official dashboard for 'Linode (Akamai)' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Linode (Akamai)'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "LogRhythm",
    "descPt": "SIEM empresarial.",
    "descEn": "Enterprise SIEM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para LogRhythm no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'LogRhythm' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'LogRhythm' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'LogRhythm' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for LogRhythm in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'LogRhythm' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'LogRhythm' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'LogRhythm' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para LogRhythm (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'LogRhythm'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'LogRhythm' (Test) e ajustar autenticação (LOGRHYTHM_TOKEN via env var).",
      "Importar dashboard oficial para 'LogRhythm' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'LogRhythm'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for LogRhythm (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'LogRhythm' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'LogRhythm' (Test) and tune authentication (LOGRHYTHM_TOKEN via env var).",
      "Import the official dashboard for 'LogRhythm' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'LogRhythm'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Logstash",
    "descPt": "Pipeline ETL Elastic.",
    "descEn": "Elastic ETL pipeline.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Logstash no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Logstash' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Logstash' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Logstash' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Logstash in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Logstash' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Logstash' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Logstash' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Logstash (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Logstash'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Logstash' (Test) e ajustar autenticação (LOGSTASH_TOKEN via env var).",
      "Importar dashboard oficial para 'Logstash' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Logstash'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Logstash (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Logstash' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Logstash' (Test) and tune authentication (LOGSTASH_TOKEN via env var).",
      "Import the official dashboard for 'Logstash' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Logstash'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Email",
    "name": "Mailgun",
    "descPt": "Envio de e-mails de alerta via API REST.",
    "descEn": "Alert email delivery via REST API.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Mailgun no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Mailgun' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Mailgun' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Mailgun' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Mailgun in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Mailgun' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Mailgun' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Mailgun' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Mailgun (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Mailgun'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Mailgun' (Test) e ajustar autenticação (MAILGUN_TOKEN via env var).",
      "Importar dashboard oficial para 'Mailgun' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Mailgun'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Mailgun (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Mailgun' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Mailgun' (Test) and tune authentication (MAILGUN_TOKEN via env var).",
      "Import the official dashboard for 'Mailgun' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Mailgun'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "ManageEngine OpManager",
    "descPt": "Monitor de redes/servidores.",
    "descEn": "Network/server monitor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para ManageEngine OpManager no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'ManageEngine OpManager' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'ManageEngine OpManager' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'ManageEngine OpManager' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for ManageEngine OpManager in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'ManageEngine OpManager' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'ManageEngine OpManager' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'ManageEngine OpManager' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para ManageEngine OpManager (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'ManageEngine OpManager'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'ManageEngine OpManager' (Test) e ajustar autenticação (MANAGEENGINE_OPMANAGER_TOKEN via env var).",
      "Importar dashboard oficial para 'ManageEngine OpManager' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'ManageEngine OpManager'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for ManageEngine OpManager (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'ManageEngine OpManager' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'ManageEngine OpManager' (Test) and tune authentication (MANAGEENGINE_OPMANAGER_TOKEN via env var).",
      "Import the official dashboard for 'ManageEngine OpManager' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'ManageEngine OpManager'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "ManageEngine ServiceDesk",
    "descPt": "ITSM completo.",
    "descEn": "Full ITSM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para ManageEngine ServiceDesk no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'ManageEngine ServiceDesk' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'ManageEngine ServiceDesk' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'ManageEngine ServiceDesk' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for ManageEngine ServiceDesk in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'ManageEngine ServiceDesk' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'ManageEngine ServiceDesk' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'ManageEngine ServiceDesk' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para ManageEngine ServiceDesk (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'ManageEngine ServiceDesk'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'ManageEngine ServiceDesk' (Test) e ajustar autenticação (MANAGEENGINE_SERVICEDESK_TOKEN via env var).",
      "Importar dashboard oficial para 'ManageEngine ServiceDesk' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'ManageEngine ServiceDesk'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for ManageEngine ServiceDesk (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'ManageEngine ServiceDesk' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'ManageEngine ServiceDesk' (Test) and tune authentication (MANAGEENGINE_SERVICEDESK_TOKEN via env var).",
      "Import the official dashboard for 'ManageEngine ServiceDesk' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'ManageEngine ServiceDesk'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "MariaDB",
    "descPt": "RDBMS open-source.",
    "descEn": "Open-source RDBMS.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para MariaDB no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'MariaDB' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'MariaDB' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'MariaDB' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for MariaDB in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'MariaDB' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'MariaDB' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'MariaDB' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para MariaDB (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'MariaDB'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'MariaDB' (Test) e ajustar autenticação (MARIADB_TOKEN via env var).",
      "Importar dashboard oficial para 'MariaDB' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'MariaDB'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for MariaDB (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'MariaDB' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'MariaDB' (Test) and tune authentication (MARIADB_TOKEN via env var).",
      "Import the official dashboard for 'MariaDB' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'MariaDB'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Mattermost",
    "descPt": "Chat corporativo.",
    "descEn": "Corporate chat.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Mattermost no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Mattermost' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Mattermost' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Mattermost' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Mattermost in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Mattermost' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Mattermost' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Mattermost' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Mattermost (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Mattermost'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Mattermost' (Test) e ajustar autenticação (MATTERMOST_TOKEN via env var).",
      "Importar dashboard oficial para 'Mattermost' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Mattermost'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Mattermost (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Mattermost' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Mattermost' (Test) and tune authentication (MATTERMOST_TOKEN via env var).",
      "Import the official dashboard for 'Mattermost' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Mattermost'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "Microsoft Azure",
    "descPt": "Monitorar VMs e serviços.",
    "descEn": "Monitor VMs and services.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Microsoft Azure no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Microsoft Azure' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Microsoft Azure' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Microsoft Azure' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Microsoft Azure in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Microsoft Azure' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Microsoft Azure' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Microsoft Azure' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Microsoft Azure (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Microsoft Azure'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Microsoft Azure' (Test) e ajustar autenticação (MICROSOFT_AZURE_TOKEN via env var).",
      "Importar dashboard oficial para 'Microsoft Azure' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Microsoft Azure'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Microsoft Azure (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Microsoft Azure' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Microsoft Azure' (Test) and tune authentication (MICROSOFT_AZURE_TOKEN via env var).",
      "Import the official dashboard for 'Microsoft Azure' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Microsoft Azure'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Email",
    "name": "Microsoft Exchange Server",
    "descPt": "Notificações via SMTP/EWS Exchange on-prem.",
    "descEn": "On-prem Exchange SMTP/EWS notifications.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Microsoft Exchange Server no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Microsoft Exchange Server' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Microsoft Exchange Server' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Microsoft Exchange Server' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Microsoft Exchange Server in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Microsoft Exchange Server' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Microsoft Exchange Server' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Microsoft Exchange Server' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Microsoft Exchange Server (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Microsoft Exchange Server'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Microsoft Exchange Server' (Test) e ajustar autenticação (MICROSOFT_EXCHANGE_SERVER_TOKEN via env var).",
      "Importar dashboard oficial para 'Microsoft Exchange Server' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Microsoft Exchange Server'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Microsoft Exchange Server (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Microsoft Exchange Server' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Microsoft Exchange Server' (Test) and tune authentication (MICROSOFT_EXCHANGE_SERVER_TOKEN via env var).",
      "Import the official dashboard for 'Microsoft Exchange Server' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Microsoft Exchange Server'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Email",
    "name": "Microsoft Outlook 365",
    "descPt": "Envio de alertas por Outlook/Exchange Online.",
    "descEn": "Outlook/Exchange Online alerts.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Microsoft Outlook 365 no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Microsoft Outlook 365' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Microsoft Outlook 365' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Microsoft Outlook 365' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Microsoft Outlook 365 in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Microsoft Outlook 365' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Microsoft Outlook 365' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Microsoft Outlook 365' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Microsoft Outlook 365 (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Microsoft Outlook 365'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Microsoft Outlook 365' (Test) e ajustar autenticação (MICROSOFT_OUTLOOK_365_TOKEN via env var).",
      "Importar dashboard oficial para 'Microsoft Outlook 365' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Microsoft Outlook 365'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Microsoft Outlook 365 (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Microsoft Outlook 365' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Microsoft Outlook 365' (Test) and tune authentication (MICROSOFT_OUTLOOK_365_TOKEN via env var).",
      "Import the official dashboard for 'Microsoft Outlook 365' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Microsoft Outlook 365'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Microsoft Sentinel",
    "descPt": "Cloud SIEM Azure.",
    "descEn": "Azure cloud SIEM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Microsoft Sentinel no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Microsoft Sentinel' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Microsoft Sentinel' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Microsoft Sentinel' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Microsoft Sentinel in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Microsoft Sentinel' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Microsoft Sentinel' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Microsoft Sentinel' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Microsoft Sentinel (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Microsoft Sentinel'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Microsoft Sentinel' (Test) e ajustar autenticação (MICROSOFT_SENTINEL_TOKEN via env var).",
      "Importar dashboard oficial para 'Microsoft Sentinel' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Microsoft Sentinel'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Microsoft Sentinel (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Microsoft Sentinel' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Microsoft Sentinel' (Test) and tune authentication (MICROSOFT_SENTINEL_TOKEN via env var).",
      "Import the official dashboard for 'Microsoft Sentinel' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Microsoft Sentinel'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "Microsoft SQL Server",
    "descPt": "RDBMS Microsoft.",
    "descEn": "Microsoft RDBMS.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Microsoft SQL Server no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Microsoft SQL Server' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Microsoft SQL Server' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Microsoft SQL Server' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Microsoft SQL Server in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Microsoft SQL Server' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Microsoft SQL Server' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Microsoft SQL Server' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Microsoft SQL Server (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Microsoft SQL Server'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Microsoft SQL Server' (Test) e ajustar autenticação (MICROSOFT_SQL_SERVER_TOKEN via env var).",
      "Importar dashboard oficial para 'Microsoft SQL Server' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Microsoft SQL Server'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Microsoft SQL Server (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Microsoft SQL Server' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Microsoft SQL Server' (Test) and tune authentication (MICROSOFT_SQL_SERVER_TOKEN via env var).",
      "Import the official dashboard for 'Microsoft SQL Server' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Microsoft SQL Server'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Microsoft Teams",
    "descPt": "Webhooks para incidentes.",
    "descEn": "Webhooks for incidents.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Microsoft Teams no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Microsoft Teams' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Microsoft Teams' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Microsoft Teams' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Microsoft Teams in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Microsoft Teams' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Microsoft Teams' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Microsoft Teams' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Microsoft Teams (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Microsoft Teams'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Microsoft Teams' (Test) e ajustar autenticação (MICROSOFT_TEAMS_TOKEN via env var).",
      "Importar dashboard oficial para 'Microsoft Teams' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Microsoft Teams'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Microsoft Teams (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Microsoft Teams' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Microsoft Teams' (Test) and tune authentication (MICROSOFT_TEAMS_TOKEN via env var).",
      "Import the official dashboard for 'Microsoft Teams' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Microsoft Teams'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "MikroTik",
    "descPt": "Monitoramento via SNMP.",
    "descEn": "SNMP monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para MikroTik no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'MikroTik' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'MikroTik' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'MikroTik' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for MikroTik in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'MikroTik' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'MikroTik' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'MikroTik' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para MikroTik (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'MikroTik'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'MikroTik' (Test) e ajustar autenticação (MIKROTIK_TOKEN via env var).",
      "Importar dashboard oficial para 'MikroTik' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'MikroTik'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for MikroTik (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'MikroTik' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'MikroTik' (Test) and tune authentication (MIKROTIK_TOKEN via env var).",
      "Import the official dashboard for 'MikroTik' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'MikroTik'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Storage/NAS",
    "name": "MinIO",
    "descPt": "Object storage S3-compat.",
    "descEn": "S3-compatible object storage.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para MinIO no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'MinIO' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'MinIO' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'MinIO' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for MinIO in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'MinIO' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'MinIO' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'MinIO' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para MinIO (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'MinIO'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'MinIO' (Test) e ajustar autenticação (MINIO_TOKEN via env var).",
      "Importar dashboard oficial para 'MinIO' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'MinIO'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for MinIO (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'MinIO' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'MinIO' (Test) and tune authentication (MINIO_TOKEN via env var).",
      "Import the official dashboard for 'MinIO' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'MinIO'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "MongoDB",
    "descPt": "NoSQL document store.",
    "descEn": "NoSQL document store.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para MongoDB no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'MongoDB' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'MongoDB' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'MongoDB' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for MongoDB in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'MongoDB' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'MongoDB' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'MongoDB' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para MongoDB (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'MongoDB'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'MongoDB' (Test) e ajustar autenticação (MONGODB_TOKEN via env var).",
      "Importar dashboard oficial para 'MongoDB' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'MongoDB'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for MongoDB (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'MongoDB' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'MongoDB' (Test) and tune authentication (MONGODB_TOKEN via env var).",
      "Import the official dashboard for 'MongoDB' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'MongoDB'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Nagios Core",
    "descPt": "Sincronização de eventos e dependências.",
    "descEn": "Event and dependency sync.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Nagios Core no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Nagios Core' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Nagios Core' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Nagios Core' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Nagios Core in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Nagios Core' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Nagios Core' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Nagios Core' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Nagios Core (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Nagios Core'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Nagios Core' (Test) e ajustar autenticação (NAGIOS_CORE_TOKEN via env var).",
      "Importar dashboard oficial para 'Nagios Core' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Nagios Core'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Nagios Core (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Nagios Core' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Nagios Core' (Test) and tune authentication (NAGIOS_CORE_TOKEN via env var).",
      "Import the official dashboard for 'Nagios Core' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Nagios Core'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "NetBox",
    "descPt": "DCIM e IPAM.",
    "descEn": "DCIM & IPAM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para NetBox no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'NetBox' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'NetBox' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'NetBox' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for NetBox in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'NetBox' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'NetBox' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'NetBox' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para NetBox (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'NetBox'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'NetBox' (Test) e ajustar autenticação (NETBOX_TOKEN via env var).",
      "Importar dashboard oficial para 'NetBox' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'NetBox'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for NetBox (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'NetBox' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'NetBox' (Test) and tune authentication (NETBOX_TOKEN via env var).",
      "Import the official dashboard for 'NetBox' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'NetBox'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "New Relic",
    "descPt": "APM e correlação de incidentes.",
    "descEn": "APM and incident correlation.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para New Relic no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'New Relic' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'New Relic' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'New Relic' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for New Relic in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'New Relic' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'New Relic' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'New Relic' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para New Relic (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'New Relic'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'New Relic' (Test) e ajustar autenticação (NEW_RELIC_TOKEN via env var).",
      "Importar dashboard oficial para 'New Relic' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'New Relic'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for New Relic (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'New Relic' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'New Relic' (Test) and tune authentication (NEW_RELIC_TOKEN via env var).",
      "Import the official dashboard for 'New Relic' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'New Relic'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "NGINX",
    "descPt": "Reverse proxy e métricas stub_status.",
    "descEn": "Reverse proxy and stub_status metrics.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para NGINX no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'NGINX' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'NGINX' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'NGINX' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for NGINX in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'NGINX' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'NGINX' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'NGINX' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para NGINX (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'NGINX'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'NGINX' (Test) e ajustar autenticação (NGINX_TOKEN via env var).",
      "Importar dashboard oficial para 'NGINX' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'NGINX'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for NGINX (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'NGINX' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'NGINX' (Test) and tune authentication (NGINX_TOKEN via env var).",
      "Import the official dashboard for 'NGINX' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'NGINX'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "NinjaOne",
    "descPt": "RMM e ticketing.",
    "descEn": "RMM & ticketing.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para NinjaOne no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'NinjaOne' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'NinjaOne' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'NinjaOne' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for NinjaOne in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'NinjaOne' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'NinjaOne' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'NinjaOne' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para NinjaOne (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'NinjaOne'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'NinjaOne' (Test) e ajustar autenticação (NINJAONE_TOKEN via env var).",
      "Importar dashboard oficial para 'NinjaOne' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'NinjaOne'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for NinjaOne (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'NinjaOne' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'NinjaOne' (Test) and tune authentication (NINJAONE_TOKEN via env var).",
      "Import the official dashboard for 'NinjaOne' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'NinjaOne'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "ntfy.sh",
    "descPt": "Push HTTP simples para tópicos.",
    "descEn": "Lightweight HTTP push to topics.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para ntfy.sh no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'ntfy.sh' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'ntfy.sh' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'ntfy.sh' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for ntfy.sh in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'ntfy.sh' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'ntfy.sh' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'ntfy.sh' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para ntfy.sh (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'ntfy.sh'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'ntfy.sh' (Test) e ajustar autenticação (NTFY_SH_TOKEN via env var).",
      "Importar dashboard oficial para 'ntfy.sh' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'ntfy.sh'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for ntfy.sh (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'ntfy.sh' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'ntfy.sh' (Test) and tune authentication (NTFY_SH_TOKEN via env var).",
      "Import the official dashboard for 'ntfy.sh' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'ntfy.sh'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Observium",
    "descPt": "Monitor de rede SNMP.",
    "descEn": "SNMP network monitor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Observium no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Observium' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Observium' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Observium' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Observium in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Observium' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Observium' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Observium' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Observium (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Observium'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Observium' (Test) e ajustar autenticação (OBSERVIUM_TOKEN via env var).",
      "Importar dashboard oficial para 'Observium' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Observium'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Observium (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Observium' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Observium' (Test) and tune authentication (OBSERVIUM_TOKEN via env var).",
      "Import the official dashboard for 'Observium' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Observium'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "OCS Inventory NG",
    "descPt": "Inventário open-source.",
    "descEn": "Open-source inventory.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para OCS Inventory NG no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'OCS Inventory NG' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'OCS Inventory NG' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'OCS Inventory NG' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for OCS Inventory NG in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'OCS Inventory NG' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'OCS Inventory NG' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'OCS Inventory NG' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para OCS Inventory NG (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'OCS Inventory NG'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'OCS Inventory NG' (Test) e ajustar autenticação (OCS_INVENTORY_NG_TOKEN via env var).",
      "Importar dashboard oficial para 'OCS Inventory NG' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'OCS Inventory NG'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for OCS Inventory NG (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'OCS Inventory NG' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'OCS Inventory NG' (Test) and tune authentication (OCS_INVENTORY_NG_TOKEN via env var).",
      "Import the official dashboard for 'OCS Inventory NG' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'OCS Inventory NG'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "OpenNMS",
    "descPt": "Monitor empresarial open-source.",
    "descEn": "Open-source enterprise monitor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para OpenNMS no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'OpenNMS' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'OpenNMS' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'OpenNMS' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for OpenNMS in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'OpenNMS' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'OpenNMS' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'OpenNMS' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para OpenNMS (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'OpenNMS'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'OpenNMS' (Test) e ajustar autenticação (OPENNMS_TOKEN via env var).",
      "Importar dashboard oficial para 'OpenNMS' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'OpenNMS'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for OpenNMS (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'OpenNMS' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'OpenNMS' (Test) and tune authentication (OPENNMS_TOKEN via env var).",
      "Import the official dashboard for 'OpenNMS' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'OpenNMS'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "OPNsense",
    "descPt": "Firewall open-source.",
    "descEn": "Open-source firewall.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para OPNsense no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'OPNsense' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'OPNsense' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'OPNsense' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for OPNsense in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'OPNsense' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'OPNsense' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'OPNsense' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para OPNsense (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'OPNsense'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'OPNsense' (Test) e ajustar autenticação (OPNSENSE_TOKEN via env var).",
      "Importar dashboard oficial para 'OPNsense' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'OPNsense'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for OPNsense (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'OPNsense' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'OPNsense' (Test) and tune authentication (OPNSENSE_TOKEN via env var).",
      "Import the official dashboard for 'OPNsense' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'OPNsense'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Opsgenie",
    "descPt": "Gestão de alertas.",
    "descEn": "Alert management.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Opsgenie no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Opsgenie' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Opsgenie' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Opsgenie' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Opsgenie in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Opsgenie' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Opsgenie' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Opsgenie' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Opsgenie (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Opsgenie'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Opsgenie' (Test) e ajustar autenticação (OPSGENIE_TOKEN via env var).",
      "Importar dashboard oficial para 'Opsgenie' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Opsgenie'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Opsgenie (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Opsgenie' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Opsgenie' (Test) and tune authentication (OPSGENIE_TOKEN via env var).",
      "Import the official dashboard for 'Opsgenie' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Opsgenie'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "Oracle Database",
    "descPt": "RDBMS Oracle.",
    "descEn": "Oracle RDBMS.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Oracle Database no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Oracle Database' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Oracle Database' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Oracle Database' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Oracle Database in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Oracle Database' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Oracle Database' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Oracle Database' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Oracle Database (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Oracle Database'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Oracle Database' (Test) e ajustar autenticação (ORACLE_DATABASE_TOKEN via env var).",
      "Importar dashboard oficial para 'Oracle Database' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Oracle Database'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Oracle Database (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Oracle Database' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Oracle Database' (Test) and tune authentication (ORACLE_DATABASE_TOKEN via env var).",
      "Import the official dashboard for 'Oracle Database' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Oracle Database'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "osTicket",
    "descPt": "Helpdesk open-source para PME.",
    "descEn": "Open-source SMB helpdesk.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para osTicket no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'osTicket' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'osTicket' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'osTicket' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for osTicket in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'osTicket' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'osTicket' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'osTicket' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para osTicket (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'osTicket'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'osTicket' (Test) e ajustar autenticação (OSTICKET_TOKEN via env var).",
      "Importar dashboard oficial para 'osTicket' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'osTicket'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for osTicket (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'osTicket' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'osTicket' (Test) and tune authentication (OSTICKET_TOKEN via env var).",
      "Import the official dashboard for 'osTicket' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'osTicket'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "OTRS",
    "descPt": "Sistema de chamados.",
    "descEn": "Ticket system.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para OTRS no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'OTRS' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'OTRS' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'OTRS' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for OTRS in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'OTRS' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'OTRS' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'OTRS' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para OTRS (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'OTRS'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'OTRS' (Test) e ajustar autenticação (OTRS_TOKEN via env var).",
      "Importar dashboard oficial para 'OTRS' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'OTRS'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for OTRS (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'OTRS' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'OTRS' (Test) and tune authentication (OTRS_TOKEN via env var).",
      "Import the official dashboard for 'OTRS' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'OTRS'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Paessler PRTG",
    "descPt": "Sondas de rede complementares.",
    "descEn": "Complementary network probes.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Paessler PRTG no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Paessler PRTG' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Paessler PRTG' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Paessler PRTG' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Paessler PRTG in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Paessler PRTG' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Paessler PRTG' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Paessler PRTG' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Paessler PRTG (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Paessler PRTG'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Paessler PRTG' (Test) e ajustar autenticação (PAESSLER_PRTG_TOKEN via env var).",
      "Importar dashboard oficial para 'Paessler PRTG' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Paessler PRTG'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Paessler PRTG (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Paessler PRTG' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Paessler PRTG' (Test) and tune authentication (PAESSLER_PRTG_TOKEN via env var).",
      "Import the official dashboard for 'Paessler PRTG' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Paessler PRTG'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "PagerDuty",
    "descPt": "Gestão de incidentes 24/7.",
    "descEn": "24/7 incident management.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para PagerDuty no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'PagerDuty' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'PagerDuty' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'PagerDuty' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for PagerDuty in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'PagerDuty' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'PagerDuty' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'PagerDuty' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para PagerDuty (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'PagerDuty'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'PagerDuty' (Test) e ajustar autenticação (PAGERDUTY_TOKEN via env var).",
      "Importar dashboard oficial para 'PagerDuty' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'PagerDuty'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for PagerDuty (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'PagerDuty' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'PagerDuty' (Test) and tune authentication (PAGERDUTY_TOKEN via env var).",
      "Import the official dashboard for 'PagerDuty' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'PagerDuty'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "Palo Alto Networks",
    "descPt": "XML API e SNMP para telemetria.",
    "descEn": "XML API and SNMP for telemetry.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Palo Alto Networks no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Palo Alto Networks' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Palo Alto Networks' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Palo Alto Networks' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Palo Alto Networks in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Palo Alto Networks' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Palo Alto Networks' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Palo Alto Networks' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Palo Alto Networks (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Palo Alto Networks'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Palo Alto Networks' (Test) e ajustar autenticação (PALO_ALTO_NETWORKS_TOKEN via env var).",
      "Importar dashboard oficial para 'Palo Alto Networks' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Palo Alto Networks'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Palo Alto Networks (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Palo Alto Networks' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Palo Alto Networks' (Test) and tune authentication (PALO_ALTO_NETWORKS_TOKEN via env var).",
      "Import the official dashboard for 'Palo Alto Networks' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Palo Alto Networks'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Pandora FMS",
    "descPt": "Monitor flexível.",
    "descEn": "Flexible monitor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Pandora FMS no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Pandora FMS' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Pandora FMS' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Pandora FMS' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Pandora FMS in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Pandora FMS' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Pandora FMS' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Pandora FMS' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Pandora FMS (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Pandora FMS'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Pandora FMS' (Test) e ajustar autenticação (PANDORA_FMS_TOKEN via env var).",
      "Importar dashboard oficial para 'Pandora FMS' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Pandora FMS'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Pandora FMS (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Pandora FMS' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Pandora FMS' (Test) and tune authentication (PANDORA_FMS_TOKEN via env var).",
      "Import the official dashboard for 'Pandora FMS' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Pandora FMS'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "pfSense",
    "descPt": "SNMP e Syslog para firewall comunitária.",
    "descEn": "SNMP/Syslog for community firewall.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para pfSense no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'pfSense' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'pfSense' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'pfSense' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for pfSense in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'pfSense' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'pfSense' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'pfSense' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para pfSense (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'pfSense'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'pfSense' (Test) e ajustar autenticação (PFSENSE_TOKEN via env var).",
      "Importar dashboard oficial para 'pfSense' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'pfSense'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for pfSense (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'pfSense' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'pfSense' (Test) and tune authentication (PFSENSE_TOKEN via env var).",
      "Import the official dashboard for 'pfSense' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'pfSense'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "CRM",
    "name": "Pipedrive",
    "descPt": "CRM de vendas PME.",
    "descEn": "SMB sales CRM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Pipedrive no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Pipedrive' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Pipedrive' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Pipedrive' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Pipedrive in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Pipedrive' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Pipedrive' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Pipedrive' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Pipedrive (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Pipedrive'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Pipedrive' (Test) e ajustar autenticação (PIPEDRIVE_TOKEN via env var).",
      "Importar dashboard oficial para 'Pipedrive' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Pipedrive'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Pipedrive (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Pipedrive' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Pipedrive' (Test) and tune authentication (PIPEDRIVE_TOKEN via env var).",
      "Import the official dashboard for 'Pipedrive' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Pipedrive'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SMS/Voz",
    "name": "Plivo",
    "descPt": "SMS/voz com webhooks programáveis.",
    "descEn": "SMS/voice with programmable webhooks.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Plivo no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Plivo' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Plivo' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Plivo' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Plivo in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Plivo' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Plivo' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Plivo' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Plivo (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Plivo'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Plivo' (Test) e ajustar autenticação (PLIVO_TOKEN via env var).",
      "Importar dashboard oficial para 'Plivo' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Plivo'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Plivo (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Plivo' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Plivo' (Test) and tune authentication (PLIVO_TOKEN via env var).",
      "Import the official dashboard for 'Plivo' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Plivo'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Email",
    "name": "Postfix MTA",
    "descPt": "Relay SMTP local para entrega de alertas.",
    "descEn": "Local SMTP relay for alert delivery.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Postfix MTA no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Postfix MTA' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Postfix MTA' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Postfix MTA' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Postfix MTA in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Postfix MTA' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Postfix MTA' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Postfix MTA' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Postfix MTA (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Postfix MTA'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Postfix MTA' (Test) e ajustar autenticação (POSTFIX_MTA_TOKEN via env var).",
      "Importar dashboard oficial para 'Postfix MTA' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Postfix MTA'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Postfix MTA (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Postfix MTA' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Postfix MTA' (Test) and tune authentication (POSTFIX_MTA_TOKEN via env var).",
      "Import the official dashboard for 'Postfix MTA' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Postfix MTA'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Visualização e Dashboards",
    "name": "Power BI",
    "descPt": "Relatórios de performance.",
    "descEn": "Performance reports.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Power BI no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Power BI' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Power BI' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Power BI' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Power BI in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Power BI' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Power BI' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Power BI' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Power BI (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Power BI'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Power BI' (Test) e ajustar autenticação (POWER_BI_TOKEN via env var).",
      "Importar dashboard oficial para 'Power BI' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Power BI'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Power BI (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Power BI' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Power BI' (Test) and tune authentication (POWER_BI_TOKEN via env var).",
      "Import the official dashboard for 'Power BI' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Power BI'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Prometheus",
    "descPt": "Coleta de métricas (via promobix).",
    "descEn": "Metrics collection (via promobix).",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Prometheus no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Prometheus' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Prometheus' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Prometheus' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Prometheus in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Prometheus' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Prometheus' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Prometheus' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Prometheus (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Prometheus'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Prometheus' (Test) e ajustar autenticação (PROMETHEUS_TOKEN via env var).",
      "Importar dashboard oficial para 'Prometheus' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Prometheus'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Prometheus (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Prometheus' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Prometheus' (Test) and tune authentication (PROMETHEUS_TOKEN via env var).",
      "Import the official dashboard for 'Prometheus' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Prometheus'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "Puppet",
    "descPt": "Automação de infraestrutura.",
    "descEn": "Infrastructure automation.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Puppet no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Puppet' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Puppet' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Puppet' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Puppet in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Puppet' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Puppet' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Puppet' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Puppet (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Puppet'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Puppet' (Test) e ajustar autenticação (PUPPET_TOKEN via env var).",
      "Importar dashboard oficial para 'Puppet' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Puppet'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Puppet (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Puppet' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Puppet' (Test) and tune authentication (PUPPET_TOKEN via env var).",
      "Import the official dashboard for 'Puppet' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Puppet'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Pushover",
    "descPt": "Push notifications para mobile/desktop.",
    "descEn": "Mobile/desktop push notifications.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Pushover no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Pushover' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Pushover' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Pushover' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Pushover in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Pushover' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Pushover' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Pushover' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Pushover (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Pushover'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Pushover' (Test) e ajustar autenticação (PUSHOVER_TOKEN via env var).",
      "Importar dashboard oficial para 'Pushover' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Pushover'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Pushover (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Pushover' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Pushover' (Test) and tune authentication (PUSHOVER_TOKEN via env var).",
      "Import the official dashboard for 'Pushover' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Pushover'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria/Filas",
    "name": "RabbitMQ",
    "descPt": "Pipeline de eventos via AMQP.",
    "descEn": "Event pipeline via AMQP.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para RabbitMQ no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'RabbitMQ' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'RabbitMQ' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'RabbitMQ' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for RabbitMQ in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'RabbitMQ' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'RabbitMQ' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'RabbitMQ' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para RabbitMQ (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'RabbitMQ'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'RabbitMQ' (Test) e ajustar autenticação (RABBITMQ_TOKEN via env var).",
      "Importar dashboard oficial para 'RabbitMQ' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'RabbitMQ'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for RabbitMQ (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'RabbitMQ' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'RabbitMQ' (Test) and tune authentication (RABBITMQ_TOKEN via env var).",
      "Import the official dashboard for 'RabbitMQ' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'RabbitMQ'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "Ralph",
    "descPt": "DCIM e gestão de ativos.",
    "descEn": "DCIM & asset management.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Ralph no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Ralph' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Ralph' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Ralph' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Ralph in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Ralph' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Ralph' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Ralph' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Ralph (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Ralph'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Ralph' (Test) e ajustar autenticação (RALPH_TOKEN via env var).",
      "Importar dashboard oficial para 'Ralph' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Ralph'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Ralph (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Ralph' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Ralph' (Test) and tune authentication (RALPH_TOKEN via env var).",
      "Import the official dashboard for 'Ralph' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Ralph'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Raygun",
    "descPt": "APM e crash reporting.",
    "descEn": "APM & crash reporting.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Raygun no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Raygun' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Raygun' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Raygun' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Raygun in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Raygun' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Raygun' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Raygun' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Raygun (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Raygun'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Raygun' (Test) e ajustar autenticação (RAYGUN_TOKEN via env var).",
      "Importar dashboard oficial para 'Raygun' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Raygun'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Raygun (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Raygun' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Raygun' (Test) and tune authentication (RAYGUN_TOKEN via env var).",
      "Import the official dashboard for 'Raygun' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Raygun'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "Redis",
    "descPt": "Cache in-memory.",
    "descEn": "In-memory cache.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Redis no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Redis' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Redis' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Redis' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Redis in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Redis' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Redis' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Redis' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Redis (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Redis'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Redis' (Test) e ajustar autenticação (REDIS_TOKEN via env var).",
      "Importar dashboard oficial para 'Redis' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Redis'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Redis (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Redis' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Redis' (Test) and tune authentication (REDIS_TOKEN via env var).",
      "Import the official dashboard for 'Redis' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Redis'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "Redmine",
    "descPt": "Gestão de projetos.",
    "descEn": "Project management.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Redmine no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Redmine' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Redmine' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Redmine' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Redmine in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Redmine' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Redmine' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Redmine' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Redmine (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Redmine'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Redmine' (Test) e ajustar autenticação (REDMINE_TOKEN via env var).",
      "Importar dashboard oficial para 'Redmine' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Redmine'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Redmine (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Redmine' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Redmine' (Test) and tune authentication (REDMINE_TOKEN via env var).",
      "Import the official dashboard for 'Redmine' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Redmine'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Backup",
    "name": "Restic",
    "descPt": "Backup encriptado moderno.",
    "descEn": "Modern encrypted backup.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Restic no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Restic' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Restic' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Restic' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Restic in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Restic' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Restic' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Restic' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Restic (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Restic'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Restic' (Test) e ajustar autenticação (RESTIC_TOKEN via env var).",
      "Importar dashboard oficial para 'Restic' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Restic'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Restic (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Restic' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Restic' (Test) and tune authentication (RESTIC_TOKEN via env var).",
      "Import the official dashboard for 'Restic' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Restic'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Rocket.Chat",
    "descPt": "Plataforma de comunicação.",
    "descEn": "Communication platform.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Rocket.Chat no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Rocket.Chat' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Rocket.Chat' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Rocket.Chat' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Rocket.Chat in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Rocket.Chat' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Rocket.Chat' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Rocket.Chat' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Rocket.Chat (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Rocket.Chat'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Rocket.Chat' (Test) e ajustar autenticação (ROCKET_CHAT_TOKEN via env var).",
      "Importar dashboard oficial para 'Rocket.Chat' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Rocket.Chat'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Rocket.Chat (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Rocket.Chat' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Rocket.Chat' (Test) and tune authentication (ROCKET_CHAT_TOKEN via env var).",
      "Import the official dashboard for 'Rocket.Chat' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Rocket.Chat'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Rollbar",
    "descPt": "Tracking de erros aplicacionais.",
    "descEn": "Application error tracking.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Rollbar no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Rollbar' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Rollbar' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Rollbar' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Rollbar in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Rollbar' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Rollbar' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Rollbar' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Rollbar (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Rollbar'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Rollbar' (Test) e ajustar autenticação (ROLLBAR_TOKEN via env var).",
      "Importar dashboard oficial para 'Rollbar' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Rollbar'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Rollbar (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Rollbar' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Rollbar' (Test) and tune authentication (ROLLBAR_TOKEN via env var).",
      "Import the official dashboard for 'Rollbar' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Rollbar'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "Rootly",
    "descPt": "Resposta a incidentes automatizada.",
    "descEn": "Automated incident response.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Rootly no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Rootly' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Rootly' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Rootly' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Rootly in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Rootly' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Rootly' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Rootly' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Rootly (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Rootly'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Rootly' (Test) e ajustar autenticação (ROOTLY_TOKEN via env var).",
      "Importar dashboard oficial para 'Rootly' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Rootly'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Rootly (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Rootly' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Rootly' (Test) and tune authentication (ROOTLY_TOKEN via env var).",
      "Import the official dashboard for 'Rootly' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Rootly'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Securonix",
    "descPt": "Cloud SIEM/UEBA.",
    "descEn": "Cloud SIEM/UEBA.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Securonix no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Securonix' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Securonix' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Securonix' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Securonix in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Securonix' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Securonix' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Securonix' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Securonix (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Securonix'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Securonix' (Test) e ajustar autenticação (SECURONIX_TOKEN via env var).",
      "Importar dashboard oficial para 'Securonix' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Securonix'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Securonix (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Securonix' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Securonix' (Test) and tune authentication (SECURONIX_TOKEN via env var).",
      "Import the official dashboard for 'Securonix' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Securonix'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Email",
    "name": "SendGrid",
    "descPt": "Envio transacional de alertas por API.",
    "descEn": "Transactional alert delivery via API.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para SendGrid no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'SendGrid' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'SendGrid' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'SendGrid' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for SendGrid in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'SendGrid' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'SendGrid' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'SendGrid' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para SendGrid (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'SendGrid'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'SendGrid' (Test) e ajustar autenticação (SENDGRID_TOKEN via env var).",
      "Importar dashboard oficial para 'SendGrid' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'SendGrid'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for SendGrid (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'SendGrid' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'SendGrid' (Test) and tune authentication (SENDGRID_TOKEN via env var).",
      "Import the official dashboard for 'SendGrid' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'SendGrid'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Sensu Go",
    "descPt": "Event-driven monitoring.",
    "descEn": "Event-driven monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Sensu Go no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Sensu Go' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Sensu Go' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Sensu Go' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Sensu Go in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Sensu Go' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Sensu Go' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Sensu Go' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Sensu Go (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Sensu Go'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Sensu Go' (Test) e ajustar autenticação (SENSU_GO_TOKEN via env var).",
      "Importar dashboard oficial para 'Sensu Go' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Sensu Go'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Sensu Go (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Sensu Go' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Sensu Go' (Test) and tune authentication (SENSU_GO_TOKEN via env var).",
      "Import the official dashboard for 'Sensu Go' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Sensu Go'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Erros/APM",
    "name": "Sentry",
    "descPt": "Captura de exceções e releases.",
    "descEn": "Exception and release tracking.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Sentry no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Sentry' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Sentry' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Sentry' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Sentry in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Sentry' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Sentry' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Sentry' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Sentry (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Sentry'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Sentry' (Test) e ajustar autenticação (SENTRY_TOKEN via env var).",
      "Importar dashboard oficial para 'Sentry' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Sentry'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Sentry (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Sentry' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Sentry' (Test) and tune authentication (SENTRY_TOKEN via env var).",
      "Import the official dashboard for 'Sentry' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Sentry'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "ServiceNow",
    "descPt": "Gestão de serviços de TI.",
    "descEn": "IT service management.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para ServiceNow no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'ServiceNow' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'ServiceNow' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'ServiceNow' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for ServiceNow in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'ServiceNow' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'ServiceNow' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'ServiceNow' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para ServiceNow (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'ServiceNow'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'ServiceNow' (Test) e ajustar autenticação (SERVICENOW_TOKEN via env var).",
      "Importar dashboard oficial para 'ServiceNow' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'ServiceNow'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for ServiceNow (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'ServiceNow' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'ServiceNow' (Test) and tune authentication (SERVICENOW_TOKEN via env var).",
      "Import the official dashboard for 'ServiceNow' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'ServiceNow'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Signal (CLI/API)",
    "descPt": "Envio de alertas via Signal-CLI.",
    "descEn": "Alerts via Signal-CLI bridge.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Signal (CLI/API) no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Signal (CLI/API)' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Signal (CLI/API)' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Signal (CLI/API)' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Signal (CLI/API) in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Signal (CLI/API)' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Signal (CLI/API)' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Signal (CLI/API)' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Signal (CLI/API) (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Signal (CLI/API)'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Signal (CLI/API)' (Test) e ajustar autenticação (SIGNAL_CLI_API_TOKEN via env var).",
      "Importar dashboard oficial para 'Signal (CLI/API)' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Signal (CLI/API)'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Signal (CLI/API) (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Signal (CLI/API)' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Signal (CLI/API)' (Test) and tune authentication (SIGNAL_CLI_API_TOKEN via env var).",
      "Import the official dashboard for 'Signal (CLI/API)' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Signal (CLI/API)'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Site24x7",
    "descPt": "APM e infra cloud.",
    "descEn": "Cloud APM & infra.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Site24x7 no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Site24x7' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Site24x7' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Site24x7' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Site24x7 in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Site24x7' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Site24x7' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Site24x7' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Site24x7 (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Site24x7'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Site24x7' (Test) e ajustar autenticação (SITE24X7_TOKEN via env var).",
      "Importar dashboard oficial para 'Site24x7' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Site24x7'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Site24x7 (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Site24x7' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Site24x7' (Test) and tune authentication (SITE24X7_TOKEN via env var).",
      "Import the official dashboard for 'Site24x7' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Site24x7'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Slack",
    "descPt": "Alertas em canais.",
    "descEn": "Channel alerts.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Slack no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Slack' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Slack' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Slack' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Slack in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Slack' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Slack' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Slack' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Slack (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Slack'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Slack' (Test) e ajustar autenticação (SLACK_TOKEN via env var).",
      "Importar dashboard oficial para 'Slack' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Slack'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Slack (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Slack' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Slack' (Test) and tune authentication (SLACK_TOKEN via env var).",
      "Import the official dashboard for 'Slack' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Slack'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Inventário",
    "name": "Snipe-IT",
    "descPt": "Inventário de ativos.",
    "descEn": "Asset inventory.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Snipe-IT no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Snipe-IT' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Snipe-IT' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Snipe-IT' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Snipe-IT in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Snipe-IT' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Snipe-IT' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Snipe-IT' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Snipe-IT (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Snipe-IT'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Snipe-IT' (Test) e ajustar autenticação (SNIPE_IT_TOKEN via env var).",
      "Importar dashboard oficial para 'Snipe-IT' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Snipe-IT'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Snipe-IT (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Snipe-IT' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Snipe-IT' (Test) and tune authentication (SNIPE_IT_TOKEN via env var).",
      "Import the official dashboard for 'Snipe-IT' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Snipe-IT'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "SolarWinds NPM",
    "descPt": "Network performance monitor.",
    "descEn": "Network performance monitor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para SolarWinds NPM no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'SolarWinds NPM' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'SolarWinds NPM' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'SolarWinds NPM' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for SolarWinds NPM in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'SolarWinds NPM' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'SolarWinds NPM' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'SolarWinds NPM' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para SolarWinds NPM (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'SolarWinds NPM'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'SolarWinds NPM' (Test) e ajustar autenticação (SOLARWINDS_NPM_TOKEN via env var).",
      "Importar dashboard oficial para 'SolarWinds NPM' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'SolarWinds NPM'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for SolarWinds NPM (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'SolarWinds NPM' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'SolarWinds NPM' (Test) and tune authentication (SOLARWINDS_NPM_TOKEN via env var).",
      "Import the official dashboard for 'SolarWinds NPM' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'SolarWinds NPM'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "SonicWall",
    "descPt": "UTM SonicWall.",
    "descEn": "SonicWall UTM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para SonicWall no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'SonicWall' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'SonicWall' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'SonicWall' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for SonicWall in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'SonicWall' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'SonicWall' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'SonicWall' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para SonicWall (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'SonicWall'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'SonicWall' (Test) e ajustar autenticação (SONICWALL_TOKEN via env var).",
      "Importar dashboard oficial para 'SonicWall' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'SonicWall'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for SonicWall (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'SonicWall' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'SonicWall' (Test) and tune authentication (SONICWALL_TOKEN via env var).",
      "Import the official dashboard for 'SonicWall' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'SonicWall'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "Sophos XG / UTM",
    "descPt": "Telemetria de firewall PME.",
    "descEn": "SMB firewall telemetry.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Sophos XG / UTM no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Sophos XG / UTM' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Sophos XG / UTM' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Sophos XG / UTM' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Sophos XG / UTM in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Sophos XG / UTM' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Sophos XG / UTM' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Sophos XG / UTM' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Sophos XG / UTM (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Sophos XG / UTM'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Sophos XG / UTM' (Test) e ajustar autenticação (SOPHOS_XG_UTM_TOKEN via env var).",
      "Importar dashboard oficial para 'Sophos XG / UTM' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Sophos XG / UTM'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Sophos XG / UTM (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Sophos XG / UTM' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Sophos XG / UTM' (Test) and tune authentication (SOPHOS_XG_UTM_TOKEN via env var).",
      "Import the official dashboard for 'Sophos XG / UTM' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Sophos XG / UTM'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Spiceworks",
    "descPt": "Helpdesk gratuito para PME.",
    "descEn": "Free SMB helpdesk.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Spiceworks no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Spiceworks' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Spiceworks' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Spiceworks' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Spiceworks in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Spiceworks' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Spiceworks' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Spiceworks' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Spiceworks (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Spiceworks'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Spiceworks' (Test) e ajustar autenticação (SPICEWORKS_TOKEN via env var).",
      "Importar dashboard oficial para 'Spiceworks' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Spiceworks'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Spiceworks (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Spiceworks' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Spiceworks' (Test) and tune authentication (SPICEWORKS_TOKEN via env var).",
      "Import the official dashboard for 'Spiceworks' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Spiceworks'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "Spike.sh",
    "descPt": "Alerting on-call multicanal.",
    "descEn": "Multi-channel on-call alerting.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Spike.sh no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Spike.sh' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Spike.sh' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Spike.sh' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Spike.sh in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Spike.sh' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Spike.sh' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Spike.sh' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Spike.sh (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Spike.sh'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Spike.sh' (Test) e ajustar autenticação (SPIKE_SH_TOKEN via env var).",
      "Importar dashboard oficial para 'Spike.sh' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Spike.sh'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Spike.sh (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Spike.sh' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Spike.sh' (Test) and tune authentication (SPIKE_SH_TOKEN via env var).",
      "Import the official dashboard for 'Spike.sh' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Spike.sh'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Splunk Enterprise",
    "descPt": "Indexação de eventos Zabbix em SIEM.",
    "descEn": "Index Zabbix events into SIEM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Splunk Enterprise no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Splunk Enterprise' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Splunk Enterprise' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Splunk Enterprise' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Splunk Enterprise in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Splunk Enterprise' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Splunk Enterprise' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Splunk Enterprise' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Splunk Enterprise (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Splunk Enterprise'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Splunk Enterprise' (Test) e ajustar autenticação (SPLUNK_ENTERPRISE_TOKEN via env var).",
      "Importar dashboard oficial para 'Splunk Enterprise' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Splunk Enterprise'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Splunk Enterprise (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Splunk Enterprise' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Splunk Enterprise' (Test) and tune authentication (SPLUNK_ENTERPRISE_TOKEN via env var).",
      "Import the official dashboard for 'Splunk Enterprise' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Splunk Enterprise'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "Splunk On-Call (VictorOps)",
    "descPt": "Escalonamento e on-call.",
    "descEn": "Escalation and on-call rotations.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Splunk On-Call (VictorOps) no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Splunk On-Call (VictorOps)' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Splunk On-Call (VictorOps)' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Splunk On-Call (VictorOps)' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Splunk On-Call (VictorOps) in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Splunk On-Call (VictorOps)' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Splunk On-Call (VictorOps)' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Splunk On-Call (VictorOps)' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Splunk On-Call (VictorOps) (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Splunk On-Call (VictorOps)'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Splunk On-Call (VictorOps)' (Test) e ajustar autenticação (SPLUNK_ON_CALL_VICTOROPS_TOKEN via env var).",
      "Importar dashboard oficial para 'Splunk On-Call (VictorOps)' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Splunk On-Call (VictorOps)'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Splunk On-Call (VictorOps) (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Splunk On-Call (VictorOps)' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Splunk On-Call (VictorOps)' (Test) and tune authentication (SPLUNK_ON_CALL_VICTOROPS_TOKEN via env var).",
      "Import the official dashboard for 'Splunk On-Call (VictorOps)' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Splunk On-Call (VictorOps)'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "Squadcast",
    "descPt": "Roteamento de incidentes e on-call.",
    "descEn": "Incident routing and on-call.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Squadcast no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Squadcast' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Squadcast' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Squadcast' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Squadcast in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Squadcast' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Squadcast' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Squadcast' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Squadcast (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Squadcast'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Squadcast' (Test) e ajustar autenticação (SQUADCAST_TOKEN via env var).",
      "Importar dashboard oficial para 'Squadcast' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Squadcast'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Squadcast (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Squadcast' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Squadcast' (Test) and tune authentication (SQUADCAST_TOKEN via env var).",
      "Import the official dashboard for 'Squadcast' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Squadcast'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "Squid Proxy",
    "descPt": "Forward/cache proxy.",
    "descEn": "Forward/cache proxy.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Squid Proxy no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Squid Proxy' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Squid Proxy' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Squid Proxy' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Squid Proxy in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Squid Proxy' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Squid Proxy' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Squid Proxy' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Squid Proxy (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Squid Proxy'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Squid Proxy' (Test) e ajustar autenticação (SQUID_PROXY_TOKEN via env var).",
      "Importar dashboard oficial para 'Squid Proxy' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Squid Proxy'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Squid Proxy (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Squid Proxy' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Squid Proxy' (Test) and tune authentication (SQUID_PROXY_TOKEN via env var).",
      "Import the official dashboard for 'Squid Proxy' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Squid Proxy'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Statping-ng",
    "descPt": "Status & uptime monitor.",
    "descEn": "Status & uptime monitor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Statping-ng no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Statping-ng' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Statping-ng' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Statping-ng' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Statping-ng in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Statping-ng' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Statping-ng' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Statping-ng' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Statping-ng (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Statping-ng'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Statping-ng' (Test) e ajustar autenticação (STATPING_NG_TOKEN via env var).",
      "Importar dashboard oficial para 'Statping-ng' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Statping-ng'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Statping-ng (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Statping-ng' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Statping-ng' (Test) and tune authentication (STATPING_NG_TOKEN via env var).",
      "Import the official dashboard for 'Statping-ng' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Statping-ng'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Status page",
    "name": "StatusGator",
    "descPt": "Agregador de status pages.",
    "descEn": "Status page aggregator.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para StatusGator no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'StatusGator' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'StatusGator' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'StatusGator' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for StatusGator in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'StatusGator' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'StatusGator' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'StatusGator' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para StatusGator (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'StatusGator'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'StatusGator' (Test) e ajustar autenticação (STATUSGATOR_TOKEN via env var).",
      "Importar dashboard oficial para 'StatusGator' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'StatusGator'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for StatusGator (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'StatusGator' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'StatusGator' (Test) and tune authentication (STATUSGATOR_TOKEN via env var).",
      "Import the official dashboard for 'StatusGator' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'StatusGator'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Sumo Logic",
    "descPt": "Cloud SIEM e logs.",
    "descEn": "Cloud SIEM & logs.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Sumo Logic no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Sumo Logic' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Sumo Logic' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Sumo Logic' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Sumo Logic in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Sumo Logic' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Sumo Logic' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Sumo Logic' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Sumo Logic (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Sumo Logic'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Sumo Logic' (Test) e ajustar autenticação (SUMO_LOGIC_TOKEN via env var).",
      "Importar dashboard oficial para 'Sumo Logic' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Sumo Logic'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Sumo Logic (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Sumo Logic' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Sumo Logic' (Test) and tune authentication (SUMO_LOGIC_TOKEN via env var).",
      "Import the official dashboard for 'Sumo Logic' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Sumo Logic'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "DevOps/SCM",
    "name": "TeamCity",
    "descPt": "CI/CD JetBrains.",
    "descEn": "JetBrains CI/CD.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para TeamCity no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'TeamCity' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'TeamCity' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'TeamCity' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for TeamCity in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'TeamCity' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'TeamCity' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'TeamCity' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para TeamCity (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'TeamCity'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'TeamCity' (Test) e ajustar autenticação (TEAMCITY_TOKEN via env var).",
      "Importar dashboard oficial para 'TeamCity' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'TeamCity'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for TeamCity (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'TeamCity' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'TeamCity' (Test) and tune authentication (TEAMCITY_TOKEN via env var).",
      "Import the official dashboard for 'TeamCity' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'TeamCity'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Telegram",
    "descPt": "Envio de alertas em tempo real.",
    "descEn": "Real-time alerts.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Telegram no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Telegram' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Telegram' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Telegram' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Telegram in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Telegram' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Telegram' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Telegram' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Telegram (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Telegram'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Telegram' (Test) e ajustar autenticação (TELEGRAM_TOKEN via env var).",
      "Importar dashboard oficial para 'Telegram' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Telegram'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Telegram (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Telegram' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Telegram' (Test) and tune authentication (TELEGRAM_TOKEN via env var).",
      "Import the official dashboard for 'Telegram' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Telegram'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Threema Broadcast",
    "descPt": "Mensagens via API Threema.",
    "descEn": "Threema API messages.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Threema Broadcast no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Threema Broadcast' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Threema Broadcast' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Threema Broadcast' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Threema Broadcast in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Threema Broadcast' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Threema Broadcast' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Threema Broadcast' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Threema Broadcast (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Threema Broadcast'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Threema Broadcast' (Test) e ajustar autenticação (THREEMA_BROADCAST_TOKEN via env var).",
      "Importar dashboard oficial para 'Threema Broadcast' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Threema Broadcast'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Threema Broadcast (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Threema Broadcast' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Threema Broadcast' (Test) and tune authentication (THREEMA_BROADCAST_TOKEN via env var).",
      "Import the official dashboard for 'Threema Broadcast' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Threema Broadcast'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "TimescaleDB",
    "descPt": "Armazenamento histórico de séries temporais.",
    "descEn": "Time-series long-term storage.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para TimescaleDB no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'TimescaleDB' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'TimescaleDB' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'TimescaleDB' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for TimescaleDB in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'TimescaleDB' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'TimescaleDB' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'TimescaleDB' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para TimescaleDB (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'TimescaleDB'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'TimescaleDB' (Test) e ajustar autenticação (TIMESCALEDB_TOKEN via env var).",
      "Importar dashboard oficial para 'TimescaleDB' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'TimescaleDB'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for TimescaleDB (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'TimescaleDB' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'TimescaleDB' (Test) and tune authentication (TIMESCALEDB_TOKEN via env var).",
      "Import the official dashboard for 'TimescaleDB' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'TimescaleDB'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "TOPdesk",
    "descPt": "ITSM/ESM com CMDB.",
    "descEn": "ITSM/ESM with CMDB.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para TOPdesk no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'TOPdesk' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'TOPdesk' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'TOPdesk' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for TOPdesk in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'TOPdesk' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'TOPdesk' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'TOPdesk' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para TOPdesk (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'TOPdesk'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'TOPdesk' (Test) e ajustar autenticação (TOPDESK_TOKEN via env var).",
      "Importar dashboard oficial para 'TOPdesk' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'TOPdesk'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for TOPdesk (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'TOPdesk' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'TOPdesk' (Test) and tune authentication (TOPDESK_TOKEN via env var).",
      "Import the official dashboard for 'TOPdesk' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'TOPdesk'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "Traefik",
    "descPt": "Reverse-proxy moderno.",
    "descEn": "Modern reverse-proxy.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Traefik no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Traefik' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Traefik' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Traefik' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Traefik in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Traefik' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Traefik' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Traefik' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Traefik (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Traefik'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Traefik' (Test) e ajustar autenticação (TRAEFIK_TOKEN via env var).",
      "Importar dashboard oficial para 'Traefik' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Traefik'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Traefik (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Traefik' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Traefik' (Test) and tune authentication (TRAEFIK_TOKEN via env var).",
      "Import the official dashboard for 'Traefik' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Traefik'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SMS/Voz",
    "name": "Twilio",
    "descPt": "Envio de SMS/voz para on-call.",
    "descEn": "SMS/voice for on-call alerting.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Twilio no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Twilio' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Twilio' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Twilio' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Twilio in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Twilio' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Twilio' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Twilio' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Twilio (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Twilio'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Twilio' (Test) e ajustar autenticação (TWILIO_TOKEN via env var).",
      "Importar dashboard oficial para 'Twilio' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Twilio'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Twilio (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Twilio' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Twilio' (Test) and tune authentication (TWILIO_TOKEN via env var).",
      "Import the official dashboard for 'Twilio' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Twilio'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Unimus",
    "descPt": "Automação de rede.",
    "descEn": "Network automation.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Unimus no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Unimus' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Unimus' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Unimus' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Unimus in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Unimus' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Unimus' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Unimus' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Unimus (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Unimus'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Unimus' (Test) e ajustar autenticação (UNIMUS_TOKEN via env var).",
      "Importar dashboard oficial para 'Unimus' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Unimus'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Unimus (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Unimus' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Unimus' (Test) and tune authentication (UNIMUS_TOKEN via env var).",
      "Import the official dashboard for 'Unimus' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Unimus'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Uptime Kuma",
    "descPt": "Self-hosted uptime monitor.",
    "descEn": "Self-hosted uptime monitor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Uptime Kuma no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Uptime Kuma' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Uptime Kuma' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Uptime Kuma' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Uptime Kuma in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Uptime Kuma' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Uptime Kuma' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Uptime Kuma' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Uptime Kuma (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Uptime Kuma'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Uptime Kuma' (Test) e ajustar autenticação (UPTIME_KUMA_TOKEN via env var).",
      "Importar dashboard oficial para 'Uptime Kuma' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Uptime Kuma'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Uptime Kuma (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Uptime Kuma' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Uptime Kuma' (Test) and tune authentication (UPTIME_KUMA_TOKEN via env var).",
      "Import the official dashboard for 'Uptime Kuma' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Uptime Kuma'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Vector.dev",
    "descPt": "Pipeline de logs/metrics.",
    "descEn": "Logs/metrics pipeline.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Vector.dev no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Vector.dev' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Vector.dev' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Vector.dev' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Vector.dev in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Vector.dev' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Vector.dev' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Vector.dev' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Vector.dev (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Vector.dev'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Vector.dev' (Test) e ajustar autenticação (VECTOR_DEV_TOKEN via env var).",
      "Importar dashboard oficial para 'Vector.dev' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Vector.dev'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Vector.dev (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Vector.dev' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Vector.dev' (Test) and tune authentication (VECTOR_DEV_TOKEN via env var).",
      "Import the official dashboard for 'Vector.dev' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Vector.dev'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Vivantio",
    "descPt": "ITSM para PME e empresas.",
    "descEn": "SMB/Enterprise ITSM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Vivantio no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Vivantio' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Vivantio' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Vivantio' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Vivantio in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Vivantio' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Vivantio' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Vivantio' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Vivantio (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Vivantio'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Vivantio' (Test) e ajustar autenticação (VIVANTIO_TOKEN via env var).",
      "Importar dashboard oficial para 'Vivantio' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Vivantio'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Vivantio (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Vivantio' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Vivantio' (Test) and tune authentication (VIVANTIO_TOKEN via env var).",
      "Import the official dashboard for 'Vivantio' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Vivantio'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "VMware vCenter",
    "descPt": "Monitoramento virtual.",
    "descEn": "Virtual monitoring.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para VMware vCenter no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'VMware vCenter' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'VMware vCenter' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'VMware vCenter' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for VMware vCenter in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'VMware vCenter' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'VMware vCenter' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'VMware vCenter' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para VMware vCenter (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'VMware vCenter'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'VMware vCenter' (Test) e ajustar autenticação (VMWARE_VCENTER_TOKEN via env var).",
      "Importar dashboard oficial para 'VMware vCenter' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'VMware vCenter'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for VMware vCenter (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'VMware vCenter' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'VMware vCenter' (Test) and tune authentication (VMWARE_VCENTER_TOKEN via env var).",
      "Import the official dashboard for 'VMware vCenter' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'VMware vCenter'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SMS/Voz",
    "name": "Vonage (Nexmo)",
    "descPt": "SMS internacional para alertas.",
    "descEn": "Global SMS for alerts.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Vonage (Nexmo) no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Vonage (Nexmo)' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Vonage (Nexmo)' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Vonage (Nexmo)' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Vonage (Nexmo) in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Vonage (Nexmo)' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Vonage (Nexmo)' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Vonage (Nexmo)' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Vonage (Nexmo) (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Vonage (Nexmo)'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Vonage (Nexmo)' (Test) e ajustar autenticação (VONAGE_NEXMO_TOKEN via env var).",
      "Importar dashboard oficial para 'Vonage (Nexmo)' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Vonage (Nexmo)'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Vonage (Nexmo) (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Vonage (Nexmo)' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Vonage (Nexmo)' (Test) and tune authentication (VONAGE_NEXMO_TOKEN via env var).",
      "Import the official dashboard for 'Vonage (Nexmo)' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Vonage (Nexmo)'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Cloud",
    "name": "Vultr",
    "descPt": "Cloud Vultr.",
    "descEn": "Vultr cloud.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Vultr no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Vultr' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Vultr' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Vultr' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Vultr in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Vultr' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Vultr' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Vultr' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Vultr (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Vultr'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Vultr' (Test) e ajustar autenticação (VULTR_TOKEN via env var).",
      "Importar dashboard oficial para 'Vultr' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Vultr'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Vultr (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Vultr' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Vultr' (Test) and tune authentication (VULTR_TOKEN via env var).",
      "Import the official dashboard for 'Vultr' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Vultr'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "WatchGuard Firebox",
    "descPt": "UTM WatchGuard.",
    "descEn": "WatchGuard UTM.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para WatchGuard Firebox no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'WatchGuard Firebox' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'WatchGuard Firebox' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'WatchGuard Firebox' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for WatchGuard Firebox in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'WatchGuard Firebox' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'WatchGuard Firebox' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'WatchGuard Firebox' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para WatchGuard Firebox (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'WatchGuard Firebox'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'WatchGuard Firebox' (Test) e ajustar autenticação (WATCHGUARD_FIREBOX_TOKEN via env var).",
      "Importar dashboard oficial para 'WatchGuard Firebox' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'WatchGuard Firebox'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for WatchGuard Firebox (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'WatchGuard Firebox' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'WatchGuard Firebox' (Test) and tune authentication (WATCHGUARD_FIREBOX_TOKEN via env var).",
      "Import the official dashboard for 'WatchGuard Firebox' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'WatchGuard Firebox'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Wazuh",
    "descPt": "Correlação de incidentes de segurança.",
    "descEn": "Security incident correlation.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Wazuh no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Wazuh' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Wazuh' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Wazuh' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Wazuh in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Wazuh' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Wazuh' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Wazuh' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Wazuh (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Wazuh'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Wazuh' (Test) e ajustar autenticação (WAZUH_TOKEN via env var).",
      "Importar dashboard oficial para 'Wazuh' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Wazuh'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Wazuh (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Wazuh' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Wazuh' (Test) and tune authentication (WAZUH_TOKEN via env var).",
      "Import the official dashboard for 'Wazuh' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Wazuh'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "WhatsApp (via API)",
    "descPt": "Integração com APIs externas.",
    "descEn": "Third-party API integration.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para WhatsApp (via API) no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'WhatsApp (via API)' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'WhatsApp (via API)' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'WhatsApp (via API)' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for WhatsApp (via API) in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'WhatsApp (via API)' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'WhatsApp (via API)' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'WhatsApp (via API)' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para WhatsApp (via API) (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'WhatsApp (via API)'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'WhatsApp (via API)' (Test) e ajustar autenticação (WHATSAPP_VIA_API_TOKEN via env var).",
      "Importar dashboard oficial para 'WhatsApp (via API)' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'WhatsApp (via API)'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for WhatsApp (via API) (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'WhatsApp (via API)' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'WhatsApp (via API)' (Test) and tune authentication (WHATSAPP_VIA_API_TOKEN via env var).",
      "Import the official dashboard for 'WhatsApp (via API)' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'WhatsApp (via API)'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Wire",
    "descPt": "Mensagens encriptadas E2E.",
    "descEn": "End-to-end encrypted messages.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Wire no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Wire' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Wire' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Wire' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Wire in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Wire' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Wire' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Wire' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Wire (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Wire'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Wire' (Test) e ajustar autenticação (WIRE_TOKEN via env var).",
      "Importar dashboard oficial para 'Wire' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Wire'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Wire (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Wire' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Wire' (Test) and tune authentication (WIRE_TOKEN via env var).",
      "Import the official dashboard for 'Wire' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Wire'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Workplace by Meta",
    "descPt": "Notificações em grupos Workplace.",
    "descEn": "Workplace group notifications.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Workplace by Meta no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Workplace by Meta' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Workplace by Meta' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Workplace by Meta' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Workplace by Meta in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Workplace by Meta' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Workplace by Meta' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Workplace by Meta' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Workplace by Meta (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Workplace by Meta'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Workplace by Meta' (Test) e ajustar autenticação (WORKPLACE_BY_META_TOKEN via env var).",
      "Importar dashboard oficial para 'Workplace by Meta' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Workplace by Meta'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Workplace by Meta (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Workplace by Meta' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Workplace by Meta' (Test) and tune authentication (WORKPLACE_BY_META_TOKEN via env var).",
      "Import the official dashboard for 'Workplace by Meta' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Workplace by Meta'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Virtualização",
    "name": "XCP-ng",
    "descPt": "Hypervisor open-source XAPI.",
    "descEn": "Open-source XAPI hypervisor.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para XCP-ng no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'XCP-ng' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'XCP-ng' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'XCP-ng' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for XCP-ng in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'XCP-ng' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'XCP-ng' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'XCP-ng' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para XCP-ng (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'XCP-ng'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'XCP-ng' (Test) e ajustar autenticação (XCP_NG_TOKEN via env var).",
      "Importar dashboard oficial para 'XCP-ng' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'XCP-ng'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for XCP-ng (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'XCP-ng' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'XCP-ng' (Test) and tune authentication (XCP_NG_TOKEN via env var).",
      "Import the official dashboard for 'XCP-ng' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'XCP-ng'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "xMatters",
    "descPt": "Workflow de alerta e escalonamento.",
    "descEn": "Alert workflow and escalation.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para xMatters no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'xMatters' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'xMatters' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'xMatters' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for xMatters in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'xMatters' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'xMatters' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'xMatters' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para xMatters (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'xMatters'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'xMatters' (Test) e ajustar autenticação (XMATTERS_TOKEN via env var).",
      "Importar dashboard oficial para 'xMatters' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'xMatters'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for xMatters (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'xMatters' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'xMatters' (Test) and tune authentication (XMATTERS_TOKEN via env var).",
      "Import the official dashboard for 'xMatters' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'xMatters'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "Zendesk",
    "descPt": "Suporte ao cliente.",
    "descEn": "Customer support.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Zendesk no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Zendesk' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Zendesk' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Zendesk' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Zendesk in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Zendesk' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Zendesk' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Zendesk' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Zendesk (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Zendesk'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Zendesk' (Test) e ajustar autenticação (ZENDESK_TOKEN via env var).",
      "Importar dashboard oficial para 'Zendesk' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Zendesk'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Zendesk (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Zendesk' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Zendesk' (Test) and tune authentication (ZENDESK_TOKEN via env var).",
      "Import the official dashboard for 'Zendesk' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Zendesk'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "On-call",
    "name": "Zenduty",
    "descPt": "Plataforma SRE de incidentes.",
    "descEn": "SRE incident platform.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Zenduty no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Zenduty' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Zenduty' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Zenduty' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Zenduty in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Zenduty' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Zenduty' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Zenduty' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Zenduty (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Zenduty'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Zenduty' (Test) e ajustar autenticação (ZENDUTY_TOKEN via env var).",
      "Importar dashboard oficial para 'Zenduty' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Zenduty'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Zenduty (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Zenduty' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Zenduty' (Test) and tune authentication (ZENDUTY_TOKEN via env var).",
      "Import the official dashboard for 'Zenduty' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Zenduty'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Zoho Desk",
    "descPt": "ITSM em SaaS para PME.",
    "descEn": "SaaS ITSM for SMB.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Zoho Desk no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Zoho Desk' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Zoho Desk' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Zoho Desk' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Zoho Desk in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Zoho Desk' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Zoho Desk' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Zoho Desk' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Zoho Desk (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Zoho Desk'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Zoho Desk' (Test) e ajustar autenticação (ZOHO_DESK_TOKEN via env var).",
      "Importar dashboard oficial para 'Zoho Desk' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Zoho Desk'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Zoho Desk (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Zoho Desk' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Zoho Desk' (Test) and tune authentication (ZOHO_DESK_TOKEN via env var).",
      "Import the official dashboard for 'Zoho Desk' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Zoho Desk'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Zoom Chat",
    "descPt": "Notificações em canais Zoom.",
    "descEn": "Notifications to Zoom channels.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Zoom Chat no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Zoom Chat' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Zoom Chat' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Zoom Chat' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Zoom Chat in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Zoom Chat' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Zoom Chat' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Zoom Chat' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Zoom Chat (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Zoom Chat'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Zoom Chat' (Test) e ajustar autenticação (ZOOM_CHAT_TOKEN via env var).",
      "Importar dashboard oficial para 'Zoom Chat' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Zoom Chat'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Zoom Chat (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Zoom Chat' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Zoom Chat' (Test) and tune authentication (ZOOM_CHAT_TOKEN via env var).",
      "Import the official dashboard for 'Zoom Chat' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Zoom Chat'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Zulip",
    "descPt": "Mensagens em streams/topics.",
    "descEn": "Streams/topics messaging.",
    "linuxPt": [
      "Instalar plugin/SDK ou data source necessário para Zulip no Grafana (grafana-cli plugins install <plugin> ou Connections → Add new connection).",
      "Em Connections → Data sources, adicionar 'Zulip' configurando URL, autenticação (Basic/Bearer/OAuth) e TLS verify on.",
      "Guardar credenciais em variáveis de ambiente (GF_INSTALL_PLUGINS / file_provider) ou em Vault em vez de hardcode no provisioning YAML.",
      "Criar dashboard ou importar da loja oficial (grafana.com/grafana/dashboards) para 'Zulip' e ajustar variáveis de template.",
      "Definir Alert rule em Alerting → Alert rules ligada à query do data source 'Zulip' e contact point apropriado.",
      "Validar com Explore: executar query de teste, verificar latência e confirmar permissões RBAC por Folder."
    ],
    "linuxEn": [
      "Install the required plugin/SDK or data source for Zulip in Grafana (grafana-cli plugins install <plugin> or Connections → Add new connection).",
      "Under Connections → Data sources, add 'Zulip' configuring URL, authentication (Basic/Bearer/OAuth) and TLS verify on.",
      "Store credentials in environment variables (GF_INSTALL_PLUGINS / file_provider) or in Vault instead of hardcoding in the provisioning YAML.",
      "Create a dashboard or import from the official store (grafana.com/grafana/dashboards) for 'Zulip' and tune template variables.",
      "Define an Alert rule under Alerting → Alert rules tied to the 'Zulip' data source query and the appropriate contact point.",
      "Validate with Explore: run a test query, check latency and confirm RBAC permissions per Folder."
    ],
    "windowsPt": [
      "No Windows Server com Grafana, instalar o plugin/SDK necessário para Zulip (grafana-cli.exe plugins install <plugin>) e reiniciar o serviço Grafana.",
      "Copiar provisioning YAML para C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ com a configuração de 'Zulip'.",
      "No Frontend Grafana, em Connections → Data sources, validar 'Zulip' (Test) e ajustar autenticação (ZULIP_TOKEN via env var).",
      "Importar dashboard oficial para 'Zulip' e ajustar variáveis ($DC, $env, $instance) à realidade do ambiente.",
      "Criar Contact point + Alert rule em Alerting; usar Notification policy com matchers por equipa para 'Zulip'.",
      "Verificar logs em C:\\ProgramData\\Grafana\\grafana.log e métricas em /metrics para confirmar funcionamento."
    ],
    "windowsEn": [
      "On the Windows Server hosting Grafana, install the required plugin/SDK for Zulip (grafana-cli.exe plugins install <plugin>) and restart the Grafana service.",
      "Copy the provisioning YAML to C:\\Program Files\\GrafanaLabs\\grafana\\conf\\provisioning\\datasources\\ with the 'Zulip' configuration.",
      "In the Grafana Frontend, under Connections → Data sources, validate 'Zulip' (Test) and tune authentication (ZULIP_TOKEN via env var).",
      "Import the official dashboard for 'Zulip' and tune template variables ($DC, $env, $instance) to the environment.",
      "Create a Contact point + Alert rule under Alerting; use a Notification policy with team matchers for 'Zulip'.",
      "Check logs at C:\\ProgramData\\Grafana\\grafana.log and metrics at /metrics to confirm operation."
    ]
  }
] as const;

export const GRAFANA_SWITCHES = [
  {
    "model": "Cisco Catalyst 9300",
    "stepsPt": [
      "Confirmar que o Cisco Catalyst 9300 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Catalyst 9300.",
      "Importar dashboard oficial para o vendor do Cisco Catalyst 9300 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Catalyst 9300.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Catalyst 9300 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Catalyst 9300 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Catalyst 9300.",
      "Import the official dashboard for the Cisco Catalyst 9300 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Catalyst 9300.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Catalyst 9300 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Catalyst 9200",
    "stepsPt": [
      "Confirmar que o Cisco Catalyst 9200 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Catalyst 9200.",
      "Importar dashboard oficial para o vendor do Cisco Catalyst 9200 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Catalyst 9200.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Catalyst 9200 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Catalyst 9200 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Catalyst 9200.",
      "Import the official dashboard for the Cisco Catalyst 9200 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Catalyst 9200.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Catalyst 9200 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Catalyst 3850",
    "stepsPt": [
      "Confirmar que o Cisco Catalyst 3850 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Catalyst 3850.",
      "Importar dashboard oficial para o vendor do Cisco Catalyst 3850 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Catalyst 3850.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Catalyst 3850 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Catalyst 3850 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Catalyst 3850.",
      "Import the official dashboard for the Cisco Catalyst 3850 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Catalyst 3850.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Catalyst 3850 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Catalyst 3750",
    "stepsPt": [
      "Confirmar que o Cisco Catalyst 3750 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Catalyst 3750.",
      "Importar dashboard oficial para o vendor do Cisco Catalyst 3750 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Catalyst 3750.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Catalyst 3750 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Catalyst 3750 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Catalyst 3750.",
      "Import the official dashboard for the Cisco Catalyst 3750 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Catalyst 3750.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Catalyst 3750 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Catalyst 2960",
    "stepsPt": [
      "Confirmar que o Cisco Catalyst 2960 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Catalyst 2960.",
      "Importar dashboard oficial para o vendor do Cisco Catalyst 2960 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Catalyst 2960.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Catalyst 2960 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Catalyst 2960 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Catalyst 2960.",
      "Import the official dashboard for the Cisco Catalyst 2960 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Catalyst 2960.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Catalyst 2960 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Nexus 9000",
    "stepsPt": [
      "Confirmar que o Cisco Nexus 9000 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Nexus 9000.",
      "Importar dashboard oficial para o vendor do Cisco Nexus 9000 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Nexus 9000.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Nexus 9000 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Nexus 9000 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Nexus 9000.",
      "Import the official dashboard for the Cisco Nexus 9000 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Nexus 9000.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Nexus 9000 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Nexus 7000",
    "stepsPt": [
      "Confirmar que o Cisco Nexus 7000 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Nexus 7000.",
      "Importar dashboard oficial para o vendor do Cisco Nexus 7000 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Nexus 7000.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Nexus 7000 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Nexus 7000 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Nexus 7000.",
      "Import the official dashboard for the Cisco Nexus 7000 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Nexus 7000.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Nexus 7000 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Nexus 5000",
    "stepsPt": [
      "Confirmar que o Cisco Nexus 5000 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Nexus 5000.",
      "Importar dashboard oficial para o vendor do Cisco Nexus 5000 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Nexus 5000.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Nexus 5000 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Nexus 5000 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Nexus 5000.",
      "Import the official dashboard for the Cisco Nexus 5000 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Nexus 5000.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Nexus 5000 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Nexus 3000",
    "stepsPt": [
      "Confirmar que o Cisco Nexus 3000 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Nexus 3000.",
      "Importar dashboard oficial para o vendor do Cisco Nexus 3000 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Nexus 3000.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Nexus 3000 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Nexus 3000 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Nexus 3000.",
      "Import the official dashboard for the Cisco Nexus 3000 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Nexus 3000.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Nexus 3000 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Meraki MS120",
    "stepsPt": [
      "Confirmar que o Cisco Meraki MS120 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Meraki MS120.",
      "Importar dashboard oficial para o vendor do Cisco Meraki MS120 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Meraki MS120.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Meraki MS120 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Meraki MS120 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Meraki MS120.",
      "Import the official dashboard for the Cisco Meraki MS120 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Meraki MS120.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Meraki MS120 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Meraki MS210",
    "stepsPt": [
      "Confirmar que o Cisco Meraki MS210 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Meraki MS210.",
      "Importar dashboard oficial para o vendor do Cisco Meraki MS210 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Meraki MS210.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Meraki MS210 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Meraki MS210 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Meraki MS210.",
      "Import the official dashboard for the Cisco Meraki MS210 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Meraki MS210.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Meraki MS210 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Meraki MS250",
    "stepsPt": [
      "Confirmar que o Cisco Meraki MS250 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Meraki MS250.",
      "Importar dashboard oficial para o vendor do Cisco Meraki MS250 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Meraki MS250.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Meraki MS250 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Meraki MS250 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Meraki MS250.",
      "Import the official dashboard for the Cisco Meraki MS250 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Meraki MS250.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Meraki MS250 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco Meraki MS350",
    "stepsPt": [
      "Confirmar que o Cisco Meraki MS350 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco Meraki MS350.",
      "Importar dashboard oficial para o vendor do Cisco Meraki MS350 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco Meraki MS350.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco Meraki MS350 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco Meraki MS350 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco Meraki MS350.",
      "Import the official dashboard for the Cisco Meraki MS350 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco Meraki MS350.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco Meraki MS350 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco SG350",
    "stepsPt": [
      "Confirmar que o Cisco SG350 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco SG350.",
      "Importar dashboard oficial para o vendor do Cisco SG350 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco SG350.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco SG350 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco SG350 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco SG350.",
      "Import the official dashboard for the Cisco SG350 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco SG350.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco SG350 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Cisco SG250",
    "stepsPt": [
      "Confirmar que o Cisco SG250 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Cisco SG250.",
      "Importar dashboard oficial para o vendor do Cisco SG250 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Cisco SG250.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Cisco SG250 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Cisco SG250 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Cisco SG250.",
      "Import the official dashboard for the Cisco SG250 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Cisco SG250.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Cisco SG250 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "HP Aruba 2530",
    "stepsPt": [
      "Confirmar que o HP Aruba 2530 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do HP Aruba 2530.",
      "Importar dashboard oficial para o vendor do HP Aruba 2530 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o HP Aruba 2530.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o HP Aruba 2530 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the HP Aruba 2530 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the HP Aruba 2530.",
      "Import the official dashboard for the HP Aruba 2530 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the HP Aruba 2530.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the HP Aruba 2530 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "HP Aruba 2540",
    "stepsPt": [
      "Confirmar que o HP Aruba 2540 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do HP Aruba 2540.",
      "Importar dashboard oficial para o vendor do HP Aruba 2540 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o HP Aruba 2540.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o HP Aruba 2540 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the HP Aruba 2540 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the HP Aruba 2540.",
      "Import the official dashboard for the HP Aruba 2540 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the HP Aruba 2540.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the HP Aruba 2540 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "HP Aruba 2930F",
    "stepsPt": [
      "Confirmar que o HP Aruba 2930F já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do HP Aruba 2930F.",
      "Importar dashboard oficial para o vendor do HP Aruba 2930F (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o HP Aruba 2930F.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o HP Aruba 2930F e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the HP Aruba 2930F is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the HP Aruba 2930F.",
      "Import the official dashboard for the HP Aruba 2930F vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the HP Aruba 2930F.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the HP Aruba 2930F and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "HP Aruba 2930M",
    "stepsPt": [
      "Confirmar que o HP Aruba 2930M já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do HP Aruba 2930M.",
      "Importar dashboard oficial para o vendor do HP Aruba 2930M (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o HP Aruba 2930M.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o HP Aruba 2930M e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the HP Aruba 2930M is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the HP Aruba 2930M.",
      "Import the official dashboard for the HP Aruba 2930M vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the HP Aruba 2930M.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the HP Aruba 2930M and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "HP Aruba 5400R",
    "stepsPt": [
      "Confirmar que o HP Aruba 5400R já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do HP Aruba 5400R.",
      "Importar dashboard oficial para o vendor do HP Aruba 5400R (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o HP Aruba 5400R.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o HP Aruba 5400R e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the HP Aruba 5400R is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the HP Aruba 5400R.",
      "Import the official dashboard for the HP Aruba 5400R vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the HP Aruba 5400R.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the HP Aruba 5400R and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "HP Aruba CX 6100",
    "stepsPt": [
      "Confirmar que o HP Aruba CX 6100 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do HP Aruba CX 6100.",
      "Importar dashboard oficial para o vendor do HP Aruba CX 6100 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o HP Aruba CX 6100.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o HP Aruba CX 6100 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the HP Aruba CX 6100 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the HP Aruba CX 6100.",
      "Import the official dashboard for the HP Aruba CX 6100 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the HP Aruba CX 6100.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the HP Aruba CX 6100 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "HP Aruba CX 6300",
    "stepsPt": [
      "Confirmar que o HP Aruba CX 6300 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do HP Aruba CX 6300.",
      "Importar dashboard oficial para o vendor do HP Aruba CX 6300 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o HP Aruba CX 6300.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o HP Aruba CX 6300 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the HP Aruba CX 6300 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the HP Aruba CX 6300.",
      "Import the official dashboard for the HP Aruba CX 6300 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the HP Aruba CX 6300.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the HP Aruba CX 6300 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "HP Aruba CX 8320",
    "stepsPt": [
      "Confirmar que o HP Aruba CX 8320 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do HP Aruba CX 8320.",
      "Importar dashboard oficial para o vendor do HP Aruba CX 8320 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o HP Aruba CX 8320.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o HP Aruba CX 8320 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the HP Aruba CX 8320 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the HP Aruba CX 8320.",
      "Import the official dashboard for the HP Aruba CX 8320 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the HP Aruba CX 8320.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the HP Aruba CX 8320 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "HP ProCurve 1810",
    "stepsPt": [
      "Confirmar que o HP ProCurve 1810 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do HP ProCurve 1810.",
      "Importar dashboard oficial para o vendor do HP ProCurve 1810 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o HP ProCurve 1810.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o HP ProCurve 1810 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the HP ProCurve 1810 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the HP ProCurve 1810.",
      "Import the official dashboard for the HP ProCurve 1810 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the HP ProCurve 1810.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the HP ProCurve 1810 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "HP ProCurve 2510",
    "stepsPt": [
      "Confirmar que o HP ProCurve 2510 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do HP ProCurve 2510.",
      "Importar dashboard oficial para o vendor do HP ProCurve 2510 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o HP ProCurve 2510.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o HP ProCurve 2510 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the HP ProCurve 2510 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the HP ProCurve 2510.",
      "Import the official dashboard for the HP ProCurve 2510 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the HP ProCurve 2510.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the HP ProCurve 2510 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Juniper EX2300",
    "stepsPt": [
      "Confirmar que o Juniper EX2300 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Juniper EX2300.",
      "Importar dashboard oficial para o vendor do Juniper EX2300 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Juniper EX2300.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Juniper EX2300 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Juniper EX2300 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Juniper EX2300.",
      "Import the official dashboard for the Juniper EX2300 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Juniper EX2300.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Juniper EX2300 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Juniper EX3400",
    "stepsPt": [
      "Confirmar que o Juniper EX3400 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Juniper EX3400.",
      "Importar dashboard oficial para o vendor do Juniper EX3400 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Juniper EX3400.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Juniper EX3400 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Juniper EX3400 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Juniper EX3400.",
      "Import the official dashboard for the Juniper EX3400 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Juniper EX3400.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Juniper EX3400 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Juniper EX4300",
    "stepsPt": [
      "Confirmar que o Juniper EX4300 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Juniper EX4300.",
      "Importar dashboard oficial para o vendor do Juniper EX4300 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Juniper EX4300.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Juniper EX4300 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Juniper EX4300 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Juniper EX4300.",
      "Import the official dashboard for the Juniper EX4300 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Juniper EX4300.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Juniper EX4300 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Juniper EX4600",
    "stepsPt": [
      "Confirmar que o Juniper EX4600 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Juniper EX4600.",
      "Importar dashboard oficial para o vendor do Juniper EX4600 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Juniper EX4600.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Juniper EX4600 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Juniper EX4600 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Juniper EX4600.",
      "Import the official dashboard for the Juniper EX4600 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Juniper EX4600.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Juniper EX4600 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Juniper QFX5100",
    "stepsPt": [
      "Confirmar que o Juniper QFX5100 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Juniper QFX5100.",
      "Importar dashboard oficial para o vendor do Juniper QFX5100 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Juniper QFX5100.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Juniper QFX5100 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Juniper QFX5100 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Juniper QFX5100.",
      "Import the official dashboard for the Juniper QFX5100 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Juniper QFX5100.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Juniper QFX5100 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Dell PowerSwitch N1500",
    "stepsPt": [
      "Confirmar que o Dell PowerSwitch N1500 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Dell PowerSwitch N1500.",
      "Importar dashboard oficial para o vendor do Dell PowerSwitch N1500 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Dell PowerSwitch N1500.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Dell PowerSwitch N1500 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Dell PowerSwitch N1500 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Dell PowerSwitch N1500.",
      "Import the official dashboard for the Dell PowerSwitch N1500 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Dell PowerSwitch N1500.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Dell PowerSwitch N1500 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Dell PowerSwitch N2200",
    "stepsPt": [
      "Confirmar que o Dell PowerSwitch N2200 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Dell PowerSwitch N2200.",
      "Importar dashboard oficial para o vendor do Dell PowerSwitch N2200 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Dell PowerSwitch N2200.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Dell PowerSwitch N2200 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Dell PowerSwitch N2200 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Dell PowerSwitch N2200.",
      "Import the official dashboard for the Dell PowerSwitch N2200 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Dell PowerSwitch N2200.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Dell PowerSwitch N2200 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Dell PowerSwitch N3200",
    "stepsPt": [
      "Confirmar que o Dell PowerSwitch N3200 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Dell PowerSwitch N3200.",
      "Importar dashboard oficial para o vendor do Dell PowerSwitch N3200 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Dell PowerSwitch N3200.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Dell PowerSwitch N3200 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Dell PowerSwitch N3200 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Dell PowerSwitch N3200.",
      "Import the official dashboard for the Dell PowerSwitch N3200 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Dell PowerSwitch N3200.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Dell PowerSwitch N3200 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Dell PowerSwitch S4148",
    "stepsPt": [
      "Confirmar que o Dell PowerSwitch S4148 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Dell PowerSwitch S4148.",
      "Importar dashboard oficial para o vendor do Dell PowerSwitch S4148 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Dell PowerSwitch S4148.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Dell PowerSwitch S4148 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Dell PowerSwitch S4148 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Dell PowerSwitch S4148.",
      "Import the official dashboard for the Dell PowerSwitch S4148 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Dell PowerSwitch S4148.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Dell PowerSwitch S4148 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Dell PowerSwitch Z9100",
    "stepsPt": [
      "Confirmar que o Dell PowerSwitch Z9100 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Dell PowerSwitch Z9100.",
      "Importar dashboard oficial para o vendor do Dell PowerSwitch Z9100 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Dell PowerSwitch Z9100.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Dell PowerSwitch Z9100 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Dell PowerSwitch Z9100 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Dell PowerSwitch Z9100.",
      "Import the official dashboard for the Dell PowerSwitch Z9100 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Dell PowerSwitch Z9100.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Dell PowerSwitch Z9100 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "MikroTik CRS328",
    "stepsPt": [
      "Confirmar que o MikroTik CRS328 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do MikroTik CRS328.",
      "Importar dashboard oficial para o vendor do MikroTik CRS328 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o MikroTik CRS328.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o MikroTik CRS328 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the MikroTik CRS328 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the MikroTik CRS328.",
      "Import the official dashboard for the MikroTik CRS328 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the MikroTik CRS328.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the MikroTik CRS328 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "MikroTik CRS326",
    "stepsPt": [
      "Confirmar que o MikroTik CRS326 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do MikroTik CRS326.",
      "Importar dashboard oficial para o vendor do MikroTik CRS326 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o MikroTik CRS326.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o MikroTik CRS326 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the MikroTik CRS326 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the MikroTik CRS326.",
      "Import the official dashboard for the MikroTik CRS326 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the MikroTik CRS326.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the MikroTik CRS326 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "MikroTik CRS305",
    "stepsPt": [
      "Confirmar que o MikroTik CRS305 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do MikroTik CRS305.",
      "Importar dashboard oficial para o vendor do MikroTik CRS305 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o MikroTik CRS305.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o MikroTik CRS305 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the MikroTik CRS305 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the MikroTik CRS305.",
      "Import the official dashboard for the MikroTik CRS305 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the MikroTik CRS305.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the MikroTik CRS305 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "MikroTik CSS610",
    "stepsPt": [
      "Confirmar que o MikroTik CSS610 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do MikroTik CSS610.",
      "Importar dashboard oficial para o vendor do MikroTik CSS610 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o MikroTik CSS610.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o MikroTik CSS610 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the MikroTik CSS610 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the MikroTik CSS610.",
      "Import the official dashboard for the MikroTik CSS610 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the MikroTik CSS610.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the MikroTik CSS610 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "MikroTik CCR2004",
    "stepsPt": [
      "Confirmar que o MikroTik CCR2004 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do MikroTik CCR2004.",
      "Importar dashboard oficial para o vendor do MikroTik CCR2004 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o MikroTik CCR2004.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o MikroTik CCR2004 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the MikroTik CCR2004 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the MikroTik CCR2004.",
      "Import the official dashboard for the MikroTik CCR2004 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the MikroTik CCR2004.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the MikroTik CCR2004 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Ubiquiti UniFi Switch 24",
    "stepsPt": [
      "Confirmar que o Ubiquiti UniFi Switch 24 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Ubiquiti UniFi Switch 24.",
      "Importar dashboard oficial para o vendor do Ubiquiti UniFi Switch 24 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Ubiquiti UniFi Switch 24.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Ubiquiti UniFi Switch 24 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Ubiquiti UniFi Switch 24 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Ubiquiti UniFi Switch 24.",
      "Import the official dashboard for the Ubiquiti UniFi Switch 24 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Ubiquiti UniFi Switch 24.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Ubiquiti UniFi Switch 24 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Ubiquiti UniFi Switch 48",
    "stepsPt": [
      "Confirmar que o Ubiquiti UniFi Switch 48 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Ubiquiti UniFi Switch 48.",
      "Importar dashboard oficial para o vendor do Ubiquiti UniFi Switch 48 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Ubiquiti UniFi Switch 48.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Ubiquiti UniFi Switch 48 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Ubiquiti UniFi Switch 48 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Ubiquiti UniFi Switch 48.",
      "Import the official dashboard for the Ubiquiti UniFi Switch 48 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Ubiquiti UniFi Switch 48.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Ubiquiti UniFi Switch 48 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Ubiquiti UniFi Switch Pro 24",
    "stepsPt": [
      "Confirmar que o Ubiquiti UniFi Switch Pro 24 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Ubiquiti UniFi Switch Pro 24.",
      "Importar dashboard oficial para o vendor do Ubiquiti UniFi Switch Pro 24 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Ubiquiti UniFi Switch Pro 24.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Ubiquiti UniFi Switch Pro 24 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Ubiquiti UniFi Switch Pro 24 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Ubiquiti UniFi Switch Pro 24.",
      "Import the official dashboard for the Ubiquiti UniFi Switch Pro 24 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Ubiquiti UniFi Switch Pro 24.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Ubiquiti UniFi Switch Pro 24 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Ubiquiti UniFi Switch Pro 48",
    "stepsPt": [
      "Confirmar que o Ubiquiti UniFi Switch Pro 48 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Ubiquiti UniFi Switch Pro 48.",
      "Importar dashboard oficial para o vendor do Ubiquiti UniFi Switch Pro 48 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Ubiquiti UniFi Switch Pro 48.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Ubiquiti UniFi Switch Pro 48 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Ubiquiti UniFi Switch Pro 48 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Ubiquiti UniFi Switch Pro 48.",
      "Import the official dashboard for the Ubiquiti UniFi Switch Pro 48 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Ubiquiti UniFi Switch Pro 48.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Ubiquiti UniFi Switch Pro 48 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Ubiquiti EdgeSwitch 24",
    "stepsPt": [
      "Confirmar que o Ubiquiti EdgeSwitch 24 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Ubiquiti EdgeSwitch 24.",
      "Importar dashboard oficial para o vendor do Ubiquiti EdgeSwitch 24 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Ubiquiti EdgeSwitch 24.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Ubiquiti EdgeSwitch 24 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Ubiquiti EdgeSwitch 24 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Ubiquiti EdgeSwitch 24.",
      "Import the official dashboard for the Ubiquiti EdgeSwitch 24 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Ubiquiti EdgeSwitch 24.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Ubiquiti EdgeSwitch 24 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "TP-Link T1600G",
    "stepsPt": [
      "Confirmar que o TP-Link T1600G já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do TP-Link T1600G.",
      "Importar dashboard oficial para o vendor do TP-Link T1600G (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o TP-Link T1600G.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o TP-Link T1600G e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the TP-Link T1600G is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the TP-Link T1600G.",
      "Import the official dashboard for the TP-Link T1600G vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the TP-Link T1600G.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the TP-Link T1600G and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "TP-Link T2600G",
    "stepsPt": [
      "Confirmar que o TP-Link T2600G já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do TP-Link T2600G.",
      "Importar dashboard oficial para o vendor do TP-Link T2600G (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o TP-Link T2600G.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o TP-Link T2600G e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the TP-Link T2600G is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the TP-Link T2600G.",
      "Import the official dashboard for the TP-Link T2600G vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the TP-Link T2600G.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the TP-Link T2600G and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Netgear GS108T",
    "stepsPt": [
      "Confirmar que o Netgear GS108T já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Netgear GS108T.",
      "Importar dashboard oficial para o vendor do Netgear GS108T (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Netgear GS108T.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Netgear GS108T e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Netgear GS108T is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Netgear GS108T.",
      "Import the official dashboard for the Netgear GS108T vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Netgear GS108T.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Netgear GS108T and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Netgear GS724T",
    "stepsPt": [
      "Confirmar que o Netgear GS724T já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Netgear GS724T.",
      "Importar dashboard oficial para o vendor do Netgear GS724T (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Netgear GS724T.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Netgear GS724T e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Netgear GS724T is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Netgear GS724T.",
      "Import the official dashboard for the Netgear GS724T vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Netgear GS724T.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Netgear GS724T and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Extreme Networks X440",
    "stepsPt": [
      "Confirmar que o Extreme Networks X440 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Extreme Networks X440.",
      "Importar dashboard oficial para o vendor do Extreme Networks X440 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Extreme Networks X440.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Extreme Networks X440 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Extreme Networks X440 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Extreme Networks X440.",
      "Import the official dashboard for the Extreme Networks X440 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Extreme Networks X440.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Extreme Networks X440 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "MikroTik RB5009UG+S+IN",
    "stepsPt": [
      "Confirmar que o MikroTik RB5009UG+S+IN já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do MikroTik RB5009UG+S+IN.",
      "Importar dashboard oficial para o vendor do MikroTik RB5009UG+S+IN (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o MikroTik RB5009UG+S+IN.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o MikroTik RB5009UG+S+IN e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the MikroTik RB5009UG+S+IN is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the MikroTik RB5009UG+S+IN.",
      "Import the official dashboard for the MikroTik RB5009UG+S+IN vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the MikroTik RB5009UG+S+IN.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the MikroTik RB5009UG+S+IN and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Huawei CloudEngine S5735-L-V2",
    "stepsPt": [
      "Confirmar que o Huawei CloudEngine S5735-L-V2 já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Huawei CloudEngine S5735-L-V2.",
      "Importar dashboard oficial para o vendor do Huawei CloudEngine S5735-L-V2 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Huawei CloudEngine S5735-L-V2.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Huawei CloudEngine S5735-L-V2 e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Huawei CloudEngine S5735-L-V2 is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Huawei CloudEngine S5735-L-V2.",
      "Import the official dashboard for the Huawei CloudEngine S5735-L-V2 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Huawei CloudEngine S5735-L-V2.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Huawei CloudEngine S5735-L-V2 and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Huawei CloudEngine 6820H",
    "stepsPt": [
      "Confirmar que o Huawei CloudEngine 6820H já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Huawei CloudEngine 6820H.",
      "Importar dashboard oficial para o vendor do Huawei CloudEngine 6820H (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Huawei CloudEngine 6820H.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Huawei CloudEngine 6820H e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Huawei CloudEngine 6820H is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Huawei CloudEngine 6820H.",
      "Import the official dashboard for the Huawei CloudEngine 6820H vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Huawei CloudEngine 6820H.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Huawei CloudEngine 6820H and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Huawei S6700-H Series",
    "stepsPt": [
      "Confirmar que o Huawei S6700-H Series já está monitorizado no Zabbix/Prometheus via SNMP (pré-requisito) — Grafana visualiza, não recolhe.",
      "No Grafana, em Connections → Data sources, adicionar (ou validar) o data source 'Zabbix' (plugin alexanderzobnin) ou 'Prometheus' apontando ao SNMP exporter do Huawei S6700-H Series.",
      "Importar dashboard oficial para o vendor do Huawei S6700-H Series (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Configurar variável de template $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) em PromQL ou hostgroup no Zabbix) para filtrar o Huawei S6700-H Series.",
      "Criar Folder específico (Network/Switches), aplicar permissões RBAC (Team Network: Edit; Team Dev: View) e versionar o dashboard em Git via Grafonnet.",
      "Definir Alert rules em Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperatura) para o Huawei S6700-H Series e ligar a Contact point (Slack/Teams/PagerDuty)."
    ],
    "stepsEn": [
      "Ensure the Huawei S6700-H Series is already polled by Zabbix/Prometheus via SNMP (prerequisite) — Grafana visualizes, it does not collect.",
      "In Grafana, under Connections → Data sources, add (or validate) the 'Zabbix' data source (alexanderzobnin plugin) or 'Prometheus' pointing at the SNMP exporter for the Huawei S6700-H Series.",
      "Import the official dashboard for the Huawei S6700-H Series vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Set a template variable $host (label_values(ifDescr{job=~\".*snmp.*\"}, instance) in PromQL or hostgroup in Zabbix) to filter the Huawei S6700-H Series.",
      "Create a dedicated Folder (Network/Switches), apply RBAC permissions (Team Network: Edit; Team Dev: View) and version the dashboard in Git via Grafonnet.",
      "Define Alert rules under Alerting (link down ifOperStatus, CRC errors, CPU>80%, temperature) for the Huawei S6700-H Series and bind to a Contact point (Slack/Teams/PagerDuty)."
    ]
  },
  {
    "model": "Huawei S6730",
    "stepsPt": [
      "No Huawei S6730, ativar SNMPv3 com utilizador read-only e ACL ao IP do snmp-exporter/Telegraf que alimenta o Prometheus/InfluxDB usado pelo Grafana.",
      "Configurar exporter (snmp_exporter Prometheus ou Telegraf [[inputs.snmp]]) com módulo Huawei VRP a apontar para o Huawei S6730.",
      "No Grafana, em Connections → Data sources, validar Prometheus/InfluxDB com métricas SNMP do Huawei S6730.",
      "Importar dashboard oficial para o vendor do Huawei S6730 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Criar Alert rule em Alerting (link down, ifInErrors, CPU/RAM) com Notification policy por equipa.",
      "Opcional: enviar syslog do Huawei S6730 para Loki via promtail e cruzar com métricas no painel."
    ],
    "stepsEn": [
      "On Huawei S6730, enable SNMPv3 with a read-only user and ACL pinned to the snmp-exporter/Telegraf IP feeding the Prometheus/InfluxDB used by Grafana.",
      "Configure the exporter (Prometheus snmp_exporter or Telegraf [[inputs.snmp]]) with Huawei VRP module pointing at the Huawei S6730.",
      "In Grafana, under Connections → Data sources, validate Prometheus/InfluxDB with SNMP metrics from the Huawei S6730.",
      "Import the official dashboard for the Huawei S6730 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Create an Alert rule under Alerting (link down, ifInErrors, CPU/RAM) with a per-team Notification policy.",
      "Optional: forward syslog from Huawei S6730 to Loki via promtail and correlate with metrics in the dashboard."
    ]
  },
  {
    "model": "Huawei S5735",
    "stepsPt": [
      "No Huawei S5735, ativar SNMPv3 com utilizador read-only e ACL ao IP do snmp-exporter/Telegraf que alimenta o Prometheus/InfluxDB usado pelo Grafana.",
      "Configurar exporter (snmp_exporter Prometheus ou Telegraf [[inputs.snmp]]) com módulo Huawei VRP a apontar para o Huawei S5735.",
      "No Grafana, em Connections → Data sources, validar Prometheus/InfluxDB com métricas SNMP do Huawei S5735.",
      "Importar dashboard oficial para o vendor do Huawei S5735 (ex.: grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) e selecionar o data source correto.",
      "Criar Alert rule em Alerting (link down, ifInErrors, CPU/RAM) com Notification policy por equipa.",
      "Opcional: enviar syslog do Huawei S5735 para Loki via promtail e cruzar com métricas no painel."
    ],
    "stepsEn": [
      "On Huawei S5735, enable SNMPv3 with a read-only user and ACL pinned to the snmp-exporter/Telegraf IP feeding the Prometheus/InfluxDB used by Grafana.",
      "Configure the exporter (Prometheus snmp_exporter or Telegraf [[inputs.snmp]]) with Huawei VRP module pointing at the Huawei S5735.",
      "In Grafana, under Connections → Data sources, validate Prometheus/InfluxDB with SNMP metrics from the Huawei S5735.",
      "Import the official dashboard for the Huawei S5735 vendor (e.g. grafana.com/grafana/dashboards SNMP/Cisco/Aruba/Juniper/MikroTik/Huawei) and pick the correct data source.",
      "Create an Alert rule under Alerting (link down, ifInErrors, CPU/RAM) with a per-team Notification policy.",
      "Optional: forward syslog from Huawei S5735 to Loki via promtail and correlate with metrics in the dashboard."
    ]
  },
] as const;
