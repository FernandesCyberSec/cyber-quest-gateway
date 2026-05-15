export const ZABBIX_INTEGRATIONS = [
  {
    "category": "Google",
    "name": "Gmail",
    "descPt": "Envio de alertas de e-mail.",
    "descEn": "Email alerts.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Gmail no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Gmail' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GMAIL_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Gmail) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Gmail'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Gmail on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Gmail' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GMAIL_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Gmail) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Gmail'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Gmail (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Gmail' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Gmail (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Gmail'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Gmail (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Gmail' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Gmail credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Gmail'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Google",
    "name": "Google Chat",
    "descPt": "Notificações de problemas em salas.",
    "descEn": "Room notifications.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Google Chat no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Google Chat' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GOOGLE_CHAT_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Google Chat) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Google Chat'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Google Chat on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Google Chat' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GOOGLE_CHAT_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Google Chat) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Google Chat'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Google Chat (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Google Chat' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Google Chat (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Google Chat'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Google Chat (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Google Chat' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Google Chat credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Google Chat'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Google",
    "name": "Google Cloud Platform (GCP)",
    "descPt": "Monitorar instâncias Compute Engine.",
    "descEn": "Monitor Compute Engine instances.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Google Cloud Platform (GCP) no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Google Cloud Platform (GCP)' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GOOGLE_CLOUD_PLATFORM_(GCP)_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Google Cloud Platform (GCP)) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Google Cloud Platform (GCP)'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Google Cloud Platform (GCP) on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Google Cloud Platform (GCP)' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GOOGLE_CLOUD_PLATFORM_(GCP)_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Google Cloud Platform (GCP)) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Google Cloud Platform (GCP)'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Google Cloud Platform (GCP) (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Google Cloud Platform (GCP)' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Google Cloud Platform (GCP) (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Google Cloud Platform (GCP)'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Google Cloud Platform (GCP) (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Google Cloud Platform (GCP)' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Google Cloud Platform (GCP) credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Google Cloud Platform (GCP)'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Google",
    "name": "Google Maps",
    "descPt": "Visualização geográfica no mapa do Zabbix.",
    "descEn": "Geographic view on Zabbix map.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Google Maps no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Google Maps' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GOOGLE_MAPS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Google Maps) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Google Maps'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Google Maps on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Google Maps' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GOOGLE_MAPS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Google Maps) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Google Maps'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Google Maps (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Google Maps' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Google Maps (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Google Maps'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Google Maps (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Google Maps' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Google Maps credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Google Maps'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Google",
    "name": "Google Gemini / AI Studio",
    "descPt": "Análise automática de alertas e diagnóstico.",
    "descEn": "Automatic alert analysis and diagnostics.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Google Gemini / AI Studio no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Google Gemini / AI Studio' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GOOGLE_GEMINI_/_AI_STUDIO_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Google Gemini / AI Studio) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Google Gemini / AI Studio'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Google Gemini / AI Studio on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Google Gemini / AI Studio' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GOOGLE_GEMINI_/_AI_STUDIO_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Google Gemini / AI Studio) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Google Gemini / AI Studio'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Google Gemini / AI Studio (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Google Gemini / AI Studio' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Google Gemini / AI Studio (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Google Gemini / AI Studio'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Google Gemini / AI Studio (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Google Gemini / AI Studio' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Google Gemini / AI Studio credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Google Gemini / AI Studio'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Google",
    "name": "Google Sheets",
    "descPt": "Exportar relatórios de disponibilidade.",
    "descEn": "Export availability reports.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Google Sheets no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Google Sheets' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GOOGLE_SHEETS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Google Sheets) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Google Sheets'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Google Sheets on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Google Sheets' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GOOGLE_SHEETS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Google Sheets) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Google Sheets'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Google Sheets (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Google Sheets' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Google Sheets (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Google Sheets'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Google Sheets (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Google Sheets' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Google Sheets credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Google Sheets'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Google",
    "name": "Google Calendar",
    "descPt": "Agendar janelas de manutenção.",
    "descEn": "Schedule maintenance windows.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Google Calendar no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Google Calendar' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GOOGLE_CALENDAR_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Google Calendar) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Google Calendar'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Google Calendar on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Google Calendar' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GOOGLE_CALENDAR_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Google Calendar) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Google Calendar'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Google Calendar (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Google Calendar' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Google Calendar (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Google Calendar'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Google Calendar (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Google Calendar' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Google Calendar credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Google Calendar'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Google",
    "name": "Google Drive",
    "descPt": "Armazenar logs de eventos.",
    "descEn": "Store event logs.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Google Drive no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Google Drive' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GOOGLE_DRIVE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Google Drive) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Google Drive'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Google Drive on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Google Drive' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GOOGLE_DRIVE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Google Drive) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Google Drive'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Google Drive (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Google Drive' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Google Drive (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Google Drive'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Google Drive (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Google Drive' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Google Drive credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Google Drive'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Slack",
    "descPt": "Alertas em canais.",
    "descEn": "Channel alerts.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Slack no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Slack' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SLACK_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Slack) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Slack'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Slack on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Slack' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SLACK_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Slack) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Slack'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Slack (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Slack' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Slack (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Slack'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Slack (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Slack' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Slack credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Slack'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Microsoft Teams",
    "descPt": "Webhooks para incidentes.",
    "descEn": "Webhooks for incidents.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Microsoft Teams no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Microsoft Teams' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MICROSOFT_TEAMS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Microsoft Teams) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Microsoft Teams'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Microsoft Teams on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Microsoft Teams' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MICROSOFT_TEAMS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Microsoft Teams) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Microsoft Teams'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Microsoft Teams (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Microsoft Teams' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Microsoft Teams (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Microsoft Teams'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Microsoft Teams (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Microsoft Teams' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Microsoft Teams credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Microsoft Teams'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Telegram",
    "descPt": "Envio de alertas em tempo real.",
    "descEn": "Real-time alerts.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Telegram no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Telegram' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$TELEGRAM_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Telegram) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Telegram'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Telegram on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Telegram' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$TELEGRAM_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Telegram) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Telegram'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Telegram (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Telegram' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Telegram (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Telegram'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Telegram (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Telegram' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Telegram credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Telegram'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "WhatsApp (via API)",
    "descPt": "Integração com APIs externas.",
    "descEn": "Third-party API integration.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para WhatsApp (via API) no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'WhatsApp (via API)' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$WHATSAPP_(VIA_API)_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (WhatsApp (via API)) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'WhatsApp (via API)'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for WhatsApp (via API) on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'WhatsApp (via API)' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$WHATSAPP_(VIA_API)_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (WhatsApp (via API)) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'WhatsApp (via API)'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para WhatsApp (via API) (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'WhatsApp (via API)' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de WhatsApp (via API) (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'WhatsApp (via API)'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for WhatsApp (via API) (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'WhatsApp (via API)' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with WhatsApp (via API) credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'WhatsApp (via API)'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Discord",
    "descPt": "Webhook nativo para notificações.",
    "descEn": "Native webhook notifications.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Discord no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Discord' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$DISCORD_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Discord) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Discord'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Discord on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Discord' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$DISCORD_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Discord) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Discord'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Discord (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Discord' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Discord (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Discord'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Discord (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Discord' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Discord credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Discord'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Mattermost",
    "descPt": "Chat corporativo.",
    "descEn": "Corporate chat.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Mattermost no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Mattermost' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MATTERMOST_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Mattermost) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Mattermost'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Mattermost on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Mattermost' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MATTERMOST_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Mattermost) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Mattermost'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Mattermost (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Mattermost' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Mattermost (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Mattermost'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Mattermost (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Mattermost' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Mattermost credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Mattermost'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Rocket.Chat",
    "descPt": "Plataforma de comunicação.",
    "descEn": "Communication platform.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Rocket.Chat no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Rocket.Chat' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ROCKET.CHAT_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Rocket.Chat) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Rocket.Chat'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Rocket.Chat on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Rocket.Chat' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ROCKET.CHAT_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Rocket.Chat) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Rocket.Chat'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Rocket.Chat (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Rocket.Chat' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Rocket.Chat (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Rocket.Chat'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Rocket.Chat (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Rocket.Chat' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Rocket.Chat credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Rocket.Chat'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Flock",
    "descPt": "Mensagens de equipa.",
    "descEn": "Team messaging.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Flock no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Flock' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$FLOCK_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Flock) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Flock'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Flock on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Flock' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$FLOCK_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Flock) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Flock'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Flock (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Flock' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Flock (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Flock'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Flock (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Flock' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Flock credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Flock'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "PagerDuty",
    "descPt": "Gestão de incidentes 24/7.",
    "descEn": "24/7 incident management.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para PagerDuty no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'PagerDuty' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$PAGERDUTY_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (PagerDuty) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'PagerDuty'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for PagerDuty on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'PagerDuty' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$PAGERDUTY_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (PagerDuty) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'PagerDuty'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para PagerDuty (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'PagerDuty' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de PagerDuty (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'PagerDuty'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for PagerDuty (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'PagerDuty' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with PagerDuty credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'PagerDuty'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensagens e Colaboração",
    "name": "Opsgenie",
    "descPt": "Gestão de alertas.",
    "descEn": "Alert management.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Opsgenie no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Opsgenie' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$OPSGENIE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Opsgenie) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Opsgenie'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Opsgenie on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Opsgenie' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$OPSGENIE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Opsgenie) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Opsgenie'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Opsgenie (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Opsgenie' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Opsgenie (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Opsgenie'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Opsgenie (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Opsgenie' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Opsgenie credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Opsgenie'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "Jira",
    "descPt": "Abertura automática de chamados.",
    "descEn": "Automatic ticket creation.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Jira no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Jira' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$JIRA_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Jira) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Jira'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Jira on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Jira' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$JIRA_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Jira) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Jira'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Jira (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Jira' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Jira (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Jira'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Jira (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Jira' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Jira credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Jira'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "ServiceNow",
    "descPt": "Gestão de serviços de TI.",
    "descEn": "IT service management.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para ServiceNow no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'ServiceNow' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SERVICENOW_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (ServiceNow) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'ServiceNow'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for ServiceNow on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'ServiceNow' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SERVICENOW_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (ServiceNow) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'ServiceNow'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para ServiceNow (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'ServiceNow' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de ServiceNow (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'ServiceNow'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for ServiceNow (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'ServiceNow' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with ServiceNow credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'ServiceNow'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "GLPI",
    "descPt": "Gestão de ativos e ITSM.",
    "descEn": "Asset management and ITSM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para GLPI no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'GLPI' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GLPI_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (GLPI) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'GLPI'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for GLPI on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'GLPI' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GLPI_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (GLPI) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'GLPI'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para GLPI (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'GLPI' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de GLPI (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'GLPI'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for GLPI (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'GLPI' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with GLPI credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'GLPI'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "Zendesk",
    "descPt": "Suporte ao cliente.",
    "descEn": "Customer support.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Zendesk no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Zendesk' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ZENDESK_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Zendesk) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Zendesk'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Zendesk on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Zendesk' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ZENDESK_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Zendesk) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Zendesk'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Zendesk (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Zendesk' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Zendesk (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Zendesk'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Zendesk (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Zendesk' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Zendesk credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Zendesk'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "OTRS",
    "descPt": "Sistema de chamados.",
    "descEn": "Ticket system.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para OTRS no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'OTRS' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$OTRS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (OTRS) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'OTRS'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for OTRS on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'OTRS' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$OTRS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (OTRS) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'OTRS'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para OTRS (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'OTRS' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de OTRS (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'OTRS'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for OTRS (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'OTRS' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with OTRS credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'OTRS'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "Freshdesk",
    "descPt": "Atendimento ao cliente.",
    "descEn": "Customer service.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Freshdesk no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Freshdesk' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$FRESHDESK_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Freshdesk) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Freshdesk'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Freshdesk on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Freshdesk' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$FRESHDESK_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Freshdesk) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Freshdesk'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Freshdesk (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Freshdesk' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Freshdesk (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Freshdesk'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Freshdesk (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Freshdesk' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Freshdesk credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Freshdesk'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "Redmine",
    "descPt": "Gestão de projetos.",
    "descEn": "Project management.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Redmine no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Redmine' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$REDMINE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Redmine) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Redmine'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Redmine on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Redmine' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$REDMINE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Redmine) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Redmine'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Redmine (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Redmine' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Redmine (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Redmine'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Redmine (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Redmine' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Redmine credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Redmine'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM e Ticketing",
    "name": "ManageEngine ServiceDesk",
    "descPt": "ITSM completo.",
    "descEn": "Full ITSM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para ManageEngine ServiceDesk no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'ManageEngine ServiceDesk' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MANAGEENGINE_SERVICEDESK_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (ManageEngine ServiceDesk) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'ManageEngine ServiceDesk'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for ManageEngine ServiceDesk on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'ManageEngine ServiceDesk' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MANAGEENGINE_SERVICEDESK_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (ManageEngine ServiceDesk) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'ManageEngine ServiceDesk'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para ManageEngine ServiceDesk (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'ManageEngine ServiceDesk' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de ManageEngine ServiceDesk (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'ManageEngine ServiceDesk'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for ManageEngine ServiceDesk (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'ManageEngine ServiceDesk' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with ManageEngine ServiceDesk credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'ManageEngine ServiceDesk'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Visualização e Dashboards",
    "name": "Grafana",
    "descPt": "Visualização avançada de dados.",
    "descEn": "Advanced data visualization.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Grafana no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Grafana' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GRAFANA_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Grafana) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Grafana'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Grafana on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Grafana' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GRAFANA_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Grafana) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Grafana'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Grafana (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Grafana' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Grafana (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Grafana'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Grafana (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Grafana' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Grafana credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Grafana'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Visualização e Dashboards",
    "name": "Google Charts API",
    "descPt": "Gráficos personalizados.",
    "descEn": "Custom charts.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Google Charts API no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Google Charts API' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GOOGLE_CHARTS_API_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Google Charts API) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Google Charts API'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Google Charts API on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Google Charts API' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GOOGLE_CHARTS_API_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Google Charts API) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Google Charts API'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Google Charts API (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Google Charts API' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Google Charts API (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Google Charts API'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Google Charts API (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Google Charts API' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Google Charts API credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Google Charts API'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Visualização e Dashboards",
    "name": "Kibana (ELK)",
    "descPt": "Dashboards de logs.",
    "descEn": "Log dashboards.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Kibana (ELK) no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Kibana (ELK)' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$KIBANA_(ELK)_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Kibana (ELK)) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Kibana (ELK)'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Kibana (ELK) on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Kibana (ELK)' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$KIBANA_(ELK)_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Kibana (ELK)) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Kibana (ELK)'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Kibana (ELK) (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Kibana (ELK)' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Kibana (ELK) (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Kibana (ELK)'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Kibana (ELK) (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Kibana (ELK)' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Kibana (ELK) credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Kibana (ELK)'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Visualização e Dashboards",
    "name": "Power BI",
    "descPt": "Relatórios de performance.",
    "descEn": "Performance reports.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Power BI no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Power BI' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$POWER_BI_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Power BI) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Power BI'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Power BI on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Power BI' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$POWER_BI_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Power BI) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Power BI'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Power BI (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Power BI' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Power BI (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Power BI'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Power BI (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Power BI' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Power BI credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Power BI'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "Amazon CloudWatch",
    "descPt": "Monitorar métricas AWS.",
    "descEn": "Monitor AWS metrics.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Amazon CloudWatch no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Amazon CloudWatch' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$AMAZON_CLOUDWATCH_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Amazon CloudWatch) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Amazon CloudWatch'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Amazon CloudWatch on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Amazon CloudWatch' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$AMAZON_CLOUDWATCH_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Amazon CloudWatch) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Amazon CloudWatch'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Amazon CloudWatch (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Amazon CloudWatch' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Amazon CloudWatch (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Amazon CloudWatch'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Amazon CloudWatch (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Amazon CloudWatch' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Amazon CloudWatch credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Amazon CloudWatch'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "AWS S3",
    "descPt": "Armazenar backups da BD Zabbix.",
    "descEn": "Store Zabbix DB backups.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para AWS S3 no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'AWS S3' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$AWS_S3_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (AWS S3) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'AWS S3'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for AWS S3 on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'AWS S3' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$AWS_S3_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (AWS S3) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'AWS S3'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para AWS S3 (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'AWS S3' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de AWS S3 (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'AWS S3'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for AWS S3 (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'AWS S3' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with AWS S3 credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'AWS S3'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "Microsoft Azure",
    "descPt": "Monitorar VMs e serviços.",
    "descEn": "Monitor VMs and services.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Microsoft Azure no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Microsoft Azure' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MICROSOFT_AZURE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Microsoft Azure) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Microsoft Azure'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Microsoft Azure on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Microsoft Azure' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MICROSOFT_AZURE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Microsoft Azure) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Microsoft Azure'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Microsoft Azure (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Microsoft Azure' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Microsoft Azure (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Microsoft Azure'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Microsoft Azure (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Microsoft Azure' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Microsoft Azure credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Microsoft Azure'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "Kubernetes",
    "descPt": "Monitoramento de contentores.",
    "descEn": "Container monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Kubernetes no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Kubernetes' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$KUBERNETES_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Kubernetes) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Kubernetes'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Kubernetes on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Kubernetes' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$KUBERNETES_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Kubernetes) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Kubernetes'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Kubernetes (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Kubernetes' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Kubernetes (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Kubernetes'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Kubernetes (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Kubernetes' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Kubernetes credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Kubernetes'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "Docker",
    "descPt": "Monitorar containers via API.",
    "descEn": "Monitor containers via API.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Docker no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Docker' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$DOCKER_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Docker) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Docker'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Docker on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Docker' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$DOCKER_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Docker) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Docker'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Docker (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Docker' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Docker (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Docker'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Docker (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Docker' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Docker credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Docker'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Nuvens e Infraestrutura",
    "name": "VMware vCenter",
    "descPt": "Monitoramento virtual.",
    "descEn": "Virtual monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para VMware vCenter no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'VMware vCenter' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$VMWARE_VCENTER_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (VMware vCenter) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'VMware vCenter'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for VMware vCenter on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'VMware vCenter' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$VMWARE_VCENTER_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (VMware vCenter) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'VMware vCenter'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para VMware vCenter (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'VMware vCenter' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de VMware vCenter (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'VMware vCenter'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for VMware vCenter (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'VMware vCenter' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with VMware vCenter credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'VMware vCenter'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "Ansible",
    "descPt": "Automatizar instalação do Zabbix Agent.",
    "descEn": "Automate Zabbix Agent install.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Ansible no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Ansible' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ANSIBLE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Ansible) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Ansible'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Ansible on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Ansible' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ANSIBLE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Ansible) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Ansible'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Ansible (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Ansible' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Ansible (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Ansible'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Ansible (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Ansible' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Ansible credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Ansible'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "GitLab",
    "descPt": "CI/CD para templates Zabbix.",
    "descEn": "CI/CD for Zabbix templates.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para GitLab no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'GitLab' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GITLAB_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (GitLab) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'GitLab'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for GitLab on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'GitLab' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GITLAB_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (GitLab) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'GitLab'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para GitLab (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'GitLab' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de GitLab (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'GitLab'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for GitLab (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'GitLab' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with GitLab credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'GitLab'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "GitHub",
    "descPt": "Repositório de scripts/templates.",
    "descEn": "Scripts/templates repository.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para GitHub no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'GitHub' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GITHUB_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (GitHub) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'GitHub'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for GitHub on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'GitHub' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GITHUB_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (GitHub) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'GitHub'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para GitHub (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'GitHub' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de GitHub (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'GitHub'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for GitHub (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'GitHub' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with GitHub credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'GitHub'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "Chef",
    "descPt": "Gestão de configuração.",
    "descEn": "Configuration management.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Chef no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Chef' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CHEF_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Chef) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Chef'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Chef on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Chef' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CHEF_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Chef) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Chef'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Chef (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Chef' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Chef (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Chef'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Chef (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Chef' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Chef credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Chef'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "Puppet",
    "descPt": "Automação de infraestrutura.",
    "descEn": "Infrastructure automation.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Puppet no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Puppet' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$PUPPET_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Puppet) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Puppet'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Puppet on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Puppet' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$PUPPET_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Puppet) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Puppet'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Puppet (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Puppet' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Puppet (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Puppet'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Puppet (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Puppet' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Puppet credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Puppet'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Automação e DevOps",
    "name": "Jenkins",
    "descPt": "Monitorar status de builds.",
    "descEn": "Monitor build status.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Jenkins no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Jenkins' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$JENKINS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Jenkins) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Jenkins'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Jenkins on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Jenkins' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$JENKINS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Jenkins) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Jenkins'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Jenkins (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Jenkins' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Jenkins (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Jenkins'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Jenkins (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Jenkins' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Jenkins credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Jenkins'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Prometheus",
    "descPt": "Coleta de métricas (via promobix).",
    "descEn": "Metrics collection (via promobix).",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Prometheus no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Prometheus' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$PROMETHEUS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Prometheus) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Prometheus'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Prometheus on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Prometheus' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$PROMETHEUS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Prometheus) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Prometheus'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Prometheus (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Prometheus' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Prometheus (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Prometheus'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Prometheus (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Prometheus' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Prometheus credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Prometheus'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Graylog",
    "descPt": "Monitoramento de logs.",
    "descEn": "Log monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Graylog no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Graylog' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GRAYLOG_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Graylog) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Graylog'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Graylog on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Graylog' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GRAYLOG_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Graylog) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Graylog'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Graylog (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Graylog' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Graylog (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Graylog'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Graylog (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Graylog' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Graylog credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Graylog'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Elasticsearch",
    "descPt": "Armazenamento de dados.",
    "descEn": "Data storage.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Elasticsearch no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Elasticsearch' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ELASTICSEARCH_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Elasticsearch) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Elasticsearch'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Elasticsearch on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Elasticsearch' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ELASTICSEARCH_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Elasticsearch) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Elasticsearch'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Elasticsearch (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Elasticsearch' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Elasticsearch (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Elasticsearch'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Elasticsearch (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Elasticsearch' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Elasticsearch credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Elasticsearch'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Unimus",
    "descPt": "Automação de rede.",
    "descEn": "Network automation.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Unimus no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Unimus' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$UNIMUS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Unimus) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Unimus'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Unimus on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Unimus' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$UNIMUS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Unimus) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Unimus'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Unimus (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Unimus' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Unimus (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Unimus'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Unimus (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Unimus' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Unimus credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Unimus'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "MikroTik",
    "descPt": "Monitoramento via SNMP.",
    "descEn": "SNMP monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para MikroTik no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'MikroTik' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MIKROTIK_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (MikroTik) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'MikroTik'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for MikroTik on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'MikroTik' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MIKROTIK_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (MikroTik) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'MikroTik'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para MikroTik (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'MikroTik' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de MikroTik (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'MikroTik'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for MikroTik (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'MikroTik' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with MikroTik credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'MikroTik'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Cisco",
    "descPt": "Monitoramento de switches/routers.",
    "descEn": "Switch/router monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Cisco no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Cisco' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CISCO_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Cisco) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Cisco'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Cisco on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Cisco' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CISCO_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Cisco) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Cisco'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Cisco (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Cisco' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Cisco (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Cisco'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Cisco (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Cisco' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Cisco credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Cisco'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Asterisk",
    "descPt": "Monitoramento de VoIP.",
    "descEn": "VoIP monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Asterisk no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Asterisk' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ASTERISK_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Asterisk) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Asterisk'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Asterisk on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Asterisk' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ASTERISK_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Asterisk) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Asterisk'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Asterisk (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Asterisk' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Asterisk (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Asterisk'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Asterisk (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Asterisk' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Asterisk credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Asterisk'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitoramento Técnico/Rede",
    "name": "Active Directory (AD)",
    "descPt": "Monitorar serviços de diretório.",
    "descEn": "Directory services monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Active Directory (AD) no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Active Directory (AD)' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ACTIVE_DIRECTORY_(AD)_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Active Directory (AD)) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Active Directory (AD)'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Active Directory (AD) on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Active Directory (AD)' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ACTIVE_DIRECTORY_(AD)_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Active Directory (AD)) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Active Directory (AD)'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Active Directory (AD) (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\Program Files\\Zabbix Agent\\scripts\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Active Directory (AD)' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Active Directory (AD) (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Active Directory (AD)'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Active Directory (AD) (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\Program Files\\Zabbix Agent\\scripts\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Active Directory (AD)' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Active Directory (AD) credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Active Directory (AD)'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\ProgramData\\Zabbix\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Email",
    "name": "Microsoft Outlook 365",
    "descPt": "Envio de alertas por Outlook/Exchange Online.",
    "descEn": "Outlook/Exchange Online alerts.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Microsoft Outlook 365 no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Microsoft Outlook 365' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MICROSOFT_OUTLOOK_365_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Microsoft Outlook 365) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Microsoft Outlook 365'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Microsoft Outlook 365 on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Microsoft Outlook 365' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MICROSOFT_OUTLOOK_365_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Microsoft Outlook 365) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Microsoft Outlook 365'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Microsoft Outlook 365 (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Microsoft Outlook 365' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Microsoft Outlook 365 (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Microsoft Outlook 365'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Microsoft Outlook 365 (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Microsoft Outlook 365' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Microsoft Outlook 365 credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Microsoft Outlook 365'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Email",
    "name": "Microsoft Exchange Server",
    "descPt": "Notificações via SMTP/EWS Exchange on-prem.",
    "descEn": "On-prem Exchange SMTP/EWS notifications.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Microsoft Exchange Server no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Microsoft Exchange Server' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MICROSOFT_EXCHANGE_SERVER_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Microsoft Exchange Server) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Microsoft Exchange Server'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Microsoft Exchange Server on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Microsoft Exchange Server' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MICROSOFT_EXCHANGE_SERVER_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Microsoft Exchange Server) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Microsoft Exchange Server'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Microsoft Exchange Server (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Microsoft Exchange Server' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Microsoft Exchange Server (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Microsoft Exchange Server'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Microsoft Exchange Server (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Microsoft Exchange Server' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Microsoft Exchange Server credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Microsoft Exchange Server'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Email",
    "name": "SendGrid",
    "descPt": "Envio transacional de alertas por API.",
    "descEn": "Transactional alert delivery via API.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para SendGrid no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'SendGrid' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SENDGRID_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (SendGrid) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'SendGrid'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for SendGrid on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'SendGrid' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SENDGRID_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (SendGrid) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'SendGrid'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para SendGrid (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'SendGrid' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de SendGrid (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'SendGrid'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for SendGrid (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'SendGrid' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with SendGrid credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'SendGrid'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Email",
    "name": "Mailgun",
    "descPt": "Envio de e-mails de alerta via API REST.",
    "descEn": "Alert email delivery via REST API.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Mailgun no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Mailgun' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MAILGUN_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Mailgun) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Mailgun'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Mailgun on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Mailgun' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MAILGUN_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Mailgun) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Mailgun'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Mailgun (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Mailgun' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Mailgun (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Mailgun'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Mailgun (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Mailgun' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Mailgun credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Mailgun'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Email",
    "name": "Amazon SES",
    "descPt": "Envio escalável de e-mails de alerta na AWS.",
    "descEn": "Scalable AWS email alerting.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Amazon SES no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Amazon SES' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$AMAZON_SES_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Amazon SES) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Amazon SES'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Amazon SES on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Amazon SES' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$AMAZON_SES_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Amazon SES) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Amazon SES'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Amazon SES (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Amazon SES' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Amazon SES (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Amazon SES'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Amazon SES (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Amazon SES' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Amazon SES credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Amazon SES'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Email",
    "name": "Postfix MTA",
    "descPt": "Relay SMTP local para entrega de alertas.",
    "descEn": "Local SMTP relay for alert delivery.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Postfix MTA no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Postfix MTA' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$POSTFIX_MTA_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Postfix MTA) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Postfix MTA'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Postfix MTA on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Postfix MTA' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$POSTFIX_MTA_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Postfix MTA) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Postfix MTA'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Postfix MTA (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Postfix MTA' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Postfix MTA (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Postfix MTA'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Postfix MTA (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Postfix MTA' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Postfix MTA credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Postfix MTA'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Cisco Webex",
    "descPt": "Mensagens em espaços/equipas Webex.",
    "descEn": "Notifications to Webex spaces.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Cisco Webex no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Cisco Webex' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CISCO_WEBEX_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Cisco Webex) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Cisco Webex'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Cisco Webex on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Cisco Webex' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CISCO_WEBEX_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Cisco Webex) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Cisco Webex'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Cisco Webex (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Cisco Webex' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Cisco Webex (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Cisco Webex'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Cisco Webex (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Cisco Webex' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Cisco Webex credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Cisco Webex'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Zoom Chat",
    "descPt": "Notificações em canais Zoom.",
    "descEn": "Notifications to Zoom channels.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Zoom Chat no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Zoom Chat' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ZOOM_CHAT_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Zoom Chat) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Zoom Chat'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Zoom Chat on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Zoom Chat' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ZOOM_CHAT_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Zoom Chat) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Zoom Chat'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Zoom Chat (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Zoom Chat' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Zoom Chat (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Zoom Chat'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Zoom Chat (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Zoom Chat' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Zoom Chat credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Zoom Chat'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Signal (CLI/API)",
    "descPt": "Envio de alertas via Signal-CLI.",
    "descEn": "Alerts via Signal-CLI bridge.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Signal (CLI/API) no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Signal (CLI/API)' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SIGNAL_CLI_API_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Signal (CLI/API)) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Signal (CLI/API)'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Signal (CLI/API) on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Signal (CLI/API)' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SIGNAL_CLI_API_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Signal (CLI/API)) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Signal (CLI/API)'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Signal (CLI/API) (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Signal (CLI/API)' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Signal (CLI/API) (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Signal (CLI/API)'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Signal (CLI/API) (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Signal (CLI/API)' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Signal (CLI/API) credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Signal (CLI/API)'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Line Notify",
    "descPt": "Push de alertas para grupos LINE.",
    "descEn": "Push alerts to LINE groups.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Line Notify no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Line Notify' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$LINE_NOTIFY_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Line Notify) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Line Notify'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Line Notify on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Line Notify' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$LINE_NOTIFY_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Line Notify) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Line Notify'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Line Notify (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Line Notify' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Line Notify (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Line Notify'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Line Notify (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Line Notify' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Line Notify credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Line Notify'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Pushover",
    "descPt": "Push notifications para mobile/desktop.",
    "descEn": "Mobile/desktop push notifications.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Pushover no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Pushover' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$PUSHOVER_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Pushover) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Pushover'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Pushover on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Pushover' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$PUSHOVER_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Pushover) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Pushover'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Pushover (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Pushover' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Pushover (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Pushover'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Pushover (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Pushover' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Pushover credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Pushover'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "ntfy.sh",
    "descPt": "Push HTTP simples para tópicos.",
    "descEn": "Lightweight HTTP push to topics.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para ntfy.sh no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'ntfy.sh' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$NTFY_SH_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (ntfy.sh) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'ntfy.sh'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for ntfy.sh on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'ntfy.sh' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$NTFY_SH_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (ntfy.sh) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'ntfy.sh'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para ntfy.sh (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'ntfy.sh' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de ntfy.sh (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'ntfy.sh'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for ntfy.sh (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'ntfy.sh' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with ntfy.sh credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'ntfy.sh'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "SMS/Voz",
    "name": "Twilio",
    "descPt": "Envio de SMS/voz para on-call.",
    "descEn": "SMS/voice for on-call alerting.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Twilio no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Twilio' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$TWILIO_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Twilio) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Twilio'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Twilio on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Twilio' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$TWILIO_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Twilio) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Twilio'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Twilio (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Twilio' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Twilio (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Twilio'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Twilio (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Twilio' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Twilio credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Twilio'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "SMS/Voz",
    "name": "Vonage (Nexmo)",
    "descPt": "SMS internacional para alertas.",
    "descEn": "Global SMS for alerts.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Vonage (Nexmo) no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Vonage (Nexmo)' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$VONAGE_NEXMO_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Vonage (Nexmo)) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Vonage (Nexmo)'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Vonage (Nexmo) on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Vonage (Nexmo)' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$VONAGE_NEXMO_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Vonage (Nexmo)) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Vonage (Nexmo)'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Vonage (Nexmo) (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Vonage (Nexmo)' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Vonage (Nexmo) (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Vonage (Nexmo)'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Vonage (Nexmo) (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Vonage (Nexmo)' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Vonage (Nexmo) credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Vonage (Nexmo)'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "SMS/Voz",
    "name": "Plivo",
    "descPt": "SMS/voz com webhooks programáveis.",
    "descEn": "SMS/voice with programmable webhooks.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Plivo no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Plivo' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$PLIVO_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Plivo) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Plivo'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Plivo on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Plivo' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$PLIVO_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Plivo) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Plivo'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Plivo (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Plivo' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Plivo (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Plivo'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Plivo (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Plivo' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Plivo credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Plivo'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "Squadcast",
    "descPt": "Roteamento de incidentes e on-call.",
    "descEn": "Incident routing and on-call.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Squadcast no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Squadcast' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SQUADCAST_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Squadcast) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Squadcast'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Squadcast on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Squadcast' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SQUADCAST_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Squadcast) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Squadcast'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Squadcast (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Squadcast' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Squadcast (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Squadcast'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Squadcast (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Squadcast' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Squadcast credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Squadcast'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "Splunk On-Call (VictorOps)",
    "descPt": "Escalonamento e on-call.",
    "descEn": "Escalation and on-call rotations.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Splunk On-Call (VictorOps) no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Splunk On-Call (VictorOps)' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SPLUNK_ON_CALL_VICTOROPS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Splunk On-Call (VictorOps)) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Splunk On-Call (VictorOps)'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Splunk On-Call (VictorOps) on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Splunk On-Call (VictorOps)' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SPLUNK_ON_CALL_VICTOROPS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Splunk On-Call (VictorOps)) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Splunk On-Call (VictorOps)'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Splunk On-Call (VictorOps) (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Splunk On-Call (VictorOps)' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Splunk On-Call (VictorOps) (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Splunk On-Call (VictorOps)'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Splunk On-Call (VictorOps) (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Splunk On-Call (VictorOps)' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Splunk On-Call (VictorOps) credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Splunk On-Call (VictorOps)'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "xMatters",
    "descPt": "Workflow de alerta e escalonamento.",
    "descEn": "Alert workflow and escalation.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para xMatters no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'xMatters' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$XMATTERS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (xMatters) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'xMatters'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for xMatters on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'xMatters' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$XMATTERS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (xMatters) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'xMatters'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para xMatters (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'xMatters' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de xMatters (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'xMatters'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for xMatters (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'xMatters' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with xMatters credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'xMatters'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "iLert",
    "descPt": "On-call e ChatOps integrados.",
    "descEn": "On-call and integrated ChatOps.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para iLert no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'iLert' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ILERT_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (iLert) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'iLert'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for iLert on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'iLert' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ILERT_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (iLert) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'iLert'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para iLert (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'iLert' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de iLert (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'iLert'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for iLert (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'iLert' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with iLert credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'iLert'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "Better Stack",
    "descPt": "Alerting e on-call simplificados.",
    "descEn": "Simplified alerting and on-call.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Better Stack no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Better Stack' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$BETTER_STACK_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Better Stack) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Better Stack'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Better Stack on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Better Stack' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$BETTER_STACK_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Better Stack) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Better Stack'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Better Stack (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Better Stack' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Better Stack (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Better Stack'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Better Stack (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Better Stack' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Better Stack credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Better Stack'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Status page",
    "name": "Atlassian Statuspage",
    "descPt": "Publicação de incidentes para clientes.",
    "descEn": "Customer-facing incident publishing.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Atlassian Statuspage no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Atlassian Statuspage' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ATLASSIAN_STATUSPAGE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Atlassian Statuspage) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Atlassian Statuspage'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Atlassian Statuspage on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Atlassian Statuspage' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ATLASSIAN_STATUSPAGE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Atlassian Statuspage) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Atlassian Statuspage'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Atlassian Statuspage (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Atlassian Statuspage' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Atlassian Statuspage (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Atlassian Statuspage'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Atlassian Statuspage (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Atlassian Statuspage' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Atlassian Statuspage credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Atlassian Statuspage'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Status page",
    "name": "Cachet",
    "descPt": "Status page open-source.",
    "descEn": "Open-source status page.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Cachet no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Cachet' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CACHET_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Cachet) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Cachet'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Cachet on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Cachet' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CACHET_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Cachet) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Cachet'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Cachet (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Cachet' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Cachet (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Cachet'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Cachet (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Cachet' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Cachet credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Cachet'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "osTicket",
    "descPt": "Helpdesk open-source para PME.",
    "descEn": "Open-source SMB helpdesk.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para osTicket no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'osTicket' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$OSTICKET_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (osTicket) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'osTicket'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for osTicket on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'osTicket' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$OSTICKET_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (osTicket) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'osTicket'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para osTicket (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'osTicket' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de osTicket (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'osTicket'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for osTicket (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'osTicket' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with osTicket credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'osTicket'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "iTop ITSM",
    "descPt": "CMDB e ITSM open-source.",
    "descEn": "Open-source CMDB and ITSM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para iTop ITSM no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'iTop ITSM' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ITOP_ITSM_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (iTop ITSM) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'iTop ITSM'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for iTop ITSM on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'iTop ITSM' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ITOP_ITSM_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (iTop ITSM) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'iTop ITSM'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para iTop ITSM (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'iTop ITSM' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de iTop ITSM (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'iTop ITSM'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for iTop ITSM (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'iTop ITSM' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with iTop ITSM credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'iTop ITSM'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Spiceworks",
    "descPt": "Helpdesk gratuito para PME.",
    "descEn": "Free SMB helpdesk.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Spiceworks no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Spiceworks' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SPICEWORKS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Spiceworks) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Spiceworks'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Spiceworks on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Spiceworks' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SPICEWORKS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Spiceworks) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Spiceworks'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Spiceworks (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Spiceworks' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Spiceworks (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Spiceworks'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Spiceworks (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Spiceworks' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Spiceworks credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Spiceworks'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Zoho Desk",
    "descPt": "ITSM em SaaS para PME.",
    "descEn": "SaaS ITSM for SMB.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Zoho Desk no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Zoho Desk' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ZOHO_DESK_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Zoho Desk) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Zoho Desk'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Zoho Desk on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Zoho Desk' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ZOHO_DESK_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Zoho Desk) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Zoho Desk'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Zoho Desk (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Zoho Desk' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Zoho Desk (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Zoho Desk'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Zoho Desk (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Zoho Desk' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Zoho Desk credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Zoho Desk'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Inventário",
    "name": "Snipe-IT",
    "descPt": "Inventário de ativos.",
    "descEn": "Asset inventory.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Snipe-IT no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Snipe-IT' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SNIPE_IT_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Snipe-IT) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Snipe-IT'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Snipe-IT on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Snipe-IT' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SNIPE_IT_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Snipe-IT) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Snipe-IT'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Snipe-IT (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Snipe-IT' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Snipe-IT (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Snipe-IT'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Snipe-IT (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Snipe-IT' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Snipe-IT credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Snipe-IT'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Inventário",
    "name": "GLPI Inventory",
    "descPt": "Inventário automatizado de hardware/software.",
    "descEn": "Automated HW/SW inventory.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para GLPI Inventory no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'GLPI Inventory' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GLPI_INVENTORY_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (GLPI Inventory) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'GLPI Inventory'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for GLPI Inventory on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'GLPI Inventory' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GLPI_INVENTORY_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (GLPI Inventory) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'GLPI Inventory'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para GLPI Inventory (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'GLPI Inventory' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de GLPI Inventory (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'GLPI Inventory'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for GLPI Inventory (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'GLPI Inventory' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with GLPI Inventory credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'GLPI Inventory'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Nagios Core",
    "descPt": "Sincronização de eventos e dependências.",
    "descEn": "Event and dependency sync.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Nagios Core no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Nagios Core' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$NAGIOS_CORE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Nagios Core) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Nagios Core'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Nagios Core on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Nagios Core' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$NAGIOS_CORE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Nagios Core) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Nagios Core'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Nagios Core (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Nagios Core' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Nagios Core (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Nagios Core'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Nagios Core (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Nagios Core' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Nagios Core credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Nagios Core'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Icinga 2",
    "descPt": "Federação e dashboards conjuntos.",
    "descEn": "Federation and joint dashboards.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Icinga 2 no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Icinga 2' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ICINGA_2_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Icinga 2) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Icinga 2'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Icinga 2 on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Icinga 2' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ICINGA_2_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Icinga 2) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Icinga 2'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Icinga 2 (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Icinga 2' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Icinga 2 (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Icinga 2'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Icinga 2 (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Icinga 2' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Icinga 2 credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Icinga 2'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Checkmk",
    "descPt": "Correlação multi-plataforma.",
    "descEn": "Cross-platform correlation.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Checkmk no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Checkmk' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CHECKMK_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Checkmk) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Checkmk'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Checkmk on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Checkmk' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CHECKMK_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Checkmk) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Checkmk'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Checkmk (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Checkmk' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Checkmk (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Checkmk'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Checkmk (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Checkmk' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Checkmk credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Checkmk'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Paessler PRTG",
    "descPt": "Sondas de rede complementares.",
    "descEn": "Complementary network probes.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Paessler PRTG no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Paessler PRTG' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$PAESSLER_PRTG_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Paessler PRTG) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Paessler PRTG'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Paessler PRTG on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Paessler PRTG' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$PAESSLER_PRTG_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Paessler PRTG) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Paessler PRTG'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Paessler PRTG (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Paessler PRTG' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Paessler PRTG (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Paessler PRTG'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Paessler PRTG (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Paessler PRTG' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Paessler PRTG credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Paessler PRTG'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Datadog",
    "descPt": "Encaminhamento de métricas/eventos.",
    "descEn": "Metrics/events forwarding.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Datadog no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Datadog' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$DATADOG_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Datadog) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Datadog'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Datadog on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Datadog' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$DATADOG_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Datadog) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Datadog'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Datadog (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Datadog' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Datadog (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Datadog'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Datadog (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Datadog' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Datadog credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Datadog'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "New Relic",
    "descPt": "APM e correlação de incidentes.",
    "descEn": "APM and incident correlation.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para New Relic no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'New Relic' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$NEW_RELIC_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (New Relic) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'New Relic'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for New Relic on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'New Relic' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$NEW_RELIC_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (New Relic) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'New Relic'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para New Relic (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'New Relic' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de New Relic (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'New Relic'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for New Relic (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'New Relic' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with New Relic credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'New Relic'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Erros/APM",
    "name": "Sentry",
    "descPt": "Captura de exceções e releases.",
    "descEn": "Exception and release tracking.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Sentry no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Sentry' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SENTRY_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Sentry) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Sentry'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Sentry on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Sentry' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SENTRY_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Sentry) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Sentry'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Sentry (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Sentry' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Sentry (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Sentry'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Sentry (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Sentry' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Sentry credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Sentry'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Splunk Enterprise",
    "descPt": "Indexação de eventos Zabbix em SIEM.",
    "descEn": "Index Zabbix events into SIEM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Splunk Enterprise no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Splunk Enterprise' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SPLUNK_ENTERPRISE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Splunk Enterprise) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Splunk Enterprise'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Splunk Enterprise on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Splunk Enterprise' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SPLUNK_ENTERPRISE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Splunk Enterprise) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Splunk Enterprise'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Splunk Enterprise (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Splunk Enterprise' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Splunk Enterprise (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Splunk Enterprise'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Splunk Enterprise (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Splunk Enterprise' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Splunk Enterprise credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Splunk Enterprise'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "IBM QRadar",
    "descPt": "Eventos de monitorização em SIEM.",
    "descEn": "Monitoring events into SIEM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para IBM QRadar no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'IBM QRadar' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$IBM_QRADAR_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (IBM QRadar) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'IBM QRadar'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for IBM QRadar on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'IBM QRadar' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$IBM_QRADAR_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (IBM QRadar) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'IBM QRadar'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para IBM QRadar (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'IBM QRadar' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de IBM QRadar (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'IBM QRadar'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for IBM QRadar (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'IBM QRadar' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with IBM QRadar credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'IBM QRadar'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Wazuh",
    "descPt": "Correlação de incidentes de segurança.",
    "descEn": "Security incident correlation.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Wazuh no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Wazuh' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$WAZUH_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Wazuh) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Wazuh'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Wazuh on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Wazuh' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$WAZUH_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Wazuh) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Wazuh'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Wazuh (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Wazuh' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Wazuh (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Wazuh'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Wazuh (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Wazuh' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Wazuh credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Wazuh'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Grafana Loki",
    "descPt": "Encaminhamento de logs centralizados.",
    "descEn": "Centralized log forwarding.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Grafana Loki no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Grafana Loki' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GRAFANA_LOKI_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Grafana Loki) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Grafana Loki'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Grafana Loki on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Grafana Loki' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GRAFANA_LOKI_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Grafana Loki) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Grafana Loki'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Grafana Loki (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Grafana Loki' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Grafana Loki (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Grafana Loki'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Grafana Loki (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Grafana Loki' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Grafana Loki credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Grafana Loki'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "InfluxDB",
    "descPt": "Exportação de métricas long-term.",
    "descEn": "Long-term metrics export.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para InfluxDB no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'InfluxDB' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$INFLUXDB_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (InfluxDB) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'InfluxDB'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for InfluxDB on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'InfluxDB' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$INFLUXDB_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (InfluxDB) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'InfluxDB'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para InfluxDB (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'InfluxDB' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de InfluxDB (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'InfluxDB'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for InfluxDB (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'InfluxDB' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with InfluxDB credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'InfluxDB'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "TimescaleDB",
    "descPt": "Armazenamento histórico de séries temporais.",
    "descEn": "Time-series long-term storage.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para TimescaleDB no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'TimescaleDB' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$TIMESCALEDB_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (TimescaleDB) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'TimescaleDB'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for TimescaleDB on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'TimescaleDB' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$TIMESCALEDB_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (TimescaleDB) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'TimescaleDB'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para TimescaleDB (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'TimescaleDB' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de TimescaleDB (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'TimescaleDB'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for TimescaleDB (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'TimescaleDB' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with TimescaleDB credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'TimescaleDB'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria/Filas",
    "name": "RabbitMQ",
    "descPt": "Pipeline de eventos via AMQP.",
    "descEn": "Event pipeline via AMQP.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para RabbitMQ no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'RabbitMQ' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$RABBITMQ_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (RabbitMQ) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'RabbitMQ'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for RabbitMQ on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'RabbitMQ' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$RABBITMQ_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (RabbitMQ) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'RabbitMQ'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para RabbitMQ (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'RabbitMQ' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de RabbitMQ (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'RabbitMQ'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for RabbitMQ (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'RabbitMQ' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with RabbitMQ credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'RabbitMQ'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria/Filas",
    "name": "Apache Kafka",
    "descPt": "Streaming de eventos para data lake.",
    "descEn": "Event streaming to data lake.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Apache Kafka no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Apache Kafka' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$APACHE_KAFKA_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Apache Kafka) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Apache Kafka'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Apache Kafka on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Apache Kafka' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$APACHE_KAFKA_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Apache Kafka) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Apache Kafka'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Apache Kafka (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Apache Kafka' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Apache Kafka (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Apache Kafka'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Apache Kafka (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Apache Kafka' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Apache Kafka credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Apache Kafka'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "NGINX",
    "descPt": "Reverse proxy e métricas stub_status.",
    "descEn": "Reverse proxy and stub_status metrics.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para NGINX no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'NGINX' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$NGINX_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (NGINX) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'NGINX'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for NGINX on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'NGINX' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$NGINX_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (NGINX) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'NGINX'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para NGINX (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'NGINX' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de NGINX (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'NGINX'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for NGINX (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'NGINX' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with NGINX credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'NGINX'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "HAProxy",
    "descPt": "Load balancing e estatísticas.",
    "descEn": "Load balancing and stats endpoint.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para HAProxy no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'HAProxy' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$HAPROXY_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (HAProxy) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'HAProxy'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for HAProxy on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'HAProxy' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$HAPROXY_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (HAProxy) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'HAProxy'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para HAProxy (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'HAProxy' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de HAProxy (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'HAProxy'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for HAProxy (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'HAProxy' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with HAProxy credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'HAProxy'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "Cloudflare",
    "descPt": "Métricas de borda e WAF.",
    "descEn": "Edge metrics and WAF.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Cloudflare no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Cloudflare' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CLOUDFLARE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Cloudflare) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Cloudflare'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Cloudflare on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Cloudflare' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CLOUDFLARE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Cloudflare) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Cloudflare'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Cloudflare (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Cloudflare' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Cloudflare (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Cloudflare'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Cloudflare (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Cloudflare' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Cloudflare credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Cloudflare'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "Fortinet FortiGate",
    "descPt": "SNMP/Syslog para inventário e alertas.",
    "descEn": "SNMP/Syslog for inventory and alerts.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Fortinet FortiGate no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Fortinet FortiGate' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$FORTINET_FORTIGATE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Fortinet FortiGate) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Fortinet FortiGate'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Fortinet FortiGate on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Fortinet FortiGate' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$FORTINET_FORTIGATE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Fortinet FortiGate) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Fortinet FortiGate'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Fortinet FortiGate (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Fortinet FortiGate' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Fortinet FortiGate (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Fortinet FortiGate'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Fortinet FortiGate (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Fortinet FortiGate' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Fortinet FortiGate credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Fortinet FortiGate'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "Palo Alto Networks",
    "descPt": "XML API e SNMP para telemetria.",
    "descEn": "XML API and SNMP for telemetry.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Palo Alto Networks no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Palo Alto Networks' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$PALO_ALTO_NETWORKS_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Palo Alto Networks) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Palo Alto Networks'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Palo Alto Networks on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Palo Alto Networks' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$PALO_ALTO_NETWORKS_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Palo Alto Networks) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Palo Alto Networks'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Palo Alto Networks (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Palo Alto Networks' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Palo Alto Networks (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Palo Alto Networks'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Palo Alto Networks (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Palo Alto Networks' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Palo Alto Networks credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Palo Alto Networks'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "pfSense",
    "descPt": "SNMP e Syslog para firewall comunitária.",
    "descEn": "SNMP/Syslog for community firewall.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para pfSense no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'pfSense' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$PFSENSE_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (pfSense) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'pfSense'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for pfSense on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'pfSense' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$PFSENSE_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (pfSense) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'pfSense'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para pfSense (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'pfSense' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de pfSense (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'pfSense'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for pfSense (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'pfSense' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with pfSense credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'pfSense'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "Sophos XG / UTM",
    "descPt": "Telemetria de firewall PME.",
    "descEn": "SMB firewall telemetry.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Sophos XG / UTM no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Sophos XG / UTM' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SOPHOS_XG_UTM_TOKEN}}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Sophos XG / UTM) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Sophos XG / UTM'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Sophos XG / UTM on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Sophos XG / UTM' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SOPHOS_XG_UTM_TOKEN}}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Sophos XG / UTM) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Sophos XG / UTM'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Sophos XG / UTM (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Sophos XG / UTM' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Sophos XG / UTM (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Sophos XG / UTM'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Sophos XG / UTM (module, certificate, .NET runtime).",
      "Copy the integration script to C:\\\\Program Files\\\\Zabbix Agent\\\\scripts\\\\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Sophos XG / UTM' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Sophos XG / UTM credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Sophos XG / UTM'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\\\\ProgramData\\\\Zabbix\\\\zabbix_agentd.log."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Airbrake",
    "descPt": "Erros em produção.",
    "descEn": "Production error tracking.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Airbrake no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Airbrake' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$AIRBRAKE_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Airbrake) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Airbrake'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Airbrake on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Airbrake' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$AIRBRAKE_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Airbrake) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Airbrake'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Airbrake (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Airbrake' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Airbrake (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Airbrake'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Airbrake (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Airbrake' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Airbrake credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Airbrake'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "AlertOps",
    "descPt": "Roteamento de alertas multi-equipa.",
    "descEn": "Multi-team alert routing.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para AlertOps no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'AlertOps' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ALERTOPS_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (AlertOps) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'AlertOps'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for AlertOps on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'AlertOps' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ALERTOPS_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (AlertOps) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'AlertOps'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para AlertOps (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'AlertOps' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de AlertOps (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'AlertOps'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for AlertOps (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'AlertOps' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with AlertOps credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'AlertOps'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "Apache HTTPD",
    "descPt": "Servidor web Apache.",
    "descEn": "Apache web server.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Apache HTTPD no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Apache HTTPD' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$APACHE_HTTPD_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Apache HTTPD) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Apache HTTPD'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Apache HTTPD on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Apache HTTPD' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$APACHE_HTTPD_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Apache HTTPD) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Apache HTTPD'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Apache HTTPD (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Apache HTTPD' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Apache HTTPD (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Apache HTTPD'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Apache HTTPD (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Apache HTTPD' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Apache HTTPD credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Apache HTTPD'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "AppDynamics",
    "descPt": "APM empresarial Cisco.",
    "descEn": "Cisco enterprise APM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para AppDynamics no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'AppDynamics' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$APPDYNAMICS_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (AppDynamics) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'AppDynamics'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for AppDynamics on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'AppDynamics' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$APPDYNAMICS_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (AppDynamics) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'AppDynamics'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para AppDynamics (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'AppDynamics' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de AppDynamics (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'AppDynamics'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for AppDynamics (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'AppDynamics' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with AppDynamics credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'AppDynamics'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Atera",
    "descPt": "RMM + helpdesk para MSP.",
    "descEn": "RMM + MSP helpdesk.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Atera no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Atera' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ATERA_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Atera) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Atera'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Atera on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Atera' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ATERA_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Atera) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Atera'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Atera (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Atera' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Atera (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Atera'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Atera (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Atera' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Atera credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Atera'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Autotask PSA",
    "descPt": "PSA Datto/Kaseya.",
    "descEn": "Datto/Kaseya PSA.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Autotask PSA no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Autotask PSA' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$AUTOTASK_PSA_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Autotask PSA) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Autotask PSA'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Autotask PSA on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Autotask PSA' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$AUTOTASK_PSA_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Autotask PSA) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Autotask PSA'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Autotask PSA (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Autotask PSA' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Autotask PSA (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Autotask PSA'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Autotask PSA (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Autotask PSA' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Autotask PSA credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Autotask PSA'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Auvik",
    "descPt": "Monitorização cloud-based para MSP.",
    "descEn": "Cloud-based MSP monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Auvik no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Auvik' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$AUVIK_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Auvik) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Auvik'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Auvik on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Auvik' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$AUVIK_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Auvik) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Auvik'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Auvik (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Auvik' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Auvik (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Auvik'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Auvik (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Auvik' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Auvik credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Auvik'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "DevOps/SCM",
    "name": "Azure DevOps",
    "descPt": "ALM Azure DevOps.",
    "descEn": "Azure DevOps ALM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Azure DevOps no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Azure DevOps' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$AZURE_DEVOPS_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Azure DevOps) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Azure DevOps'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Azure DevOps on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Azure DevOps' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$AZURE_DEVOPS_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Azure DevOps) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Azure DevOps'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Azure DevOps (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Azure DevOps' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Azure DevOps (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Azure DevOps'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Azure DevOps (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Azure DevOps' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Azure DevOps credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Azure DevOps'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Backup",
    "name": "Bacula",
    "descPt": "Backup empresarial open-source.",
    "descEn": "Open-source enterprise backup.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Bacula no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Bacula' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$BACULA_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Bacula) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Bacula'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Bacula on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Bacula' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$BACULA_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Bacula) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Bacula'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Bacula (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Bacula' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Bacula (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Bacula'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Bacula (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Bacula' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Bacula credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Bacula'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Backup",
    "name": "Bareos",
    "descPt": "Fork do Bacula.",
    "descEn": "Bacula fork.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Bareos no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Bareos' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$BAREOS_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Bareos) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Bareos'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Bareos on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Bareos' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$BAREOS_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Bareos) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Bareos'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Bareos (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Bareos' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Bareos (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Bareos'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Bareos (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Bareos' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Bareos credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Bareos'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Bugsnag",
    "descPt": "Erros em apps web/mobile.",
    "descEn": "Web/mobile app errors.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Bugsnag no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Bugsnag' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$BUGSNAG_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Bugsnag) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Bugsnag'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Bugsnag on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Bugsnag' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$BUGSNAG_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Bugsnag) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Bugsnag'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Bugsnag (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Bugsnag' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Bugsnag (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Bugsnag'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Bugsnag (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Bugsnag' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Bugsnag credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Bugsnag'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Cacti",
    "descPt": "Gráficos RRD/SNMP.",
    "descEn": "RRD/SNMP graphing.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Cacti no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Cacti' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CACTI_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Cacti) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Cacti'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Cacti on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Cacti' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CACTI_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Cacti) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Cacti'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Cacti (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Cacti' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Cacti (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Cacti'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Cacti (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Cacti' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Cacti credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Cacti'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "Caddy",
    "descPt": "Servidor web com TLS auto.",
    "descEn": "Auto-TLS web server.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Caddy no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Caddy' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CADDY_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Caddy) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Caddy'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Caddy on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Caddy' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CADDY_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Caddy) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Caddy'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Caddy (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Caddy' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Caddy (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Caddy'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Caddy (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Caddy' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Caddy credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Caddy'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Centreon",
    "descPt": "Monitor empresarial.",
    "descEn": "Enterprise monitor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Centreon no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Centreon' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CENTREON_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Centreon) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Centreon'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Centreon on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Centreon' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CENTREON_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Centreon) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Centreon'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Centreon (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Centreon' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Centreon (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Centreon'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Centreon (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Centreon' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Centreon credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Centreon'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Storage/NAS",
    "name": "Ceph",
    "descPt": "Object/block/file storage.",
    "descEn": "Object/block/file storage.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Ceph no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Ceph' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CEPH_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Ceph) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Ceph'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Ceph on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Ceph' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CEPH_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Ceph) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Ceph'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Ceph (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Ceph' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Ceph (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Ceph'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Ceph (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Ceph' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Ceph credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Ceph'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "Check Point Quantum",
    "descPt": "Firewalls Check Point.",
    "descEn": "Check Point firewalls.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Check Point Quantum no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Check Point Quantum' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CHECK_POINT_QUANTUM_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Check Point Quantum) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Check Point Quantum'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Check Point Quantum on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Check Point Quantum' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CHECK_POINT_QUANTUM_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Check Point Quantum) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Check Point Quantum'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Check Point Quantum (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Check Point Quantum' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Check Point Quantum (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Check Point Quantum'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Check Point Quantum (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Check Point Quantum' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Check Point Quantum credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Check Point Quantum'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Cherwell",
    "descPt": "ITSM low-code.",
    "descEn": "Low-code ITSM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Cherwell no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Cherwell' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CHERWELL_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Cherwell) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Cherwell'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Cherwell on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Cherwell' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CHERWELL_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Cherwell) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Cherwell'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Cherwell (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Cherwell' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Cherwell (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Cherwell'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Cherwell (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Cherwell' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Cherwell credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Cherwell'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "ClickHouse",
    "descPt": "OLAP colunar.",
    "descEn": "Columnar OLAP.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para ClickHouse no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'ClickHouse' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CLICKHOUSE_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (ClickHouse) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'ClickHouse'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for ClickHouse on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'ClickHouse' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CLICKHOUSE_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (ClickHouse) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'ClickHouse'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para ClickHouse (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'ClickHouse' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de ClickHouse (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'ClickHouse'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for ClickHouse (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'ClickHouse' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with ClickHouse credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'ClickHouse'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Produtividade",
    "name": "ClickUp",
    "descPt": "Gestão de projetos all-in-one.",
    "descEn": "All-in-one PM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para ClickUp no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'ClickUp' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CLICKUP_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (ClickUp) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'ClickUp'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for ClickUp on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'ClickUp' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CLICKUP_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (ClickUp) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'ClickUp'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para ClickUp (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'ClickUp' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de ClickUp (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'ClickUp'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for ClickUp (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'ClickUp' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with ClickUp credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'ClickUp'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "ConnectWise Manage",
    "descPt": "PSA para MSP.",
    "descEn": "MSP PSA.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para ConnectWise Manage no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'ConnectWise Manage' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CONNECTWISE_MANAGE_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (ConnectWise Manage) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'ConnectWise Manage'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for ConnectWise Manage on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'ConnectWise Manage' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CONNECTWISE_MANAGE_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (ConnectWise Manage) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'ConnectWise Manage'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para ConnectWise Manage (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'ConnectWise Manage' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de ConnectWise Manage (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'ConnectWise Manage'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for ConnectWise Manage (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'ConnectWise Manage' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with ConnectWise Manage credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'ConnectWise Manage'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Cronitor",
    "descPt": "Cron & uptime monitor.",
    "descEn": "Cron & uptime monitor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Cronitor no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Cronitor' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$CRONITOR_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Cronitor) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Cronitor'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Cronitor on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Cronitor' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$CRONITOR_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Cronitor) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Cronitor'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Cronitor (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Cronitor' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Cronitor (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Cronitor'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Cronitor (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Cronitor' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Cronitor credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Cronitor'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Datadog Cloud SIEM",
    "descPt": "SIEM no Datadog.",
    "descEn": "Datadog SIEM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Datadog Cloud SIEM no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Datadog Cloud SIEM' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$DATADOG_CLOUD_SIEM_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Datadog Cloud SIEM) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Datadog Cloud SIEM'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Datadog Cloud SIEM on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Datadog Cloud SIEM' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$DATADOG_CLOUD_SIEM_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Datadog Cloud SIEM) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Datadog Cloud SIEM'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Datadog Cloud SIEM (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Datadog Cloud SIEM' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Datadog Cloud SIEM (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Datadog Cloud SIEM'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Datadog Cloud SIEM (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Datadog Cloud SIEM' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Datadog Cloud SIEM credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Datadog Cloud SIEM'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "Device42",
    "descPt": "CMDB e dependências.",
    "descEn": "CMDB & dependencies.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Device42 no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Device42' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$DEVICE42_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Device42) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Device42'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Device42 on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Device42' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$DEVICE42_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Device42) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Device42'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Device42 (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Device42' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Device42 (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Device42'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Device42 (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Device42' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Device42 credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Device42'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Domotz",
    "descPt": "Monitor remoto de redes.",
    "descEn": "Remote network monitor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Domotz no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Domotz' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$DOMOTZ_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Domotz) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Domotz'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Domotz on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Domotz' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$DOMOTZ_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Domotz) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Domotz'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Domotz (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Domotz' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Domotz (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Domotz'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Domotz (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Domotz' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Domotz credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Domotz'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Backup",
    "name": "Duplicati",
    "descPt": "Backup cloud encriptado.",
    "descEn": "Encrypted cloud backup.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Duplicati no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Duplicati' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$DUPLICATI_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Duplicati) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Duplicati'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Duplicati on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Duplicati' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$DUPLICATI_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Duplicati) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Duplicati'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Duplicati (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Duplicati' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Duplicati (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Duplicati'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Duplicati (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Duplicati' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Duplicati credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Duplicati'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Dynatrace",
    "descPt": "APM com Davis AI.",
    "descEn": "Davis AI APM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Dynatrace no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Dynatrace' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$DYNATRACE_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Dynatrace) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Dynatrace'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Dynatrace on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Dynatrace' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$DYNATRACE_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Dynatrace) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Dynatrace'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Dynatrace (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Dynatrace' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Dynatrace (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Dynatrace'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Dynatrace (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Dynatrace' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Dynatrace credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Dynatrace'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "EasyVista",
    "descPt": "ITSM modular europeu.",
    "descEn": "European modular ITSM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para EasyVista no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'EasyVista' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$EASYVISTA_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (EasyVista) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'EasyVista'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for EasyVista on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'EasyVista' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$EASYVISTA_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (EasyVista) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'EasyVista'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para EasyVista (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'EasyVista' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de EasyVista (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'EasyVista'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for EasyVista (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'EasyVista' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with EasyVista credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'EasyVista'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Elastic APM",
    "descPt": "APM no stack Elastic.",
    "descEn": "Elastic stack APM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Elastic APM no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Elastic APM' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ELASTIC_APM_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Elastic APM) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Elastic APM'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Elastic APM on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Elastic APM' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ELASTIC_APM_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Elastic APM) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Elastic APM'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Elastic APM (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Elastic APM' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Elastic APM (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Elastic APM'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Elastic APM (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Elastic APM' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Elastic APM credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Elastic APM'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Element (Matrix)",
    "descPt": "Notificações em rooms Matrix.",
    "descEn": "Matrix room notifications.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Element (Matrix) no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Element (Matrix)' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ELEMENT_MATRIX_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Element (Matrix)) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Element (Matrix)'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Element (Matrix) on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Element (Matrix)' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ELEMENT_MATRIX_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Element (Matrix)) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Element (Matrix)'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Element (Matrix) (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Element (Matrix)' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Element (Matrix) (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Element (Matrix)'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Element (Matrix) (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Element (Matrix)' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Element (Matrix) credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Element (Matrix)'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "FireHydrant",
    "descPt": "Gestão de incidentes e on-call.",
    "descEn": "Incident management & on-call.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para FireHydrant no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'FireHydrant' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$FIREHYDRANT_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (FireHydrant) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'FireHydrant'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for FireHydrant on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'FireHydrant' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$FIREHYDRANT_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (FireHydrant) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'FireHydrant'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para FireHydrant (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'FireHydrant' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de FireHydrant (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'FireHydrant'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for FireHydrant (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'FireHydrant' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with FireHydrant credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'FireHydrant'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Fluent Bit",
    "descPt": "Log forwarder leve.",
    "descEn": "Lightweight log forwarder.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Fluent Bit no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Fluent Bit' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$FLUENT_BIT_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Fluent Bit) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Fluent Bit'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Fluent Bit on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Fluent Bit' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$FLUENT_BIT_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Fluent Bit) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Fluent Bit'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Fluent Bit (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Fluent Bit' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Fluent Bit (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Fluent Bit'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Fluent Bit (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Fluent Bit' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Fluent Bit credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Fluent Bit'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Fluentd",
    "descPt": "Unified logging layer.",
    "descEn": "Unified logging layer.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Fluentd no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Fluentd' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$FLUENTD_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Fluentd) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Fluentd'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Fluentd on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Fluentd' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$FLUENTD_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Fluentd) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Fluentd'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Fluentd (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Fluentd' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Fluentd (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Fluentd'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Fluentd (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Fluentd' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Fluentd credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Fluentd'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Front",
    "descPt": "Caixa partilhada e atribuição.",
    "descEn": "Shared inbox & assignment.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Front no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Front' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$FRONT_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Front) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Front'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Front on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Front' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$FRONT_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Front) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Front'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Front (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Front' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Front (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Front'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Front (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Front' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Front credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Front'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Graylog Operations",
    "descPt": "Plataforma de logs comercial.",
    "descEn": "Commercial log platform.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Graylog Operations no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Graylog Operations' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$GRAYLOG_OPERATIONS_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Graylog Operations) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Graylog Operations'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Graylog Operations on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Graylog Operations' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$GRAYLOG_OPERATIONS_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Graylog Operations) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Graylog Operations'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Graylog Operations (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Graylog Operations' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Graylog Operations (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Graylog Operations'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Graylog Operations (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Graylog Operations' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Graylog Operations credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Graylog Operations'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "HappyFox",
    "descPt": "Suporte ao cliente e tickets.",
    "descEn": "Customer support & tickets.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para HappyFox no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'HappyFox' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$HAPPYFOX_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (HappyFox) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'HappyFox'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for HappyFox on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'HappyFox' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$HAPPYFOX_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (HappyFox) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'HappyFox'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para HappyFox (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'HappyFox' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de HappyFox (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'HappyFox'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for HappyFox (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'HappyFox' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with HappyFox credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'HappyFox'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Healthchecks.io",
    "descPt": "Cron job monitoring.",
    "descEn": "Cron job monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Healthchecks.io no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Healthchecks.io' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$HEALTHCHECKS_IO_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Healthchecks.io) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Healthchecks.io'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Healthchecks.io on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Healthchecks.io' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$HEALTHCHECKS_IO_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Healthchecks.io) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Healthchecks.io'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Healthchecks.io (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Healthchecks.io' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Healthchecks.io (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Healthchecks.io'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Healthchecks.io (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Healthchecks.io' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Healthchecks.io credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Healthchecks.io'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Help Scout",
    "descPt": "Suporte por e-mail e chat.",
    "descEn": "Email & chat support.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Help Scout no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Help Scout' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$HELP_SCOUT_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Help Scout) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Help Scout'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Help Scout on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Help Scout' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$HELP_SCOUT_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Help Scout) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Help Scout'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Help Scout (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Help Scout' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Help Scout (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Help Scout'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Help Scout (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Help Scout' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Help Scout credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Help Scout'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Hiver",
    "descPt": "Helpdesk dentro do Gmail.",
    "descEn": "Gmail-native helpdesk.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Hiver no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Hiver' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$HIVER_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Hiver) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Hiver'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Hiver on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Hiver' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$HIVER_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Hiver) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Hiver'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Hiver (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Hiver' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Hiver (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Hiver'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Hiver (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Hiver' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Hiver credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Hiver'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Honeycomb",
    "descPt": "Observabilidade events-based.",
    "descEn": "Event-based observability.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Honeycomb no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Honeycomb' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$HONEYCOMB_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Honeycomb) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Honeycomb'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Honeycomb on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Honeycomb' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$HONEYCOMB_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Honeycomb) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Honeycomb'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Honeycomb (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Honeycomb' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Honeycomb (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Honeycomb'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Honeycomb (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Honeycomb' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Honeycomb credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Honeycomb'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Status page",
    "name": "Hund",
    "descPt": "Status page corporativa.",
    "descEn": "Corporate status page.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Hund no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Hund' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$HUND_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Hund) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Hund'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Hund on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Hund' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$HUND_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Hund) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Hund'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Hund (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Hund' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Hund (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Hund'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Hund (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Hund' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Hund credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Hund'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "i-doit",
    "descPt": "CMDB modular.",
    "descEn": "Modular CMDB.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para i-doit no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'i-doit' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$I_DOIT_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (i-doit) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'i-doit'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for i-doit on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'i-doit' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$I_DOIT_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (i-doit) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'i-doit'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para i-doit (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'i-doit' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de i-doit (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'i-doit'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for i-doit (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'i-doit' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with i-doit credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'i-doit'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "incident.io",
    "descPt": "Coordenação de incidentes em Slack.",
    "descEn": "Slack-native incident coordination.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para incident.io no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'incident.io' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$INCIDENT_IO_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (incident.io) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'incident.io'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for incident.io on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'incident.io' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$INCIDENT_IO_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (incident.io) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'incident.io'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para incident.io (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'incident.io' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de incident.io (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'incident.io'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for incident.io (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'incident.io' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with incident.io credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'incident.io'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Instana",
    "descPt": "APM IBM.",
    "descEn": "IBM APM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Instana no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Instana' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$INSTANA_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Instana) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Instana'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Instana on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Instana' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$INSTANA_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Instana) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Instana'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Instana (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Instana' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Instana (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Instana'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Instana (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Instana' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Instana credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Instana'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Status page",
    "name": "Instatus",
    "descPt": "Status page pública.",
    "descEn": "Public status page.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Instatus no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Instatus' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$INSTATUS_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Instatus) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Instatus'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Instatus on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Instatus' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$INSTATUS_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Instatus) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Instatus'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Instatus (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Instatus' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Instatus (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Instatus'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Instatus (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Instatus' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Instatus credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Instatus'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "IRC (irssi/ZNC)",
    "descPt": "Notificações em canais IRC.",
    "descEn": "IRC channel notifications.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para IRC (irssi/ZNC) no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'IRC (irssi/ZNC)' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$IRC_IRSSI_ZNC_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (IRC (irssi/ZNC)) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'IRC (irssi/ZNC)'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for IRC (irssi/ZNC) on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'IRC (irssi/ZNC)' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$IRC_IRSSI_ZNC_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (IRC (irssi/ZNC)) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'IRC (irssi/ZNC)'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para IRC (irssi/ZNC) (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'IRC (irssi/ZNC)' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de IRC (irssi/ZNC) (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'IRC (irssi/ZNC)'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for IRC (irssi/ZNC) (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'IRC (irssi/ZNC)' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with IRC (irssi/ZNC) credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'IRC (irssi/ZNC)'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Ivanti Neurons ITSM",
    "descPt": "ITSM com automação Neurons.",
    "descEn": "Neurons-powered ITSM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Ivanti Neurons ITSM no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Ivanti Neurons ITSM' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$IVANTI_NEURONS_ITSM_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Ivanti Neurons ITSM) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Ivanti Neurons ITSM'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Ivanti Neurons ITSM on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Ivanti Neurons ITSM' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$IVANTI_NEURONS_ITSM_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Ivanti Neurons ITSM) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Ivanti Neurons ITSM'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Ivanti Neurons ITSM (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Ivanti Neurons ITSM' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Ivanti Neurons ITSM (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Ivanti Neurons ITSM'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Ivanti Neurons ITSM (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Ivanti Neurons ITSM' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Ivanti Neurons ITSM credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Ivanti Neurons ITSM'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Jitbit Helpdesk",
    "descPt": "Tickets e SLA empresariais.",
    "descEn": "Enterprise tickets & SLA.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Jitbit Helpdesk no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Jitbit Helpdesk' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$JITBIT_HELPDESK_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Jitbit Helpdesk) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Jitbit Helpdesk'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Jitbit Helpdesk on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Jitbit Helpdesk' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$JITBIT_HELPDESK_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Jitbit Helpdesk) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Jitbit Helpdesk'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Jitbit Helpdesk (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Jitbit Helpdesk' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Jitbit Helpdesk (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Jitbit Helpdesk'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Jitbit Helpdesk (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Jitbit Helpdesk' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Jitbit Helpdesk credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Jitbit Helpdesk'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Kayako",
    "descPt": "Helpdesk multicanal.",
    "descEn": "Multi-channel helpdesk.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Kayako no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Kayako' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$KAYAKO_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Kayako) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Kayako'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Kayako on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Kayako' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$KAYAKO_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Kayako) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Kayako'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Kayako (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Kayako' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Kayako (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Kayako'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Kayako (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Kayako' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Kayako credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Kayako'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Virtualização",
    "name": "KVM/libvirt",
    "descPt": "Virtualização Linux.",
    "descEn": "Linux virtualization.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para KVM/libvirt no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'KVM/libvirt' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$KVM_LIBVIRT_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (KVM/libvirt) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'KVM/libvirt'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for KVM/libvirt on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'KVM/libvirt' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$KVM_LIBVIRT_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (KVM/libvirt) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'KVM/libvirt'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para KVM/libvirt (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'KVM/libvirt' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de KVM/libvirt (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'KVM/libvirt'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for KVM/libvirt (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'KVM/libvirt' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with KVM/libvirt credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'KVM/libvirt'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "Lansweeper",
    "descPt": "Descoberta e inventário IT.",
    "descEn": "IT discovery & inventory.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Lansweeper no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Lansweeper' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$LANSWEEPER_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Lansweeper) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Lansweeper'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Lansweeper on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Lansweeper' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$LANSWEEPER_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Lansweeper) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Lansweeper'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Lansweeper (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Lansweeper' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Lansweeper (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Lansweeper'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Lansweeper (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Lansweeper' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Lansweeper credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Lansweeper'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "LibreNMS",
    "descPt": "Monitorização de rede SNMP.",
    "descEn": "SNMP network monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para LibreNMS no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'LibreNMS' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$LIBRENMS_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (LibreNMS) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'LibreNMS'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for LibreNMS on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'LibreNMS' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$LIBRENMS_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (LibreNMS) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'LibreNMS'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para LibreNMS (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'LibreNMS' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de LibreNMS (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'LibreNMS'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for LibreNMS (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'LibreNMS' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with LibreNMS credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'LibreNMS'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Lightstep",
    "descPt": "Observabilidade distribuída.",
    "descEn": "Distributed observability.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Lightstep no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Lightstep' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$LIGHTSTEP_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Lightstep) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Lightstep'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Lightstep on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Lightstep' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$LIGHTSTEP_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Lightstep) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Lightstep'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Lightstep (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Lightstep' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Lightstep (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Lightstep'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Lightstep (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Lightstep' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Lightstep credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Lightstep'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Cloud",
    "name": "Linode (Akamai)",
    "descPt": "Cloud Akamai/Linode.",
    "descEn": "Akamai/Linode cloud.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Linode (Akamai) no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Linode (Akamai)' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$LINODE_AKAMAI_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Linode (Akamai)) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Linode (Akamai)'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Linode (Akamai) on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Linode (Akamai)' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$LINODE_AKAMAI_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Linode (Akamai)) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Linode (Akamai)'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Linode (Akamai) (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Linode (Akamai)' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Linode (Akamai) (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Linode (Akamai)'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Linode (Akamai) (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Linode (Akamai)' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Linode (Akamai) credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Linode (Akamai)'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "LogRhythm",
    "descPt": "SIEM empresarial.",
    "descEn": "Enterprise SIEM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para LogRhythm no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'LogRhythm' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$LOGRHYTHM_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (LogRhythm) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'LogRhythm'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for LogRhythm on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'LogRhythm' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$LOGRHYTHM_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (LogRhythm) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'LogRhythm'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para LogRhythm (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'LogRhythm' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de LogRhythm (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'LogRhythm'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for LogRhythm (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'LogRhythm' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with LogRhythm credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'LogRhythm'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Logstash",
    "descPt": "Pipeline ETL Elastic.",
    "descEn": "Elastic ETL pipeline.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Logstash no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Logstash' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$LOGSTASH_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Logstash) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Logstash'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Logstash on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Logstash' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$LOGSTASH_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Logstash) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Logstash'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Logstash (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Logstash' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Logstash (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Logstash'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Logstash (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Logstash' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Logstash credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Logstash'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "ManageEngine OpManager",
    "descPt": "Monitor de redes/servidores.",
    "descEn": "Network/server monitor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para ManageEngine OpManager no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'ManageEngine OpManager' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MANAGEENGINE_OPMANAGER_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (ManageEngine OpManager) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'ManageEngine OpManager'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for ManageEngine OpManager on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'ManageEngine OpManager' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MANAGEENGINE_OPMANAGER_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (ManageEngine OpManager) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'ManageEngine OpManager'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para ManageEngine OpManager (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'ManageEngine OpManager' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de ManageEngine OpManager (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'ManageEngine OpManager'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for ManageEngine OpManager (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'ManageEngine OpManager' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with ManageEngine OpManager credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'ManageEngine OpManager'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "MariaDB",
    "descPt": "RDBMS open-source.",
    "descEn": "Open-source RDBMS.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para MariaDB no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'MariaDB' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MARIADB_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (MariaDB) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'MariaDB'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for MariaDB on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'MariaDB' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MARIADB_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (MariaDB) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'MariaDB'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para MariaDB (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'MariaDB' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de MariaDB (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'MariaDB'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for MariaDB (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'MariaDB' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with MariaDB credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'MariaDB'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Microsoft Sentinel",
    "descPt": "Cloud SIEM Azure.",
    "descEn": "Azure cloud SIEM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Microsoft Sentinel no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Microsoft Sentinel' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MICROSOFT_SENTINEL_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Microsoft Sentinel) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Microsoft Sentinel'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Microsoft Sentinel on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Microsoft Sentinel' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MICROSOFT_SENTINEL_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Microsoft Sentinel) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Microsoft Sentinel'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Microsoft Sentinel (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Microsoft Sentinel' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Microsoft Sentinel (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Microsoft Sentinel'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Microsoft Sentinel (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Microsoft Sentinel' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Microsoft Sentinel credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Microsoft Sentinel'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "Microsoft SQL Server",
    "descPt": "RDBMS Microsoft.",
    "descEn": "Microsoft RDBMS.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Microsoft SQL Server no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Microsoft SQL Server' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MICROSOFT_SQL_SERVER_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Microsoft SQL Server) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Microsoft SQL Server'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Microsoft SQL Server on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Microsoft SQL Server' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MICROSOFT_SQL_SERVER_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Microsoft SQL Server) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Microsoft SQL Server'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Microsoft SQL Server (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Microsoft SQL Server' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Microsoft SQL Server (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Microsoft SQL Server'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Microsoft SQL Server (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Microsoft SQL Server' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Microsoft SQL Server credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Microsoft SQL Server'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Storage/NAS",
    "name": "MinIO",
    "descPt": "Object storage S3-compat.",
    "descEn": "S3-compatible object storage.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para MinIO no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'MinIO' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MINIO_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (MinIO) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'MinIO'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for MinIO on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'MinIO' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MINIO_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (MinIO) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'MinIO'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para MinIO (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'MinIO' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de MinIO (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'MinIO'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for MinIO (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'MinIO' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with MinIO credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'MinIO'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "MongoDB",
    "descPt": "NoSQL document store.",
    "descEn": "NoSQL document store.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para MongoDB no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'MongoDB' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$MONGODB_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (MongoDB) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'MongoDB'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for MongoDB on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'MongoDB' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$MONGODB_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (MongoDB) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'MongoDB'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para MongoDB (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'MongoDB' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de MongoDB (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'MongoDB'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for MongoDB (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'MongoDB' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with MongoDB credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'MongoDB'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "NetBox",
    "descPt": "DCIM e IPAM.",
    "descEn": "DCIM & IPAM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para NetBox no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'NetBox' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$NETBOX_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (NetBox) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'NetBox'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for NetBox on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'NetBox' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$NETBOX_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (NetBox) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'NetBox'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para NetBox (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'NetBox' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de NetBox (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'NetBox'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for NetBox (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'NetBox' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with NetBox credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'NetBox'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "NinjaOne",
    "descPt": "RMM e ticketing.",
    "descEn": "RMM & ticketing.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para NinjaOne no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'NinjaOne' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$NINJAONE_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (NinjaOne) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'NinjaOne'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for NinjaOne on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'NinjaOne' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$NINJAONE_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (NinjaOne) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'NinjaOne'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para NinjaOne (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'NinjaOne' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de NinjaOne (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'NinjaOne'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for NinjaOne (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'NinjaOne' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with NinjaOne credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'NinjaOne'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Observium",
    "descPt": "Monitor de rede SNMP.",
    "descEn": "SNMP network monitor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Observium no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Observium' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$OBSERVIUM_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Observium) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Observium'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Observium on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Observium' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$OBSERVIUM_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Observium) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Observium'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Observium (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Observium' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Observium (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Observium'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Observium (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Observium' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Observium credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Observium'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "OCS Inventory NG",
    "descPt": "Inventário open-source.",
    "descEn": "Open-source inventory.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para OCS Inventory NG no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'OCS Inventory NG' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$OCS_INVENTORY_NG_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (OCS Inventory NG) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'OCS Inventory NG'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for OCS Inventory NG on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'OCS Inventory NG' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$OCS_INVENTORY_NG_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (OCS Inventory NG) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'OCS Inventory NG'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para OCS Inventory NG (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'OCS Inventory NG' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de OCS Inventory NG (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'OCS Inventory NG'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for OCS Inventory NG (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'OCS Inventory NG' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with OCS Inventory NG credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'OCS Inventory NG'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "OpenNMS",
    "descPt": "Monitor empresarial open-source.",
    "descEn": "Open-source enterprise monitor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para OpenNMS no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'OpenNMS' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$OPENNMS_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (OpenNMS) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'OpenNMS'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for OpenNMS on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'OpenNMS' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$OPENNMS_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (OpenNMS) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'OpenNMS'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para OpenNMS (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'OpenNMS' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de OpenNMS (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'OpenNMS'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for OpenNMS (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'OpenNMS' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with OpenNMS credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'OpenNMS'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "OPNsense",
    "descPt": "Firewall open-source.",
    "descEn": "Open-source firewall.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para OPNsense no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'OPNsense' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$OPNSENSE_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (OPNsense) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'OPNsense'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for OPNsense on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'OPNsense' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$OPNSENSE_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (OPNsense) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'OPNsense'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para OPNsense (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'OPNsense' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de OPNsense (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'OPNsense'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for OPNsense (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'OPNsense' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with OPNsense credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'OPNsense'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "Oracle Database",
    "descPt": "RDBMS Oracle.",
    "descEn": "Oracle RDBMS.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Oracle Database no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Oracle Database' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ORACLE_DATABASE_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Oracle Database) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Oracle Database'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Oracle Database on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Oracle Database' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ORACLE_DATABASE_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Oracle Database) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Oracle Database'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Oracle Database (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Oracle Database' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Oracle Database (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Oracle Database'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Oracle Database (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Oracle Database' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Oracle Database credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Oracle Database'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Pandora FMS",
    "descPt": "Monitor flexível.",
    "descEn": "Flexible monitor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Pandora FMS no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Pandora FMS' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$PANDORA_FMS_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Pandora FMS) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Pandora FMS'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Pandora FMS on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Pandora FMS' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$PANDORA_FMS_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Pandora FMS) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Pandora FMS'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Pandora FMS (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Pandora FMS' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Pandora FMS (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Pandora FMS'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Pandora FMS (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Pandora FMS' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Pandora FMS credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Pandora FMS'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "CRM",
    "name": "Pipedrive",
    "descPt": "CRM de vendas PME.",
    "descEn": "SMB sales CRM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Pipedrive no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Pipedrive' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$PIPEDRIVE_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Pipedrive) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Pipedrive'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Pipedrive on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Pipedrive' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$PIPEDRIVE_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Pipedrive) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Pipedrive'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Pipedrive (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Pipedrive' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Pipedrive (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Pipedrive'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Pipedrive (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Pipedrive' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Pipedrive credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Pipedrive'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Inventário/CMDB",
    "name": "Ralph",
    "descPt": "DCIM e gestão de ativos.",
    "descEn": "DCIM & asset management.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Ralph no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Ralph' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$RALPH_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Ralph) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Ralph'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Ralph on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Ralph' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$RALPH_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Ralph) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Ralph'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Ralph (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Ralph' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Ralph (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Ralph'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Ralph (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Ralph' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Ralph credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Ralph'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Raygun",
    "descPt": "APM e crash reporting.",
    "descEn": "APM & crash reporting.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Raygun no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Raygun' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$RAYGUN_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Raygun) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Raygun'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Raygun on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Raygun' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$RAYGUN_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Raygun) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Raygun'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Raygun (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Raygun' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Raygun (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Raygun'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Raygun (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Raygun' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Raygun credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Raygun'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Bases de dados",
    "name": "Redis",
    "descPt": "Cache in-memory.",
    "descEn": "In-memory cache.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Redis no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Redis' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$REDIS_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Redis) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Redis'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Redis on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Redis' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$REDIS_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Redis) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Redis'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Redis (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Redis' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Redis (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Redis'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Redis (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Redis' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Redis credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Redis'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Backup",
    "name": "Restic",
    "descPt": "Backup encriptado moderno.",
    "descEn": "Modern encrypted backup.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Restic no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Restic' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$RESTIC_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Restic) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Restic'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Restic on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Restic' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$RESTIC_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Restic) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Restic'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Restic (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Restic' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Restic (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Restic'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Restic (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Restic' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Restic credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Restic'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "APM/Erros",
    "name": "Rollbar",
    "descPt": "Tracking de erros aplicacionais.",
    "descEn": "Application error tracking.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Rollbar no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Rollbar' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ROLLBAR_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Rollbar) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Rollbar'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Rollbar on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Rollbar' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ROLLBAR_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Rollbar) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Rollbar'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Rollbar (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Rollbar' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Rollbar (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Rollbar'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Rollbar (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Rollbar' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Rollbar credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Rollbar'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "Rootly",
    "descPt": "Resposta a incidentes automatizada.",
    "descEn": "Automated incident response.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Rootly no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Rootly' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ROOTLY_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Rootly) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Rootly'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Rootly on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Rootly' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ROOTLY_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Rootly) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Rootly'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Rootly (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Rootly' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Rootly (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Rootly'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Rootly (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Rootly' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Rootly credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Rootly'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Securonix",
    "descPt": "Cloud SIEM/UEBA.",
    "descEn": "Cloud SIEM/UEBA.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Securonix no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Securonix' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SECURONIX_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Securonix) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Securonix'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Securonix on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Securonix' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SECURONIX_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Securonix) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Securonix'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Securonix (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Securonix' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Securonix (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Securonix'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Securonix (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Securonix' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Securonix credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Securonix'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Sensu Go",
    "descPt": "Event-driven monitoring.",
    "descEn": "Event-driven monitoring.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Sensu Go no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Sensu Go' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SENSU_GO_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Sensu Go) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Sensu Go'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Sensu Go on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Sensu Go' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SENSU_GO_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Sensu Go) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Sensu Go'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Sensu Go (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Sensu Go' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Sensu Go (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Sensu Go'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Sensu Go (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Sensu Go' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Sensu Go credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Sensu Go'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Site24x7",
    "descPt": "APM e infra cloud.",
    "descEn": "Cloud APM & infra.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Site24x7 no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Site24x7' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SITE24X7_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Site24x7) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Site24x7'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Site24x7 on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Site24x7' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SITE24X7_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Site24x7) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Site24x7'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Site24x7 (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Site24x7' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Site24x7 (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Site24x7'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Site24x7 (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Site24x7' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Site24x7 credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Site24x7'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "SolarWinds NPM",
    "descPt": "Network performance monitor.",
    "descEn": "Network performance monitor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para SolarWinds NPM no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'SolarWinds NPM' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SOLARWINDS_NPM_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (SolarWinds NPM) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'SolarWinds NPM'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for SolarWinds NPM on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'SolarWinds NPM' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SOLARWINDS_NPM_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (SolarWinds NPM) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'SolarWinds NPM'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para SolarWinds NPM (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'SolarWinds NPM' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de SolarWinds NPM (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'SolarWinds NPM'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for SolarWinds NPM (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'SolarWinds NPM' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with SolarWinds NPM credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'SolarWinds NPM'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "SonicWall",
    "descPt": "UTM SonicWall.",
    "descEn": "SonicWall UTM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para SonicWall no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'SonicWall' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SONICWALL_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (SonicWall) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'SonicWall'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for SonicWall on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'SonicWall' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SONICWALL_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (SonicWall) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'SonicWall'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para SonicWall (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'SonicWall' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de SonicWall (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'SonicWall'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for SonicWall (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'SonicWall' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with SonicWall credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'SonicWall'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "Spike.sh",
    "descPt": "Alerting on-call multicanal.",
    "descEn": "Multi-channel on-call alerting.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Spike.sh no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Spike.sh' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SPIKE_SH_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Spike.sh) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Spike.sh'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Spike.sh on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Spike.sh' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SPIKE_SH_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Spike.sh) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Spike.sh'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Spike.sh (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Spike.sh' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Spike.sh (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Spike.sh'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Spike.sh (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Spike.sh' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Spike.sh credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Spike.sh'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "Squid Proxy",
    "descPt": "Forward/cache proxy.",
    "descEn": "Forward/cache proxy.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Squid Proxy no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Squid Proxy' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SQUID_PROXY_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Squid Proxy) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Squid Proxy'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Squid Proxy on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Squid Proxy' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SQUID_PROXY_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Squid Proxy) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Squid Proxy'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Squid Proxy (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Squid Proxy' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Squid Proxy (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Squid Proxy'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Squid Proxy (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Squid Proxy' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Squid Proxy credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Squid Proxy'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Statping-ng",
    "descPt": "Status & uptime monitor.",
    "descEn": "Status & uptime monitor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Statping-ng no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Statping-ng' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$STATPING_NG_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Statping-ng) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Statping-ng'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Statping-ng on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Statping-ng' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$STATPING_NG_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Statping-ng) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Statping-ng'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Statping-ng (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Statping-ng' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Statping-ng (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Statping-ng'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Statping-ng (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Statping-ng' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Statping-ng credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Statping-ng'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Status page",
    "name": "StatusGator",
    "descPt": "Agregador de status pages.",
    "descEn": "Status page aggregator.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para StatusGator no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'StatusGator' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$STATUSGATOR_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (StatusGator) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'StatusGator'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for StatusGator on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'StatusGator' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$STATUSGATOR_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (StatusGator) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'StatusGator'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para StatusGator (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'StatusGator' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de StatusGator (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'StatusGator'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for StatusGator (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'StatusGator' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with StatusGator credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'StatusGator'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Sumo Logic",
    "descPt": "Cloud SIEM e logs.",
    "descEn": "Cloud SIEM & logs.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Sumo Logic no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Sumo Logic' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$SUMO_LOGIC_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Sumo Logic) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Sumo Logic'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Sumo Logic on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Sumo Logic' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$SUMO_LOGIC_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Sumo Logic) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Sumo Logic'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Sumo Logic (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Sumo Logic' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Sumo Logic (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Sumo Logic'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Sumo Logic (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Sumo Logic' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Sumo Logic credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Sumo Logic'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "DevOps/SCM",
    "name": "TeamCity",
    "descPt": "CI/CD JetBrains.",
    "descEn": "JetBrains CI/CD.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para TeamCity no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'TeamCity' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$TEAMCITY_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (TeamCity) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'TeamCity'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for TeamCity on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'TeamCity' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$TEAMCITY_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (TeamCity) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'TeamCity'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para TeamCity (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'TeamCity' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de TeamCity (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'TeamCity'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for TeamCity (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'TeamCity' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with TeamCity credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'TeamCity'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Threema Broadcast",
    "descPt": "Mensagens via API Threema.",
    "descEn": "Threema API messages.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Threema Broadcast no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Threema Broadcast' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$THREEMA_BROADCAST_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Threema Broadcast) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Threema Broadcast'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Threema Broadcast on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Threema Broadcast' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$THREEMA_BROADCAST_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Threema Broadcast) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Threema Broadcast'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Threema Broadcast (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Threema Broadcast' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Threema Broadcast (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Threema Broadcast'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Threema Broadcast (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Threema Broadcast' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Threema Broadcast credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Threema Broadcast'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "TOPdesk",
    "descPt": "ITSM/ESM com CMDB.",
    "descEn": "ITSM/ESM with CMDB.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para TOPdesk no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'TOPdesk' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$TOPDESK_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (TOPdesk) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'TOPdesk'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for TOPdesk on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'TOPdesk' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$TOPDESK_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (TOPdesk) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'TOPdesk'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para TOPdesk (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'TOPdesk' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de TOPdesk (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'TOPdesk'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for TOPdesk (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'TOPdesk' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with TOPdesk credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'TOPdesk'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Web/Proxy",
    "name": "Traefik",
    "descPt": "Reverse-proxy moderno.",
    "descEn": "Modern reverse-proxy.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Traefik no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Traefik' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$TRAEFIK_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Traefik) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Traefik'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Traefik on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Traefik' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$TRAEFIK_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Traefik) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Traefik'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Traefik (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Traefik' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Traefik (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Traefik'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Traefik (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Traefik' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Traefik credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Traefik'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Monitorização",
    "name": "Uptime Kuma",
    "descPt": "Self-hosted uptime monitor.",
    "descEn": "Self-hosted uptime monitor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Uptime Kuma no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Uptime Kuma' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$UPTIME_KUMA_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Uptime Kuma) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Uptime Kuma'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Uptime Kuma on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Uptime Kuma' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$UPTIME_KUMA_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Uptime Kuma) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Uptime Kuma'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Uptime Kuma (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Uptime Kuma' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Uptime Kuma (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Uptime Kuma'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Uptime Kuma (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Uptime Kuma' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Uptime Kuma credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Uptime Kuma'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "SIEM/Logs",
    "name": "Vector.dev",
    "descPt": "Pipeline de logs/metrics.",
    "descEn": "Logs/metrics pipeline.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Vector.dev no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Vector.dev' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$VECTOR_DEV_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Vector.dev) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Vector.dev'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Vector.dev on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Vector.dev' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$VECTOR_DEV_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Vector.dev) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Vector.dev'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Vector.dev (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Vector.dev' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Vector.dev (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Vector.dev'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Vector.dev (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Vector.dev' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Vector.dev credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Vector.dev'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "ITSM/Helpdesk",
    "name": "Vivantio",
    "descPt": "ITSM para PME e empresas.",
    "descEn": "SMB/Enterprise ITSM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Vivantio no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Vivantio' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$VIVANTIO_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Vivantio) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Vivantio'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Vivantio on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Vivantio' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$VIVANTIO_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Vivantio) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Vivantio'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Vivantio (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Vivantio' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Vivantio (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Vivantio'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Vivantio (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Vivantio' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Vivantio credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Vivantio'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Cloud",
    "name": "Vultr",
    "descPt": "Cloud Vultr.",
    "descEn": "Vultr cloud.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Vultr no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Vultr' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$VULTR_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Vultr) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Vultr'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Vultr on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Vultr' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$VULTR_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Vultr) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Vultr'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Vultr (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Vultr' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Vultr (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Vultr'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Vultr (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Vultr' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Vultr credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Vultr'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Firewall/Rede",
    "name": "WatchGuard Firebox",
    "descPt": "UTM WatchGuard.",
    "descEn": "WatchGuard UTM.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para WatchGuard Firebox no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'WatchGuard Firebox' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$WATCHGUARD_FIREBOX_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (WatchGuard Firebox) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'WatchGuard Firebox'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for WatchGuard Firebox on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'WatchGuard Firebox' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$WATCHGUARD_FIREBOX_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (WatchGuard Firebox) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'WatchGuard Firebox'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para WatchGuard Firebox (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'WatchGuard Firebox' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de WatchGuard Firebox (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'WatchGuard Firebox'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for WatchGuard Firebox (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'WatchGuard Firebox' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with WatchGuard Firebox credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'WatchGuard Firebox'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Wire",
    "descPt": "Mensagens encriptadas E2E.",
    "descEn": "End-to-end encrypted messages.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Wire no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Wire' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$WIRE_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Wire) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Wire'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Wire on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Wire' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$WIRE_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Wire) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Wire'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Wire (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Wire' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Wire (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Wire'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Wire (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Wire' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Wire credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Wire'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Workplace by Meta",
    "descPt": "Notificações em grupos Workplace.",
    "descEn": "Workplace group notifications.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Workplace by Meta no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Workplace by Meta' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$WORKPLACE_BY_META_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Workplace by Meta) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Workplace by Meta'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Workplace by Meta on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Workplace by Meta' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$WORKPLACE_BY_META_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Workplace by Meta) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Workplace by Meta'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Workplace by Meta (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Workplace by Meta' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Workplace by Meta (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Workplace by Meta'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Workplace by Meta (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Workplace by Meta' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Workplace by Meta credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Workplace by Meta'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Virtualização",
    "name": "XCP-ng",
    "descPt": "Hypervisor open-source XAPI.",
    "descEn": "Open-source XAPI hypervisor.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para XCP-ng no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'XCP-ng' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$XCP_NG_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (XCP-ng) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'XCP-ng'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for XCP-ng on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'XCP-ng' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$XCP_NG_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (XCP-ng) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'XCP-ng'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para XCP-ng (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'XCP-ng' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de XCP-ng (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'XCP-ng'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for XCP-ng (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'XCP-ng' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with XCP-ng credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'XCP-ng'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "On-call",
    "name": "Zenduty",
    "descPt": "Plataforma SRE de incidentes.",
    "descEn": "SRE incident platform.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Zenduty no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Zenduty' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ZENDUTY_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Zenduty) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Zenduty'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Zenduty on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Zenduty' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ZENDUTY_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Zenduty) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Zenduty'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Zenduty (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Zenduty' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Zenduty (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Zenduty'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Zenduty (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Zenduty' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Zenduty credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Zenduty'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  },
  {
    "category": "Mensageria",
    "name": "Zulip",
    "descPt": "Mensagens em streams/topics.",
    "descEn": "Streams/topics messaging.",
    "linuxPt": [
      "Instalar dependências/SDK necessárias para Zulip no servidor Zabbix (ex: pacotes via apt/yum, libs Python/CLI).",
      "Em Administration → Media types, criar (ou importar template oficial) de 'Zulip' definindo tipo Webhook/Script com os parâmetros (token, URL, canal, destinatário).",
      "Configurar variáveis sensíveis em Macros globais (ex: {$ZULIP_TOKEN}) em vez de hardcode no script.",
      "Atribuir o media type ao utilizador em Users → Media → Add (Zulip) e definir filtros por severidade.",
      "Criar Action em Configuration → Actions com operação 'Send message' usando o media 'Zulip'.",
      "Disparar evento de teste (zabbix_get / trigger manual) e verificar entrega; consultar Reports → Action log para rastrear erros."
    ],
    "linuxEn": [
      "Install dependencies/SDK required for Zulip on the Zabbix server (apt/yum packages, Python/CLI libs).",
      "In Administration → Media types, create (or import official template) for 'Zulip' as Webhook/Script with parameters (token, URL, channel, recipient).",
      "Store sensitive values in Global Macros (e.g. {$ZULIP_TOKEN}) instead of hardcoding in the script.",
      "Assign the media type to the user in Users → Media → Add (Zulip) with severity filters.",
      "Create an Action in Configuration → Actions with 'Send message' using media 'Zulip'.",
      "Trigger a test event and verify delivery; check Reports → Action log to debug errors."
    ],
    "windowsPt": [
      "No Windows Server com Zabbix, instalar PowerShell/SDK necessário para Zulip (ex: módulo, certificado, .NET runtime).",
      "Copiar o script de integração para C:\Program Files\Zabbix Agent\scripts\ e dar permissão de execução à conta do serviço Zabbix.",
      "No Frontend Zabbix, em Administration → Media types, criar entrada 'Zulip' do tipo Webhook/Script apontando para o ficheiro .ps1/.bat.",
      "Adicionar Macros globais com credenciais de Zulip (token/URL) e referenciar no script via {$MACRO}.",
      "Atribuir o media ao utilizador (Users → Media) e criar Action com operação 'Send message' para 'Zulip'.",
      "Forçar trigger de teste (Set-Service / stop service) e validar entrega; rever logs em C:\ProgramData\Zabbix\zabbix_agentd.log."
    ],
    "windowsEn": [
      "On the Windows Server hosting Zabbix, install the PowerShell/SDK required for Zulip (module, certificate, .NET runtime).",
      "Copy the integration script to C:\Program Files\Zabbix Agent\scripts\ and grant execute permission to the Zabbix service account.",
      "In the Zabbix Frontend, Administration → Media types, create 'Zulip' as Webhook/Script pointing to the .ps1/.bat file.",
      "Add Global Macros with Zulip credentials (token/URL) and reference them in the script via {$MACRO}.",
      "Assign the media to the user (Users → Media) and create an Action with 'Send message' for 'Zulip'.",
      "Force a test trigger (Set-Service / stop service) and validate delivery; review logs at C:\ProgramData\Zabbix\zabbix_agentd.log."
    ]
  }
] as const;

export const ZABBIX_SWITCHES = [
  {
    "model": "Cisco Catalyst 9300",
    "stepsPt": [
      "Aceder ao Cisco Catalyst 9300 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Catalyst 9300, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Catalyst 9300 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Catalyst 9300 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Catalyst 9300, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Catalyst 9300 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Catalyst 9200",
    "stepsPt": [
      "Aceder ao Cisco Catalyst 9200 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Catalyst 9200, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Catalyst 9200 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Catalyst 9200 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Catalyst 9200, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Catalyst 9200 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Catalyst 3850",
    "stepsPt": [
      "Aceder ao Cisco Catalyst 3850 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Catalyst 3850, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Catalyst 3850 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Catalyst 3850 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Catalyst 3850, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Catalyst 3850 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Catalyst 3750",
    "stepsPt": [
      "Aceder ao Cisco Catalyst 3750 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Catalyst 3750, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Catalyst 3750 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Catalyst 3750 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Catalyst 3750, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Catalyst 3750 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Catalyst 2960",
    "stepsPt": [
      "Aceder ao Cisco Catalyst 2960 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Catalyst 2960, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Catalyst 2960 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Catalyst 2960 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Catalyst 2960, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Catalyst 2960 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Nexus 9000",
    "stepsPt": [
      "Aceder ao Cisco Nexus 9000 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Nexus 9000, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Nexus 9000 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Nexus 9000 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Nexus 9000, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Nexus 9000 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Nexus 7000",
    "stepsPt": [
      "Aceder ao Cisco Nexus 7000 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Nexus 7000, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Nexus 7000 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Nexus 7000 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Nexus 7000, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Nexus 7000 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Nexus 5000",
    "stepsPt": [
      "Aceder ao Cisco Nexus 5000 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Nexus 5000, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Nexus 5000 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Nexus 5000 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Nexus 5000, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Nexus 5000 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Nexus 3000",
    "stepsPt": [
      "Aceder ao Cisco Nexus 3000 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Nexus 3000, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Nexus 3000 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Nexus 3000 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Nexus 3000, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Nexus 3000 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Meraki MS120",
    "stepsPt": [
      "Aceder ao Cisco Meraki MS120 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Meraki MS120, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Meraki MS120 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Meraki MS120 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Meraki MS120, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Meraki MS120 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Meraki MS210",
    "stepsPt": [
      "Aceder ao Cisco Meraki MS210 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Meraki MS210, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Meraki MS210 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Meraki MS210 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Meraki MS210, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Meraki MS210 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Meraki MS250",
    "stepsPt": [
      "Aceder ao Cisco Meraki MS250 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Meraki MS250, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Meraki MS250 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Meraki MS250 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Meraki MS250, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Meraki MS250 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco Meraki MS350",
    "stepsPt": [
      "Aceder ao Cisco Meraki MS350 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco Meraki MS350, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco Meraki MS350 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco Meraki MS350 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco Meraki MS350, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco Meraki MS350 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco SG350",
    "stepsPt": [
      "Aceder ao Cisco SG350 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco SG350, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco SG350 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco SG350 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco SG350, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco SG350 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Cisco SG250",
    "stepsPt": [
      "Aceder ao Cisco SG250 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Cisco SG250, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Cisco (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Cisco SG250 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Cisco SG250 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Cisco SG250, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Cisco (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Cisco SG250 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "HP Aruba 2530",
    "stepsPt": [
      "Aceder ao HP Aruba 2530 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do HP Aruba 2530, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de HP (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do HP Aruba 2530 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the HP Aruba 2530 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the HP Aruba 2530, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for HP (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from HP Aruba 2530 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "HP Aruba 2540",
    "stepsPt": [
      "Aceder ao HP Aruba 2540 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do HP Aruba 2540, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de HP (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do HP Aruba 2540 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the HP Aruba 2540 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the HP Aruba 2540, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for HP (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from HP Aruba 2540 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "HP Aruba 2930F",
    "stepsPt": [
      "Aceder ao HP Aruba 2930F via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do HP Aruba 2930F, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de HP (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do HP Aruba 2930F para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the HP Aruba 2930F via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the HP Aruba 2930F, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for HP (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from HP Aruba 2930F to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "HP Aruba 2930M",
    "stepsPt": [
      "Aceder ao HP Aruba 2930M via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do HP Aruba 2930M, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de HP (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do HP Aruba 2930M para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the HP Aruba 2930M via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the HP Aruba 2930M, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for HP (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from HP Aruba 2930M to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "HP Aruba 5400R",
    "stepsPt": [
      "Aceder ao HP Aruba 5400R via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do HP Aruba 5400R, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de HP (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do HP Aruba 5400R para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the HP Aruba 5400R via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the HP Aruba 5400R, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for HP (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from HP Aruba 5400R to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "HP Aruba CX 6100",
    "stepsPt": [
      "Aceder ao HP Aruba CX 6100 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do HP Aruba CX 6100, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de HP (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do HP Aruba CX 6100 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the HP Aruba CX 6100 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the HP Aruba CX 6100, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for HP (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from HP Aruba CX 6100 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "HP Aruba CX 6300",
    "stepsPt": [
      "Aceder ao HP Aruba CX 6300 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do HP Aruba CX 6300, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de HP (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do HP Aruba CX 6300 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the HP Aruba CX 6300 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the HP Aruba CX 6300, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for HP (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from HP Aruba CX 6300 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "HP Aruba CX 8320",
    "stepsPt": [
      "Aceder ao HP Aruba CX 8320 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do HP Aruba CX 8320, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de HP (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do HP Aruba CX 8320 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the HP Aruba CX 8320 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the HP Aruba CX 8320, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for HP (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from HP Aruba CX 8320 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "HP ProCurve 1810",
    "stepsPt": [
      "Aceder ao HP ProCurve 1810 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do HP ProCurve 1810, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de HP (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do HP ProCurve 1810 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the HP ProCurve 1810 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the HP ProCurve 1810, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for HP (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from HP ProCurve 1810 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "HP ProCurve 2510",
    "stepsPt": [
      "Aceder ao HP ProCurve 2510 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do HP ProCurve 2510, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de HP (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do HP ProCurve 2510 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the HP ProCurve 2510 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the HP ProCurve 2510, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for HP (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from HP ProCurve 2510 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Juniper EX2300",
    "stepsPt": [
      "Aceder ao Juniper EX2300 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Juniper EX2300, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Juniper (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Juniper EX2300 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Juniper EX2300 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Juniper EX2300, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Juniper (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Juniper EX2300 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Juniper EX3400",
    "stepsPt": [
      "Aceder ao Juniper EX3400 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Juniper EX3400, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Juniper (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Juniper EX3400 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Juniper EX3400 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Juniper EX3400, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Juniper (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Juniper EX3400 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Juniper EX4300",
    "stepsPt": [
      "Aceder ao Juniper EX4300 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Juniper EX4300, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Juniper (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Juniper EX4300 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Juniper EX4300 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Juniper EX4300, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Juniper (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Juniper EX4300 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Juniper EX4600",
    "stepsPt": [
      "Aceder ao Juniper EX4600 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Juniper EX4600, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Juniper (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Juniper EX4600 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Juniper EX4600 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Juniper EX4600, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Juniper (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Juniper EX4600 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Juniper QFX5100",
    "stepsPt": [
      "Aceder ao Juniper QFX5100 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Juniper QFX5100, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Juniper (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Juniper QFX5100 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Juniper QFX5100 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Juniper QFX5100, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Juniper (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Juniper QFX5100 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Dell PowerSwitch N1500",
    "stepsPt": [
      "Aceder ao Dell PowerSwitch N1500 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Dell PowerSwitch N1500, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Dell (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Dell PowerSwitch N1500 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Dell PowerSwitch N1500 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Dell PowerSwitch N1500, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Dell (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Dell PowerSwitch N1500 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Dell PowerSwitch N2200",
    "stepsPt": [
      "Aceder ao Dell PowerSwitch N2200 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Dell PowerSwitch N2200, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Dell (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Dell PowerSwitch N2200 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Dell PowerSwitch N2200 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Dell PowerSwitch N2200, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Dell (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Dell PowerSwitch N2200 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Dell PowerSwitch N3200",
    "stepsPt": [
      "Aceder ao Dell PowerSwitch N3200 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Dell PowerSwitch N3200, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Dell (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Dell PowerSwitch N3200 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Dell PowerSwitch N3200 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Dell PowerSwitch N3200, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Dell (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Dell PowerSwitch N3200 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Dell PowerSwitch S4148",
    "stepsPt": [
      "Aceder ao Dell PowerSwitch S4148 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Dell PowerSwitch S4148, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Dell (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Dell PowerSwitch S4148 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Dell PowerSwitch S4148 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Dell PowerSwitch S4148, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Dell (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Dell PowerSwitch S4148 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Dell PowerSwitch Z9100",
    "stepsPt": [
      "Aceder ao Dell PowerSwitch Z9100 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Dell PowerSwitch Z9100, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Dell (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Dell PowerSwitch Z9100 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Dell PowerSwitch Z9100 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Dell PowerSwitch Z9100, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Dell (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Dell PowerSwitch Z9100 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "MikroTik CRS328",
    "stepsPt": [
      "Aceder ao MikroTik CRS328 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do MikroTik CRS328, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de MikroTik (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do MikroTik CRS328 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the MikroTik CRS328 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the MikroTik CRS328, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for MikroTik (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from MikroTik CRS328 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "MikroTik CRS326",
    "stepsPt": [
      "Aceder ao MikroTik CRS326 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do MikroTik CRS326, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de MikroTik (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do MikroTik CRS326 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the MikroTik CRS326 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the MikroTik CRS326, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for MikroTik (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from MikroTik CRS326 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "MikroTik CRS305",
    "stepsPt": [
      "Aceder ao MikroTik CRS305 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do MikroTik CRS305, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de MikroTik (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do MikroTik CRS305 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the MikroTik CRS305 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the MikroTik CRS305, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for MikroTik (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from MikroTik CRS305 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "MikroTik CSS610",
    "stepsPt": [
      "Aceder ao MikroTik CSS610 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do MikroTik CSS610, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de MikroTik (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do MikroTik CSS610 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the MikroTik CSS610 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the MikroTik CSS610, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for MikroTik (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from MikroTik CSS610 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "MikroTik CCR2004",
    "stepsPt": [
      "Aceder ao MikroTik CCR2004 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do MikroTik CCR2004, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de MikroTik (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do MikroTik CCR2004 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the MikroTik CCR2004 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the MikroTik CCR2004, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for MikroTik (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from MikroTik CCR2004 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Ubiquiti UniFi Switch 24",
    "stepsPt": [
      "Aceder ao Ubiquiti UniFi Switch 24 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Ubiquiti UniFi Switch 24, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Ubiquiti (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Ubiquiti UniFi Switch 24 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Ubiquiti UniFi Switch 24 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Ubiquiti UniFi Switch 24, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Ubiquiti (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Ubiquiti UniFi Switch 24 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Ubiquiti UniFi Switch 48",
    "stepsPt": [
      "Aceder ao Ubiquiti UniFi Switch 48 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Ubiquiti UniFi Switch 48, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Ubiquiti (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Ubiquiti UniFi Switch 48 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Ubiquiti UniFi Switch 48 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Ubiquiti UniFi Switch 48, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Ubiquiti (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Ubiquiti UniFi Switch 48 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Ubiquiti UniFi Switch Pro 24",
    "stepsPt": [
      "Aceder ao Ubiquiti UniFi Switch Pro 24 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Ubiquiti UniFi Switch Pro 24, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Ubiquiti (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Ubiquiti UniFi Switch Pro 24 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Ubiquiti UniFi Switch Pro 24 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Ubiquiti UniFi Switch Pro 24, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Ubiquiti (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Ubiquiti UniFi Switch Pro 24 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Ubiquiti UniFi Switch Pro 48",
    "stepsPt": [
      "Aceder ao Ubiquiti UniFi Switch Pro 48 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Ubiquiti UniFi Switch Pro 48, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Ubiquiti (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Ubiquiti UniFi Switch Pro 48 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Ubiquiti UniFi Switch Pro 48 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Ubiquiti UniFi Switch Pro 48, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Ubiquiti (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Ubiquiti UniFi Switch Pro 48 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Ubiquiti EdgeSwitch 24",
    "stepsPt": [
      "Aceder ao Ubiquiti EdgeSwitch 24 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Ubiquiti EdgeSwitch 24, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Ubiquiti (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Ubiquiti EdgeSwitch 24 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Ubiquiti EdgeSwitch 24 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Ubiquiti EdgeSwitch 24, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Ubiquiti (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Ubiquiti EdgeSwitch 24 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "TP-Link T1600G",
    "stepsPt": [
      "Aceder ao TP-Link T1600G via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do TP-Link T1600G, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de TP-Link (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do TP-Link T1600G para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the TP-Link T1600G via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the TP-Link T1600G, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for TP-Link (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from TP-Link T1600G to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "TP-Link T2600G",
    "stepsPt": [
      "Aceder ao TP-Link T2600G via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do TP-Link T2600G, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de TP-Link (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do TP-Link T2600G para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the TP-Link T2600G via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the TP-Link T2600G, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for TP-Link (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from TP-Link T2600G to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Netgear GS108T",
    "stepsPt": [
      "Aceder ao Netgear GS108T via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Netgear GS108T, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Netgear (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Netgear GS108T para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Netgear GS108T via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Netgear GS108T, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Netgear (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Netgear GS108T to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Netgear GS724T",
    "stepsPt": [
      "Aceder ao Netgear GS724T via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Netgear GS724T, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Netgear (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Netgear GS724T para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Netgear GS724T via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Netgear GS724T, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Netgear (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Netgear GS724T to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "Extreme Networks X440",
    "stepsPt": [
      "Aceder ao Extreme Networks X440 via SSH/console e ativar o serviço SNMP (preferir SNMPv3 com auth SHA + priv AES).",
      "Configurar utilizador SNMPv3: ex. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restringir o SNMP por ACL apenas ao IP do Zabbix Server/Proxy: `access-list 10 permit host <ZBX_IP>` e aplicar com `snmp-server community ... 10` (em SNMPv3 usar VACM).",
      "No Frontend Zabbix, criar Host com nome do Extreme Networks X440, Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Generic SNMP' ou específico do fabricante de Extreme (descarregar de share.zabbix.com).",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Extreme Networks X440 para o snmptrapd integrado com Zabbix (`snmptrapd.conf` + traps.cfg)."
    ],
    "stepsEn": [
      "Access the Extreme Networks X440 via SSH/console and enable SNMP (prefer SNMPv3 with SHA auth + AES priv).",
      "Configure SNMPv3 user, e.g. Cisco IOS — `snmp-server group ZBX v3 priv` / `snmp-server user zbx ZBX v3 auth sha PASS priv aes 128 PASS2`.",
      "Restrict SNMP via ACL to only the Zabbix Server/Proxy IP: `access-list 10 permit host <ZBX_IP>` and apply (with SNMPv3 use VACM).",
      "In Zabbix Frontend, create Host named after the Extreme Networks X440, Interface SNMP, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Generic SNMP' template or vendor-specific template for Extreme (download from share.zabbix.com).",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Extreme Networks X440 to snmptrapd integrated with Zabbix (`snmptrapd.conf` + traps.cfg)."
    ]
  },
  {
    "model": "MikroTik RB5009UG+S+IN",
    "stepsPt": [
      "Aceder ao MikroTik RB5009UG+S+IN via WinBox/SSH e ativar SNMP: `/snmp set enabled=yes` (preferir SNMPv3 com `/snmp community add` em modo authPriv).",
      "Criar utilizador SNMPv3: `/snmp community add name=zbx security=private authentication-protocol=SHA1 encryption-protocol=AES authentication-password=PASS encryption-password=PASS2`.",
      "Restringir acesso por firewall: `/ip firewall filter add chain=input protocol=udp dst-port=161 src-address=<ZBX_IP> action=accept` e drop do restante.",
      "No Frontend Zabbix, criar Host com nome 'MikroTik RB5009UG+S+IN', Interface tipo SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}=zbx, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'MikroTik by SNMP' (ou 'Generic SNMP') disponível em share.zabbix.com.",
      "Aguardar LLD descobrir interfaces SFP+/Ethernet; validar items em Latest data e ajustar triggers (link down, CPU, temperatura, PoE).",
      "Opcional: enviar SNMP traps do MikroTik RB5009UG+S+IN para snmptrapd integrado com Zabbix (`/snmp set trap-target=<ZBX_IP> trap-version=3`)."
    ],
    "stepsEn": [
      "Access the MikroTik RB5009UG+S+IN via WinBox/SSH and enable SNMP: `/snmp set enabled=yes` (prefer SNMPv3 via `/snmp community add` in authPriv).",
      "Create SNMPv3 user: `/snmp community add name=zbx security=private authentication-protocol=SHA1 encryption-protocol=AES authentication-password=PASS encryption-password=PASS2`.",
      "Restrict access via firewall: `/ip firewall filter add chain=input protocol=udp dst-port=161 src-address=<ZBX_IP> action=accept` and drop the rest.",
      "In Zabbix Frontend, create Host 'MikroTik RB5009UG+S+IN', SNMP interface, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}=zbx, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'MikroTik by SNMP' template (or 'Generic SNMP') from share.zabbix.com.",
      "Wait for LLD to discover SFP+/Ethernet interfaces; validate items in Latest data and tune triggers (link down, CPU, temperature, PoE).",
      "Optional: forward SNMP traps from MikroTik RB5009UG+S+IN to snmptrapd integrated with Zabbix (`/snmp set trap-target=<ZBX_IP> trap-version=3`)."
    ]
  },
  {
    "model": "Huawei CloudEngine S5735-L-V2",
    "stepsPt": [
      "Aceder ao Huawei CloudEngine S5735-L-V2 via console/SSH e ativar SNMPv3: `snmp-agent` / `snmp-agent sys-info version v3`.",
      "Criar grupo e utilizador SNMPv3: `snmp-agent group v3 zbxgrp privacy` / `snmp-agent usm-user v3 zbx zbxgrp authentication-mode sha cipher PASS privacy-mode aes128 cipher PASS2`.",
      "Restringir acesso por ACL: `acl number 2010` → `rule 5 permit source <ZBX_IP> 0` e aplicar `snmp-agent acl 2010`.",
      "No Frontend Zabbix, criar Host 'Huawei CloudEngine S5735-L-V2', Interface SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}=zbx, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Huawei by SNMP' (CloudEngine) ou 'Generic SNMP' a partir de share.zabbix.com.",
      "Aguardar LLD descobrir interfaces; validar items em Latest data e ajustar triggers (link down, CRC, broadcast storms, CPU, temperatura).",
      "Opcional: enviar SNMP traps do Huawei CloudEngine S5735-L-V2 para snmptrapd integrado com Zabbix (`snmp-agent target-host trap address udp-domain <ZBX_IP> params securityname zbx v3 privacy`)."
    ],
    "stepsEn": [
      "Access the Huawei CloudEngine S5735-L-V2 via console/SSH and enable SNMPv3: `snmp-agent` / `snmp-agent sys-info version v3`.",
      "Create SNMPv3 group and user: `snmp-agent group v3 zbxgrp privacy` / `snmp-agent usm-user v3 zbx zbxgrp authentication-mode sha cipher PASS privacy-mode aes128 cipher PASS2`.",
      "Restrict access with ACL: `acl number 2010` → `rule 5 permit source <ZBX_IP> 0` then apply `snmp-agent acl 2010`.",
      "In Zabbix Frontend, create Host 'Huawei CloudEngine S5735-L-V2', SNMP interface, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}=zbx, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Huawei by SNMP' (CloudEngine) template or 'Generic SNMP' from share.zabbix.com.",
      "Wait for LLD to discover interfaces; validate items in Latest data and tune triggers (link down, CRC, broadcast storms, CPU, temperature).",
      "Optional: forward SNMP traps from Huawei CloudEngine S5735-L-V2 to snmptrapd integrated with Zabbix (`snmp-agent target-host trap address udp-domain <ZBX_IP> params securityname zbx v3 privacy`)."
    ]
  },
  {
    "model": "Huawei CloudEngine 6820H",
    "stepsPt": [
      "Aceder ao Huawei CloudEngine 6820H via console/SSH e ativar SNMPv3: `snmp-agent` / `snmp-agent sys-info version v3`.",
      "Criar grupo e utilizador SNMPv3: `snmp-agent group v3 zbxgrp privacy` / `snmp-agent usm-user v3 zbx zbxgrp authentication-mode sha cipher PASS privacy-mode aes128 cipher PASS2`.",
      "Restringir acesso por ACL: `acl number 2010` → `rule 5 permit source <ZBX_IP> 0` e aplicar `snmp-agent acl 2010`.",
      "No Frontend Zabbix, criar Host 'Huawei CloudEngine 6820H', Interface SNMP, IP do equipamento e porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}=zbx, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Huawei by SNMP' (CloudEngine 6820) ou 'Generic SNMP' a partir de share.zabbix.com.",
      "Aguardar LLD descobrir interfaces 25/100GE; validar items em Latest data e ajustar triggers (link down, óptica, CPU, ventilação).",
      "Opcional: enviar SNMP traps do Huawei CloudEngine 6820H para snmptrapd integrado com Zabbix (`snmp-agent target-host trap address udp-domain <ZBX_IP> params securityname zbx v3 privacy`)."
    ],
    "stepsEn": [
      "Access the Huawei CloudEngine 6820H via console/SSH and enable SNMPv3: `snmp-agent` / `snmp-agent sys-info version v3`.",
      "Create SNMPv3 group and user: `snmp-agent group v3 zbxgrp privacy` / `snmp-agent usm-user v3 zbx zbxgrp authentication-mode sha cipher PASS privacy-mode aes128 cipher PASS2`.",
      "Restrict access with ACL: `acl number 2010` → `rule 5 permit source <ZBX_IP> 0` then apply `snmp-agent acl 2010`.",
      "In Zabbix Frontend, create Host 'Huawei CloudEngine 6820H', SNMP interface, device IP, port 161.",
      "Add host macros {$SNMP_USERNAME}=zbx, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Huawei by SNMP' (CloudEngine 6820) template or 'Generic SNMP' from share.zabbix.com.",
      "Wait for LLD to discover 25/100GE interfaces; validate items in Latest data and tune triggers (link down, optics, CPU, fans).",
      "Optional: forward SNMP traps from Huawei CloudEngine 6820H to snmptrapd integrated with Zabbix (`snmp-agent target-host trap address udp-domain <ZBX_IP> params securityname zbx v3 privacy`)."
    ]
  },
  {
    "model": "Huawei S6700-H Series",
    "stepsPt": [
      "Aceder a um switch da gama Huawei S6700-H via console/SSH e ativar SNMPv3: `snmp-agent` / `snmp-agent sys-info version v3`.",
      "Criar grupo e utilizador SNMPv3: `snmp-agent group v3 zbxgrp privacy` / `snmp-agent usm-user v3 zbx zbxgrp authentication-mode sha cipher PASS privacy-mode aes128 cipher PASS2`.",
      "Restringir acesso por ACL: `acl number 2010` → `rule 5 permit source <ZBX_IP> 0` e aplicar `snmp-agent acl 2010`.",
      "No Frontend Zabbix, criar Host por modelo da gama (ex.: 'Huawei S6720-30C-EI-24S-AC'), Interface SNMP, IP, porta 161.",
      "Adicionar macros do host {$SNMP_USERNAME}=zbx, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} com SecurityLevel=authPriv.",
      "Aplicar template oficial 'Huawei by SNMP' a todos os modelos da gama S6700-H e versionar em Git.",
      "Aguardar LLD descobrir interfaces 10/40GE; validar items em Latest data e ajustar triggers (link down, óptica, CPU, temperatura).",
      "Opcional: enviar SNMP traps de cada equipamento Huawei S6700-H para snmptrapd integrado com Zabbix (`snmp-agent target-host trap address udp-domain <ZBX_IP> params securityname zbx v3 privacy`)."
    ],
    "stepsEn": [
      "Access a switch from the Huawei S6700-H range via console/SSH and enable SNMPv3: `snmp-agent` / `snmp-agent sys-info version v3`.",
      "Create SNMPv3 group and user: `snmp-agent group v3 zbxgrp privacy` / `snmp-agent usm-user v3 zbx zbxgrp authentication-mode sha cipher PASS privacy-mode aes128 cipher PASS2`.",
      "Restrict access with ACL: `acl number 2010` → `rule 5 permit source <ZBX_IP> 0` then apply `snmp-agent acl 2010`.",
      "In Zabbix Frontend, create one Host per model in the range (e.g. 'Huawei S6720-30C-EI-24S-AC'), SNMP interface, IP, port 161.",
      "Add host macros {$SNMP_USERNAME}=zbx, {$SNMP_AUTH_PASSPHRASE}, {$SNMP_PRIV_PASSPHRASE} with SecurityLevel=authPriv.",
      "Apply the official 'Huawei by SNMP' template to every model in the S6700-H range and version it in Git.",
      "Wait for LLD to discover 10/40GE interfaces; validate items in Latest data and tune triggers (link down, optics, CPU, temperature).",
      "Optional: forward SNMP traps from each Huawei S6700-H device to snmptrapd integrated with Zabbix (`snmp-agent target-host trap address udp-domain <ZBX_IP> params securityname zbx v3 privacy`)."
    ]
  },
  {
    "model": "Huawei S6730",
    "stepsPt": [
      "Aceder ao Huawei S6730 via console/SSH e ativar SNMPv3: `snmp-agent` / `snmp-agent sys-info version v3`.",
      "Criar utilizador SNMPv3 com privilégio mínimo (read-only) e restringir por ACL ao IP do Zabbix Server/Proxy.",
      "No Frontend Zabbix, criar Host 'Huawei S6730', Interface SNMP, IP do equipamento e porta 161.",
      "Aplicar template oficial 'Huawei by SNMP' (S5735/S6730) ou 'Generic SNMP' a partir de share.zabbix.com.",
      "Validar Items/Discovery em Latest data e ajustar Macros {$SNMP_COMMUNITY}/{$SNMP_USER}/{$SNMP_AUTH}/{$SNMP_PRIV}.",
      "Opcional: enviar SNMP traps do Huawei S6730 para snmptrapd integrado com Zabbix (`snmp-agent target-host trap address udp-domain <ZBX_IP> params securityname zbx v3 privacy`)."
    ],
    "stepsEn": [
      "Access the Huawei S6730 via console/SSH and enable SNMPv3: `snmp-agent` / `snmp-agent sys-info version v3`.",
      "Create a least-privilege (read-only) SNMPv3 user and restrict via ACL to the Zabbix Server/Proxy IP.",
      "In Zabbix Frontend, create Host 'Huawei S6730', SNMP interface, device IP, port 161.",
      "Apply the official 'Huawei by SNMP' template (S5735/S6730) or 'Generic SNMP' from share.zabbix.com.",
      "Validate Items/Discovery in Latest data and tune Macros {$SNMP_COMMUNITY}/{$SNMP_USER}/{$SNMP_AUTH}/{$SNMP_PRIV}.",
      "Optional: forward SNMP traps from Huawei S6730 to snmptrapd integrated with Zabbix (`snmp-agent target-host trap address udp-domain <ZBX_IP> params securityname zbx v3 privacy`)."
    ]
  },
  {
    "model": "Huawei S5735",
    "stepsPt": [
      "Aceder ao Huawei S5735 via console/SSH e ativar SNMPv3: `snmp-agent` / `snmp-agent sys-info version v3`.",
      "Criar utilizador SNMPv3 com privilégio mínimo (read-only) e restringir por ACL ao IP do Zabbix Server/Proxy.",
      "No Frontend Zabbix, criar Host 'Huawei S5735', Interface SNMP, IP do equipamento e porta 161.",
      "Aplicar template oficial 'Huawei by SNMP' (S5735/S6730) ou 'Generic SNMP' a partir de share.zabbix.com.",
      "Validar Items/Discovery em Latest data e ajustar Macros {$SNMP_COMMUNITY}/{$SNMP_USER}/{$SNMP_AUTH}/{$SNMP_PRIV}.",
      "Opcional: enviar SNMP traps do Huawei S5735 para snmptrapd integrado com Zabbix (`snmp-agent target-host trap address udp-domain <ZBX_IP> params securityname zbx v3 privacy`)."
    ],
    "stepsEn": [
      "Access the Huawei S5735 via console/SSH and enable SNMPv3: `snmp-agent` / `snmp-agent sys-info version v3`.",
      "Create a least-privilege (read-only) SNMPv3 user and restrict via ACL to the Zabbix Server/Proxy IP.",
      "In Zabbix Frontend, create Host 'Huawei S5735', SNMP interface, device IP, port 161.",
      "Apply the official 'Huawei by SNMP' template (S5735/S6730) or 'Generic SNMP' from share.zabbix.com.",
      "Validate Items/Discovery in Latest data and tune Macros {$SNMP_COMMUNITY}/{$SNMP_USER}/{$SNMP_AUTH}/{$SNMP_PRIV}.",
      "Optional: forward SNMP traps from Huawei S5735 to snmptrapd integrated with Zabbix (`snmp-agent target-host trap address udp-domain <ZBX_IP> params securityname zbx v3 privacy`)."
    ]
  },
] as const;
