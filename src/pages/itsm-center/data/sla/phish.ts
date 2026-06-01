import type { MetricToolMeta } from "../../components/MetricToolCenterPage";

export const PHISH_SLA_META: MetricToolMeta = {
  key: "itsm.sla.phish",
  family: "sla",
  titlePt: "Takedown de phishing",
  titleEn: "Phishing takedown SLA",
  subtitlePt:
    "Calculadora de KPIs de takedown de URLs de phishing — taxa de sucesso (≥90%) e tempo médio (≤4h), com integração CERT.PT, APWG e Google Safe Browsing.",
  subtitleEn:
    "Phishing URL takedown KPI calculator — success rate (≥90%) and average time (≤4h), with CERT.PT, APWG and Google Safe Browsing integration.",
  tagline: "ITSM · SLA · Anti-phish",
  accentColor: "#22d3ee",
  norms: ["APWG eCrime Exchange", "CERT.PT", "Google Safe Browsing", "ENISA Threat Landscape 2024"],
  officialUrl: "https://apwg.org/ecx/",

  summaryPt:
    "Mede a eficácia do programa anti-phishing: quantos URLs reportados foram efetivamente derrubados e em quanto tempo. Permite calibrar SLA com fornecedores de brand protection (PhishLabs, RiskIQ, Recorded Future) e o CERT.PT.\n\nUsa-a no comité mensal de fraude para reportar tendência e justificar investimento.",
  summaryEn:
    "Measures anti-phishing program effectiveness: how many reported URLs were actually taken down and in what time. Calibrates SLA with brand-protection vendors (PhishLabs, RiskIQ, Recorded Future) and CERT.PT.\n\nUse in the monthly fraud committee to report trends and justify investment.",

  setup: {
    prereqsPt:
      "Requer: (a) abuse mailbox monitorada (abuse@); (b) integração com APWG e/ou fornecedor de takedown; (c) ticketing para tracking; (d) consentimento legal para reportar a registrars.",
    prereqsEn:
      "Requires: (a) monitored abuse mailbox (abuse@); (b) integration with APWG and/or takedown vendor; (c) ticketing for tracking; (d) legal consent to report to registrars.",
    fields: [
      { pt: "Canal de receção", en: "Inbound channel", example: "abuse@empresa.pt / form / API", helpPt: "Único ponto de entrada.", helpEn: "Single entry point." },
      { pt: "Fornecedor takedown", en: "Takedown vendor", example: "Group-IB / PhishLabs / interno", helpPt: "Define SLA contratual.", helpEn: "Defines contract SLA." },
      { pt: "Registrars frequentes", en: "Frequent registrars", example: "Namecheap, GoDaddy, Cloudflare", helpPt: "Mapear contactos abuse.", helpEn: "Map abuse contacts." },
      { pt: "Listas de bloqueio usadas", en: "Block lists used", example: "GSB, APWG, PhishTank, CERT.PT", helpPt: "Cobertura combinada.", helpEn: "Combined coverage." },
      { pt: "Alvo MTTR", en: "MTTR target", example: "≤4h", helpPt: "P95, não média.", helpEn: "P95, not mean." },
      { pt: "Janela de medição", en: "Measurement window", example: "Mensal rolling 30d", helpPt: "Reporting consistente.", helpEn: "Consistent reporting." },
    ],
  },

  rules: [
    { pt: "Triagem inicial em ≤1h", en: "Initial triage within 1h",
      descPt: "Confirmar phishing vs legítimo antes de pedido takedown.",
      descEn: "Confirm phishing vs legitimate before takedown request.",
      stepsPt: ["Receber report em abuse@.", "Validar URL com sandbox (urlscan.io).", "Classificar.", "Criar ticket."],
      stepsEn: ["Receive report at abuse@.", "Validate URL with sandbox (urlscan.io).", "Classify.", "Create ticket."] },
    { pt: "Submeter ao GSB em ≤2h", en: "Submit to GSB within 2h",
      descPt: "Google Safe Browsing API com confirmed_phishing.",
      descEn: "Google Safe Browsing API with confirmed_phishing.",
      stepsPt: ["Preparar payload com URL + evidência.", "Submeter via Safe Browsing API.", "Confirmar status no dashboard.", "Anexar resposta ao ticket."],
      stepsEn: ["Prepare payload with URL + evidence.", "Submit via Safe Browsing API.", "Confirm status in dashboard.", "Attach response to ticket."] },
    { pt: "Submeter ao APWG eCrime Exchange em ≤2h", en: "Submit to APWG eCrime Exchange within 2h",
      descPt: "Sharing community internacional.",
      descEn: "International sharing community.",
      stepsPt: ["Autenticar com chave APWG.", "Submeter URL + brand + IOCs.", "Marcar TLP correto.", "Registar ID retornado."],
      stepsEn: ["Authenticate with APWG key.", "Submit URL + brand + IOCs.", "Set correct TLP.", "Log returned ID."] },
    { pt: "Notificar registrar em ≤4h", en: "Notify registrar within 4h",
      descPt: "Email para abuse@registrar com evidência.",
      descEn: "Email to abuse@registrar with evidence.",
      stepsPt: ["Identificar registrar via WHOIS/RDAP.", "Compor email com prova e timestamp.", "Enviar para abuse@registrar.", "Acompanhar resposta em <24h."],
      stepsEn: ["Identify registrar via WHOIS/RDAP.", "Compose email with proof and timestamp.", "Send to abuse@registrar.", "Follow up within 24h."] },
    { pt: "Notificar hosting provider em ≤4h", en: "Notify hosting provider within 4h",
      descPt: "Inclui IP e timestamp UTC.",
      descEn: "Include IP and UTC timestamp.",
      stepsPt: ["Resolver IP do domínio.", "Identificar hosting via ASN.", "Submeter abuse report.", "Verificar takedown com scan."],
      stepsEn: ["Resolve domain IP.", "Identify hosting via ASN.", "Submit abuse report.", "Verify takedown with scan."] },
    { pt: "Takedown alvo: P95 ≤4h", en: "Takedown target: P95 ≤4h",
      descPt: "Não só média — P95 reflete cauda longa.",
      descEn: "Not only mean — P95 reflects long tail.",
      stepsPt: ["Calcular MTTR e P95 mensal.", "Identificar outliers.", "Atacar root cause da cauda.", "Reportar em KPI dashboard."],
      stepsEn: ["Compute monthly MTTR and P95.", "Identify outliers.", "Tackle the tail's root cause.", "Report on KPI dashboard."] },
    { pt: "Taxa de sucesso alvo ≥90%", en: "Success rate target ≥90%",
      descPt: "Resto requer escalation legal.",
      descEn: "Remainder requires legal escalation.",
      stepsPt: ["Medir % de takedowns concluídos.", "Listar casos falhados.", "Escalar via legal/MLAT.", "Atualizar playbook com lições."],
      stepsEn: ["Measure % of completed takedowns.", "List failed cases.", "Escalate via legal/MLAT.", "Update playbook with lessons."] },
    { pt: "Escalar a polícia para fraude criminal", en: "Escalate to police for criminal fraud",
      descPt: "PJ Cibercrime + ENISA art. 23.",
      descEn: "Cybercrime police + ENISA art. 23.",
      stepsPt: ["Reunir evidência forense.", "Submeter queixa formal à PJ.", "Acompanhar referência criminal.", "Arquivar no dossier legal."],
      stepsEn: ["Gather forensic evidence.", "File formal complaint with cyber-police.", "Track criminal reference.", "Archive in legal dossier."] },
    { pt: "Manter biblioteca de evidências", en: "Maintain evidence library",
      descPt: "Screenshots, headers, WHOIS, hashes.",
      descEn: "Screenshots, headers, WHOIS, hashes.",
      stepsPt: ["Capturar screenshots full-page.", "Guardar headers e payload original.", "Hash SHA-256 dos artefactos.", "Arquivar em S3 WORM."],
      stepsEn: ["Capture full-page screenshots.", "Save headers and raw payload.", "SHA-256 hash artifacts.", "Archive in WORM S3."] },
    { pt: "Comunicar aos clientes alvo do brand abuse", en: "Communicate to customers targeted by brand abuse",
      descPt: "Aviso no site + email proativo.",
      descEn: "Site notice + proactive email.",
      stepsPt: ["Aprovar mensagem com legal/comms.", "Publicar aviso no site oficial.", "Enviar email proativo aos clientes.", "Monitorizar reações no apoio."],
      stepsEn: ["Approve message with legal/comms.", "Publish notice on official site.", "Send proactive customer email.", "Monitor support reactions."] },
    { pt: "Reportar mensalmente ao comité de fraude", en: "Report monthly to fraud committee",
      descPt: "Volume, MTTR, top registrars.",
      descEn: "Volume, MTTR, top registrars.",
      stepsPt: ["Extrair métricas do mês.", "Construir slide deck executivo.", "Apresentar no comité.", "Registar decisões e ações."],
      stepsEn: ["Extract monthly metrics.", "Build executive slide deck.", "Present to committee.", "Log decisions and actions."] },
    { pt: "Treinar utilizadores trimestralmente", en: "Train users quarterly",
      descPt: "Simulações + e-learning curto.",
      descEn: "Simulations + short e-learning.",
      stepsPt: ["Desenhar simulação realista.", "Disparar a 100% dos utilizadores.", "Reciclar quem clica via e-learning.", "Reportar click-rate ao board."],
      stepsEn: ["Design realistic simulation.", "Send to 100% of users.", "Refresh clickers via e-learning.", "Report click-rate to board."] },
    { pt: "Monitorizar domínios typosquatting proativos", en: "Monitor typosquatting domains proactively",
      descPt: "DNS Twist / OpenSquat semanal.",
      descEn: "Weekly DNS Twist / OpenSquat scan.",
      stepsPt: ["Correr DNSTwist semanal sobre marcas-chave.", "Filtrar registos novos suspeitos.", "Abrir tickets preventivos.", "Submeter takedown se ativo."],
      stepsEn: ["Run weekly DNSTwist on key brands.", "Filter new suspicious registrations.", "Open preventive tickets.", "Submit takedown if active."] },
    { pt: "SPF/DKIM/DMARC reject", en: "SPF/DKIM/DMARC reject",
      descPt: "Reduz spoofing de marca.",
      descEn: "Reduces brand spoofing.",
      stepsPt: ["Publicar SPF estrito.", "Assinar DKIM com chave 2048.", "Definir DMARC p=reject + rua/ruf.", "Monitorizar relatórios DMARC."],
      stepsEn: ["Publish strict SPF.", "Sign DKIM with 2048 key.", "Set DMARC p=reject + rua/ruf.", "Monitor DMARC reports."] },
    { pt: "Integrar lista de takedowns com SIEM", en: "Integrate takedown list with SIEM",
      descPt: "Detection rule para clicks pós-takedown.",
      descEn: "Detection rule for clicks after takedown.",
      stepsPt: ["Exportar lista de URLs derrubados.", "Carregar como lookup no SIEM.", "Criar regra de detecção.", "Alertar caso haja clicks pós-takedown."],
      stepsEn: ["Export list of taken-down URLs.", "Load as SIEM lookup.", "Create detection rule.", "Alert on post-takedown clicks."] },
  ],

  linuxExample: {
    title: "Pipeline de takedown via APWG + WHOIS",
    purposePt: "Recebe URL suspeito, valida em urlscan.io e submete ao APWG e ao registrar.",
    purposeEn: "Receives suspicious URL, validates on urlscan.io and submits to APWG and registrar.",
    code: `#!/usr/bin/env bash
# phish_takedown.sh — pipeline de takedown
set -euo pipefail
URL="\${1:?usage: phish_takedown.sh https://...}"

# 1) Sandbox screenshot
URLSCAN=$(curl -s -X POST "https://urlscan.io/api/v1/scan/" \\
  -H "API-Key: $URLSCAN_KEY" -H 'Content-Type: application/json' \\
  -d "{\\"url\\":\\"$URL\\",\\"visibility\\":\\"unlisted\\"}" | jq -r .result)

# 2) WHOIS do registrar
DOMAIN=$(echo "$URL" | awk -F/ '{print $3}')
REG=$(whois "$DOMAIN" | grep -iE 'Registrar:|Abuse Contact Email' | head -2)

# 3) Submeter ao APWG eCrime Exchange
curl -s -X POST "https://api.ecrimex.net/phish" \\
  -H "Authorization: Bearer $APWG_TOKEN" -H 'Content-Type: application/json' \\
  -d "{\\"url\\":\\"$URL\\",\\"target\\":\\"$BRAND\\"}"

echo "Submitted $URL · scan=$URLSCAN"
echo "$REG"`,
    stepsPt: [
      "Passo 1: requisitar API keys (urlscan.io, APWG).",
      "Passo 2: validar URL no sandbox antes de submeter.",
      "Passo 3: extrair registrar via WHOIS.",
      "Passo 4: submeter ao APWG eCrime e ao registrar.",
      "Passo 5: registar ticket com evidência e cronómetro de SLA.",
    ],
    stepsEn: [
      "Step 1: request API keys (urlscan.io, APWG).",
      "Step 2: validate URL in sandbox before submission.",
      "Step 3: extract registrar via WHOIS.",
      "Step 4: submit to APWG eCrime and registrar.",
      "Step 5: log ticket with evidence and SLA timer.",
    ],
  },

  windowsExample: {
    title: "Submeter ao Microsoft Defender e GSB via PowerShell",
    purposePt: "Reporta URL ao Microsoft Defender SmartScreen e Google Safe Browsing.",
    purposeEn: "Reports URL to Microsoft Defender SmartScreen and Google Safe Browsing.",
    code: `# Phish-Takedown.ps1
param([Parameter(Mandatory)][string]$Url)

# Microsoft SmartScreen submit
Invoke-RestMethod -Method Post \`
  -Uri 'https://www.microsoft.com/en-us/wdsi/filesubmission/submit' \`
  -Body @{ url=$Url; type='phishing'; email=$env:ABUSE_EMAIL } | Out-Null

# Google Safe Browsing — Lookup API
$body = @{
  client = @{ clientId = 'cyberpro'; clientVersion = '1.0' }
  threatInfo = @{
    threatTypes = @('SOCIAL_ENGINEERING','MALWARE')
    platformTypes = @('ANY_PLATFORM')
    threatEntryTypes = @('URL')
    threatEntries = @(@{ url = $Url })
  }
} | ConvertTo-Json -Depth 5

Invoke-RestMethod -Method Post -ContentType 'application/json' -Body $body \`
  -Uri "https://safebrowsing.googleapis.com/v4/threatMatches:find?key=$env:GSB_KEY"`,
    stepsPt: [
      "Passo 1: obter API key Google Safe Browsing.",
      "Passo 2: configurar email abuse@.",
      "Passo 3: submeter ao SmartScreen.",
      "Passo 4: cruzar resposta da GSB para validar.",
      "Passo 5: registar evidência em SharePoint/Defender.",
    ],
    stepsEn: [
      "Step 1: get Google Safe Browsing API key.",
      "Step 2: configure abuse@ email.",
      "Step 3: submit to SmartScreen.",
      "Step 4: cross-check GSB response to validate.",
      "Step 5: log evidence in SharePoint/Defender.",
    ],
  },

  integrations: [
    { pt: "APWG eCrime Exchange — submission API", en: "APWG eCrime Exchange — submission API", categoryPt: "Anti-phish", categoryEn: "Anti-phish",
      descPt: "Sharing internacional.", descEn: "International sharing." },
    { pt: "Google Safe Browsing — Lookup + Submit", en: "Google Safe Browsing — Lookup + Submit", categoryPt: "Anti-phish", categoryEn: "Anti-phish",
      descPt: "Bloqueio em Chrome/Firefox/Safari.", descEn: "Block in Chrome/Firefox/Safari." },
    { pt: "CERT.PT — formulário de reporte", en: "CERT.PT — reporting form", categoryPt: "CSIRT", categoryEn: "CSIRT",
      descPt: "Para alvos PT.", descEn: "For PT targets." },
    { pt: "Microsoft SmartScreen / Defender", en: "Microsoft SmartScreen / Defender", categoryPt: "Anti-phish", categoryEn: "Anti-phish",
      descPt: "Submit via portal.", descEn: "Submit via portal." },
    { pt: "PhishLabs / Group-IB / RiskIQ", en: "PhishLabs / Group-IB / RiskIQ", categoryPt: "Brand protection", categoryEn: "Brand protection",
      descPt: "Vendor de takedown 24/7.", descEn: "24/7 takedown vendor." },
    { pt: "urlscan.io — sandbox + screenshot", en: "urlscan.io — sandbox + screenshot", categoryPt: "Sandbox", categoryEn: "Sandbox",
      descPt: "Evidência visual.", descEn: "Visual evidence." },
    { pt: "MISP — galaxy Phishing", en: "MISP — Phishing galaxy", categoryPt: "CTI", categoryEn: "CTI",
      descPt: "Sharing CSIRT.PT/CERT.EU.", descEn: "CSIRT.PT/CERT.EU sharing." },
    { pt: "Splunk — saved search phishing takedown trend", en: "Splunk — phishing takedown trend savedsearch", categoryPt: "SIEM", categoryEn: "SIEM",
      descPt: "Time series MTTR.", descEn: "MTTR time series." },
    { pt: "Grafana — dashboard de fraude", en: "Grafana — fraud dashboard", categoryPt: "Dashboards", categoryEn: "Dashboards",
      descPt: "Volume + MTTR + sucesso %.", descEn: "Volume + MTTR + success %." },
    { pt: "ServiceNow — request type phishing takedown", en: "ServiceNow — phishing takedown request type", categoryPt: "ITSM", categoryEn: "ITSM",
      descPt: "Workflow com SLAs.", descEn: "Workflow with SLAs." },
  ],

  report: {
    filenameBase: "phishing-takedown-report",
    titlePt: "Relatório de takedown de phishing",
    titleEn: "Phishing takedown report",
    subtitlePt: "Modelo editável conforme APWG e ENISA Threat Landscape",
    subtitleEn: "Editable template per APWG and ENISA Threat Landscape",
    legalNotice: "APWG eCrime · CERT.PT · ENISA TL 2024",
    accent: [34, 211, 238],
    fields: [
      { key: "org", labelPt: "Organização", labelEn: "Organization", hintPt: "Nome legal.", hintEn: "Legal name." },
      { key: "owner", labelPt: "Responsável anti-fraude", labelEn: "Anti-fraud lead", hintPt: "Nome e contacto.", hintEn: "Name and contact." },
      { key: "period", labelPt: "Período", labelEn: "Period", hintPt: "AAAA-MM.", hintEn: "YYYY-MM." },
      { key: "reportDate", labelPt: "Data de emissão", labelEn: "Issue date", type: "date", hintPt: "Data da assinatura.", hintEn: "Signing date." },
      { key: "summary", labelPt: "Sumário", labelEn: "Summary", type: "textarea", full: true, rows: 4,
        hintPt: "Volume, tendência, top brands abusadas.", hintEn: "Volume, trend, top abused brands." },
      { key: "csi", labelPt: "Melhoria contínua", labelEn: "Continual improvement", type: "textarea", full: true, rows: 3,
        hintPt: "Ações para próximo período.", hintEn: "Actions for next period." },
    ],
    tables: [
      {
        key: "kpis", labelPt: "KPIs do período", labelEn: "Period KPIs",
        addLabelPt: "Adicionar KPI", addLabelEn: "Add KPI",
        columns: [
          { key: "metric", labelPt: "Métrica", labelEn: "Metric", hintPt: "Reportados/Derrubados/MTTR/%", hintEn: "Reported/Taken/MTTR/%" },
          { key: "target", labelPt: "Alvo", labelEn: "Target", hintPt: "Ex: ≥90% / ≤4h", hintEn: "e.g. ≥90% / ≤4h", width: "100px" },
          { key: "actual", labelPt: "Real", labelEn: "Actual", hintPt: "Valor medido", hintEn: "Measured value", width: "100px" },
          { key: "status", labelPt: "Estado", labelEn: "Status", hintPt: "OK / WARN / BREACH", hintEn: "OK / WARN / BREACH", width: "100px" },
        ],
        pdfWidths: [1.2, 0.5, 0.5, 0.5],
      },
      {
        key: "topUrls", labelPt: "Top URLs do período", labelEn: "Top URLs in period",
        addLabelPt: "Adicionar URL", addLabelEn: "Add URL",
        columns: [
          { key: "url", labelPt: "URL (anonimizado)", labelEn: "URL (anonymised)", hintPt: "ex: hxxps://...", hintEn: "e.g. hxxps://..." },
          { key: "brand", labelPt: "Brand", labelEn: "Brand", hintPt: "Alvo", hintEn: "Target", width: "120px" },
          { key: "registrar", labelPt: "Registrar", labelEn: "Registrar", hintPt: "Empresa", hintEn: "Company", width: "120px" },
          { key: "ttdH", labelPt: "TTD (h)", labelEn: "TTD (h)", hintPt: "Time to down", hintEn: "Time to down", width: "80px" },
          { key: "status", labelPt: "Estado", labelEn: "Status", hintPt: "Down / Pending", hintEn: "Down / Pending", width: "90px" },
        ],
        pdfWidths: [1.2, 0.6, 0.6, 0.4, 0.5],
      },
    ],
    pdfSections: [
      { headingPt: "1. Identificação", headingEn: "1. Identification", fieldKeys: ["org", "owner", "period", "reportDate"] },
      { headingPt: "2. Sumário", headingEn: "2. Summary", bodyKey: "summary" },
      { headingPt: "3. KPIs do período", headingEn: "3. Period KPIs", tableKey: "kpis" },
      { headingPt: "4. Top URLs", headingEn: "4. Top URLs", tableKey: "topUrls" },
      { headingPt: "5. Melhoria contínua", headingEn: "5. Continual improvement", bodyKey: "csi" },
    ],
  },

  explanation: {
    whatPt: "Calculadora de KPIs de takedown de phishing e modelo de relatório mensal.",
    whatEn: "Phishing takedown KPI calculator and monthly report template.",
    whatBulletsPt: ["Mede taxa de sucesso e MTTR.", "Integra APWG, GSB e CERT.PT.", "Suporta comité de fraude."],
    whatBulletsEn: ["Measures success rate and MTTR.", "Integrates APWG, GSB and CERT.PT.", "Supports fraud committee."],
    preventsPt: "Evita perdas financeiras por fraude e dano reputacional.",
    preventsEn: "Prevents financial fraud losses and reputational damage.",
    preventsBulletsPt: ["Clientes vítimas de credential phishing.", "Marca usada em campanhas internacionais.", "Multas por falta de proteção do consumidor."],
    preventsBulletsEn: ["Customers falling for credential phishing.", "Brand used in international campaigns.", "Fines for consumer protection failure."],
    howToPt: "Centraliza reports, automatiza submissões e mede mensalmente.",
    howToEn: "Centralise reports, automate submissions and measure monthly.",
    howToBulletsPt: [
      "Abre a Calculadora e insere volumes mensais.",
      "Configura canais e fornecedor no Setup.",
      "Revê as 15 regras com o anti-fraud team.",
      "Adapta scripts Linux/Windows à tua stack.",
      "Preenche o relatório e exporta PDF.",
      "Apresenta CSV no comité de fraude.",
    ],
    howToBulletsEn: [
      "Open the Calculator and enter monthly volumes.",
      "Configure channels and vendor in Setup.",
      "Review the 15 rules with the anti-fraud team.",
      "Adapt Linux/Windows scripts to your stack.",
      "Fill the report and export the PDF.",
      "Present the CSV in the fraud committee.",
    ],
  },
};
