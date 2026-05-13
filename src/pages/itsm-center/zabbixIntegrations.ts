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
  }
] as const;
