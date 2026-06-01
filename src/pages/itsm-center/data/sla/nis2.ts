import type { MetricToolMeta } from "../../components/MetricToolCenterPage";

export const NIS2_SLA_META: MetricToolMeta = {
  key: "itsm.sla.nis2",
  family: "sla",
  titlePt: "NIS2 — janelas de notificação",
  titleEn: "NIS2 notification windows",
  subtitlePt:
    "Calculadora e checklist das três janelas obrigatórias da Diretiva NIS2 (aviso prévio 24h, notificação 72h, relatório final 1 mês) para incidentes significativos.",
  subtitleEn:
    "Calculator and checklist for the three mandatory NIS2 Directive windows (24h early warning, 72h notification, 1-month final report) for significant incidents.",
  tagline: "ITSM · SLA · NIS2",
  accentColor: "#22d3ee",
  norms: ["NIS2 (UE 2022/2555)", "Lei 49/2024", "CNCS / CSIRT.PT", "ENISA Reporting 2024"],
  officialUrl: "https://eur-lex.europa.eu/eli/dir/2022/2555/oj",

  summaryPt:
    "Esta ferramenta apoia entidades essenciais e importantes (NIS2) a cumprir os prazos legais de notificação de incidentes significativos. Calcula automaticamente os deadlines 24h/72h/1 mês a partir da deteção e mostra contagem decrescente.\n\nUsa-a sempre que o SOC classificar um incidente como significativo (impacto operacional, perdas financeiras ou efeitos sobre terceiros) — Lei 49/2024 art. 30.",
  summaryEn:
    "This tool helps essential and important entities (NIS2) meet legal notification deadlines for significant incidents. It auto-computes the 24h/72h/1-month deadlines from detection time and shows a countdown.\n\nUse it whenever the SOC classifies an incident as significant (operational impact, financial loss or third-party effects) — Portuguese Law 49/2024 art. 30.",

  setup: {
    prereqsPt:
      "Requer: (a) inscrição como entidade essencial/importante no CNCS; (b) processo de classificação de incidentes significativos aprovado pelo CISO; (c) ponto de contacto único e procedimento de submissão ao CSIRT.PT documentado.",
    prereqsEn:
      "Requires: (a) registration as essential/important entity with CNCS; (b) significant-incident classification process signed off by the CISO; (c) single point of contact and CSIRT.PT submission procedure documented.",
    fields: [
      { pt: "Tipo de entidade", en: "Entity type", example: "Essencial | Importante", helpPt: "Anexo I/II da NIS2.", helpEn: "Annex I/II of NIS2." },
      { pt: "Critério de significância", en: "Significance criterion", example: "Operacional / Financeiro / Reputacional", helpPt: "ENISA Reporting 2024.", helpEn: "ENISA Reporting 2024." },
      { pt: "Timestamp de deteção", en: "Detection timestamp", example: "ISO 8601 (UTC+01:00)", helpPt: "Tem de ser auditável.", helpEn: "Must be auditable." },
      { pt: "Ponto de contacto (PoC)", en: "Point of contact (PoC)", example: "Nome + email + telefone 24/7", helpPt: "Registado no CNCS.", helpEn: "Registered with CNCS." },
      { pt: "Canal de submissão", en: "Submission channel", example: "Portal CNCS / CSIRT.PT MISP", helpPt: "Confirma o canal aceite.", helpEn: "Confirm accepted channel." },
      { pt: "Responsável de assinatura", en: "Signing authority", example: "CISO ou CIO", helpPt: "Quem assina o relatório final.", helpEn: "Who signs the final report." },
    ],
  },

  rules: [
    { pt: "Submeter aviso prévio em ≤24h", en: "Submit early warning within 24h",
      descPt: "Comunicação inicial ao CSIRT.PT indicando suspeita de ato malicioso vs. erro.",
      descEn: "Initial communication to CSIRT.PT indicating suspected malicious act vs. error.",
      stepsPt: ["Classificar como significativo via matriz.", "Preencher formulário CNCS.", "Submeter via portal/MISP.", "Guardar comprovativo PDF."],
      stepsEn: ["Classify as significant via matrix.", "Fill CNCS form.", "Submit via portal/MISP.", "Save PDF receipt."] },
    { pt: "Notificação completa em ≤72h", en: "Full notification within 72h",
      descPt: "Inclui avaliação de impacto, IOCs e medidas de mitigação tomadas.",
      descEn: "Include impact assessment, IOCs and mitigation measures taken.",
      stepsPt: ["Consolidar avaliação de impacto (utilizadores, downtime, perdas).", "Extrair IOCs do SIEM/EDR e anexar TLP.", "Documentar medidas de contenção já aplicadas.", "Submeter ao CSIRT.PT antes de T+72h e arquivar recibo."],
      stepsEn: ["Consolidate impact assessment (users, downtime, losses).", "Extract IOCs from SIEM/EDR and tag with TLP.", "Document containment measures already applied.", "Submit to CSIRT.PT before T+72h and archive receipt."] },
    { pt: "Relatório final em 1 mês", en: "Final report within 1 month",
      descPt: "Causa-raiz, lições aprendidas e plano de melhoria assinado pelo CISO.",
      descEn: "Root cause, lessons learned and improvement plan signed by CISO.",
      stepsPt: ["Concluir RCA com timeline e prova forense.", "Listar lições aprendidas e ações corretivas com owner.", "Pedir assinatura ao CISO/CIO.", "Submeter relatório final e atualizar risk register."],
      stepsEn: ["Finish RCA with timeline and forensic evidence.", "List lessons learned and corrective actions with owner.", "Request CISO/CIO sign-off.", "Submit final report and update risk register."] },
    { pt: "Manter log auditável dos timestamps", en: "Keep auditable timestamp log",
      descPt: "Deteção, classificação, submissões — imutáveis no SIEM.",
      descEn: "Detection, classification, submissions — immutable in SIEM.",
      stepsPt: ["Enviar eventos NIS2 para índice WORM no SIEM.", "Carimbar com UTC e hash SHA-256.", "Restringir escrita via RBAC.", "Validar trimestralmente com auditoria interna."],
      stepsEn: ["Forward NIS2 events to a WORM index in SIEM.", "Stamp with UTC and SHA-256 hash.", "Restrict writes via RBAC.", "Validate quarterly with internal audit."] },
    { pt: "Treinar ponto de contacto 24/7", en: "Train 24/7 point of contact",
      descPt: "Procedimento de escalada e simulações trimestrais.",
      descEn: "Escalation procedure and quarterly drills.",
      stepsPt: ["Publicar runbook NIS2 com árvore de escalada.", "Agendar tabletop trimestral.", "Medir tempo de resposta do PoC.", "Atualizar contactos no CNCS após cada drill."],
      stepsEn: ["Publish NIS2 runbook with escalation tree.", "Schedule quarterly tabletop.", "Measure PoC response time.", "Update contacts at CNCS after every drill."] },
    { pt: "Cruzar com RGPD art. 33 (72h)", en: "Cross-check with GDPR art. 33 (72h)",
      descPt: "Se há dados pessoais, notificar CNPD em paralelo.",
      descEn: "If personal data is involved, notify SA in parallel.",
      stepsPt: ["Confirmar se há dados pessoais envolvidos com o DPO.", "Abrir notificação CNPD em paralelo à do CNCS.", "Sincronizar conteúdo das duas notificações.", "Arquivar ambas no dossier de incidente."],
      stepsEn: ["Confirm with the DPO whether personal data is involved.", "Open SA notification in parallel to CNCS.", "Synchronise content of both notifications.", "Archive both in the incident dossier."] },
    { pt: "Alinhar contratos MSSP com prazos NIS2", en: "Align MSSP contracts with NIS2 deadlines",
      descPt: "MSSP deve fornecer dados para os 24h.",
      descEn: "MSSP must provide data within 24h.",
      stepsPt: ["Rever cláusulas SLA do MSSP.", "Exigir entrega de evidência em <12h.", "Incluir penalidades por incumprimento.", "Validar anualmente em auditoria de fornecedor."],
      stepsEn: ["Review MSSP SLA clauses.", "Require evidence delivery in <12h.", "Add penalties for non-compliance.", "Validate yearly via vendor audit."] },
    { pt: "Definir matriz de significância aprovada", en: "Define approved significance matrix",
      descPt: "Critérios objetivos (utilizadores impactados, perda financeira, downtime).",
      descEn: "Objective criteria (impacted users, financial loss, downtime).",
      stepsPt: ["Definir thresholds com o negócio.", "Aprovar matriz em comité de risco.", "Publicar no portal do SOC.", "Rever anualmente."],
      stepsEn: ["Define thresholds with the business.", "Approve matrix at risk committee.", "Publish in the SOC portal.", "Review yearly."] },
    { pt: "Manter biblioteca de templates de relatório", en: "Maintain report template library",
      descPt: "PT/EN, versionados em Git, com campos pré-preenchidos.",
      descEn: "PT/EN, versioned in Git, with pre-filled fields.",
      stepsPt: ["Criar repo Git com templates 24h/72h/1 mês.", "Versionar com tags semânticas.", "Validar mudanças via PR.", "Distribuir aos analistas com checklist."],
      stepsEn: ["Create Git repo with 24h/72h/1-month templates.", "Version with semantic tags.", "Validate changes via PR.", "Distribute to analysts with checklist."] },
    { pt: "Notificar destinatários de serviço afetados", en: "Notify affected service recipients",
      descPt: "Lei 49/2024 art. 30(4)(e) — quando aplicável.",
      descEn: "Portuguese Law 49/2024 art. 30(4)(e) — when applicable.",
      stepsPt: ["Identificar clientes/utilizadores afetados.", "Preparar comunicação aprovada pelo legal.", "Enviar via canal contratual.", "Registar prova de envio no ticket."],
      stepsEn: ["Identify affected customers/users.", "Prepare legal-approved communication.", "Send via contractual channel.", "Log proof of delivery in the ticket."] },
    { pt: "Reportar ao board em incidentes SEV1/SEV2", en: "Report to the board on SEV1/SEV2",
      descPt: "Comunicação ao órgão de gestão obrigatória.",
      descEn: "Communication to management body is mandatory.",
      stepsPt: ["Convocar briefing extraordinário do board.", "Apresentar sumário executivo + risco.", "Registar ata e decisões.", "Acompanhar ações com prazo."],
      stepsEn: ["Call an extraordinary board briefing.", "Present executive summary + risk.", "Record minutes and decisions.", "Track actions with deadlines."] },
    { pt: "Auditar conformidade NIS2 anualmente", en: "Audit NIS2 compliance annually",
      descPt: "Auditoria externa independente.",
      descEn: "Independent external audit.",
      stepsPt: ["Contratar auditor independente.", "Disponibilizar evidência (logs, relatórios, drills).", "Tratar não-conformidades com plano de ação.", "Comunicar resultado ao CNCS quando solicitado."],
      stepsEn: ["Engage independent auditor.", "Provide evidence (logs, reports, drills).", "Treat non-conformities with action plan.", "Report outcome to CNCS when requested."] },
    { pt: "Registar todas as submissões no risk register", en: "Log all submissions in the risk register",
      descPt: "Para evidência em supervisão.",
      descEn: "For supervisory evidence.",
      stepsPt: ["Criar entrada por incidente notificado.", "Anexar PDFs das 3 janelas.", "Linkar IDs do CSIRT.PT.", "Rever no comité de risco trimestral."],
      stepsEn: ["Create entry per notified incident.", "Attach PDFs of the 3 windows.", "Link CSIRT.PT IDs.", "Review at quarterly risk committee."] },
    { pt: "Definir backup de PoC", en: "Define backup PoC",
      descPt: "Pelo menos 2 contactos 24/7 redundantes.",
      descEn: "At least 2 redundant 24/7 contacts.",
      stepsPt: ["Nomear PoC primário e secundário.", "Registar ambos no CNCS.", "Configurar PagerDuty schedule.", "Testar failover mensalmente."],
      stepsEn: ["Appoint primary and backup PoC.", "Register both at CNCS.", "Configure PagerDuty schedule.", "Test failover monthly."] },
    { pt: "Realizar tabletop NIS2 semestral", en: "Run semi-annual NIS2 tabletop",
      descPt: "Cenário ransomware + breach pessoal.",
      descEn: "Ransomware + personal data breach scenario.",
      stepsPt: ["Desenhar cenário ransomware + dados pessoais.", "Envolver legal, comms e board.", "Cronometrar as 3 janelas em modo simulado.", "Documentar lições e atualizar runbooks."],
      stepsEn: ["Design ransomware + personal data scenario.", "Engage legal, comms and board.", "Time the 3 windows in simulated mode.", "Document lessons and update runbooks."] },
  ],

  linuxExample: {
    title: "Calcular deadlines NIS2 a partir do timestamp de deteção",
    purposePt: "Script bash que, dada a hora de deteção, calcula os 3 deadlines NIS2 e gera ICS para o calendário do CISO.",
    purposeEn: "Bash script that, given the detection time, computes the 3 NIS2 deadlines and generates ICS for the CISO calendar.",
    code: `#!/usr/bin/env bash
# nis2_deadlines.sh — calcular janelas 24h / 72h / 1 mês
set -euo pipefail
DETECTED="\${1:?usage: nis2_deadlines.sh '2026-05-21T10:00:00+01:00'}"

EARLY=$(date -d "$DETECTED + 24 hours" --iso-8601=seconds)
NOTIF=$(date -d "$DETECTED + 72 hours" --iso-8601=seconds)
FINAL=$(date -d "$DETECTED + 30 days"  --iso-8601=seconds)

cat <<EOF | tee nis2_$(date -d "$DETECTED" +%Y%m%d).txt
NIS2 deadlines for detection $DETECTED
  Early warning (24h): $EARLY
  Notification  (72h): $NOTIF
  Final report  (1mo): $FINAL
EOF`,
    stepsPt: [
      "Passo 1: registar timestamp de deteção em ISO 8601 com fuso.",
      "Passo 2: correr script para gerar os 3 deadlines.",
      "Passo 3: integrar com cron para alertar 6h antes de cada janela.",
      "Passo 4: anexar output ao ticket de IR como evidência.",
      "Passo 5: gerar .ics e importar no calendário do CISO/CSIRT.",
    ],
    stepsEn: [
      "Step 1: log detection timestamp in ISO 8601 with TZ.",
      "Step 2: run the script to generate the 3 deadlines.",
      "Step 3: schedule via cron to alert 6h before each window.",
      "Step 4: attach output to the IR ticket as evidence.",
      "Step 5: export to .ics and import to CISO/CSIRT calendar.",
    ],
  },

  windowsExample: {
    title: "Calcular deadlines NIS2 em PowerShell",
    purposePt: "PowerShell que calcula os deadlines e envia notificação Teams + email com countdown.",
    purposeEn: "PowerShell that computes deadlines and sends Teams + email notifications with countdown.",
    code: `# Nis2-Deadlines.ps1
param([Parameter(Mandatory)][datetime]$Detected)

$early = $Detected.AddHours(24)
$notif = $Detected.AddHours(72)
$final = $Detected.AddDays(30)

$msg = @"
NIS2 deadlines for detection $Detected
  Early warning (24h): $early
  Notification  (72h): $notif
  Final report  (1mo): $final
"@

Write-Host $msg
Invoke-RestMethod -Uri $env:TEAMS_WEBHOOK -Method Post \`
  -ContentType 'application/json' -Body (@{ text = $msg } | ConvertTo-Json)`,
    stepsPt: [
      "Passo 1: extrair $Detected do ServiceNow via API.",
      "Passo 2: calcular as 3 datas em PowerShell.",
      "Passo 3: enviar para Teams webhook do canal #ciso.",
      "Passo 4: registar evento no Event Log para auditoria.",
      "Passo 5: agendar via Task Scheduler para recordatórios automáticos.",
    ],
    stepsEn: [
      "Step 1: fetch $Detected from ServiceNow via API.",
      "Step 2: compute the 3 dates in PowerShell.",
      "Step 3: send to Teams webhook of #ciso channel.",
      "Step 4: log Event for auditing.",
      "Step 5: schedule via Task Scheduler for automated reminders.",
    ],
  },

  integrations: [
    { pt: "ServiceNow — workflow NIS2 com SLAs", en: "ServiceNow — NIS2 workflow with SLAs",
      categoryPt: "ITSM", categoryEn: "ITSM",
      descPt: "Workflow com 3 SLAs (24h/72h/30d) e tarefas automáticas.",
      descEn: "Workflow with 3 SLAs (24h/72h/30d) and automated tasks." },
    { pt: "Jira Service Mgmt — request type NIS2", en: "Jira Service Mgmt — NIS2 request type",
      categoryPt: "ITSM", categoryEn: "ITSM",
      descPt: "SLA fields por janela.",
      descEn: "SLA fields per window." },
    { pt: "MISP — push automático para CSIRT.PT", en: "MISP — auto push to CSIRT.PT",
      categoryPt: "CTI", categoryEn: "CTI",
      descPt: "Galaxy NIS2 + sharing community CSIRT.PT.",
      descEn: "NIS2 Galaxy + CSIRT.PT sharing community." },
    { pt: "PagerDuty — schedule de CISO PoC", en: "PagerDuty — CISO PoC schedule",
      categoryPt: "Paging", categoryEn: "Paging",
      descPt: "Garante PoC contactável em <15 min.",
      descEn: "Ensures PoC reachable within 15 min." },
    { pt: "Splunk — alert por aproximação de prazo", en: "Splunk — deadline-approach alert",
      categoryPt: "SIEM", categoryEn: "SIEM",
      descPt: "Alert quando faltam <6h para deadline.",
      descEn: "Alert when <6h to deadline." },
    { pt: "Grafana — dashboard de compliance NIS2", en: "Grafana — NIS2 compliance dashboard",
      categoryPt: "Dashboards", categoryEn: "Dashboards",
      descPt: "Burndown dos 3 prazos por incidente.",
      descEn: "Burndown of the 3 deadlines per incident." },
    { pt: "Microsoft 365 — Teams webhook #ciso", en: "Microsoft 365 — Teams webhook #ciso",
      categoryPt: "ChatOps", categoryEn: "ChatOps",
      descPt: "Lembretes automáticos para o canal.",
      descEn: "Automated reminders to the channel." },
    { pt: "SOAR (Splunk SOAR / Cortex XSOAR) — playbook NIS2", en: "SOAR — NIS2 playbook",
      categoryPt: "SOAR", categoryEn: "SOAR",
      descPt: "Playbook para submeter formulários ao CNCS.",
      descEn: "Playbook for submitting CNCS forms." },
    { pt: "Power BI — relatório anual NIS2", en: "Power BI — annual NIS2 report",
      categoryPt: "Reporting", categoryEn: "Reporting",
      descPt: "KPIs de cumprimento por trimestre.",
      descEn: "Compliance KPIs per quarter." },
    { pt: "Zabbix — trigger por SLA breach", en: "Zabbix — SLA breach trigger",
      categoryPt: "Monitoring", categoryEn: "Monitoring",
      descPt: "Calculated item por incidente NIS2.",
      descEn: "Calculated item per NIS2 incident." },
  ],

  report: {
    filenameBase: "nis2-notification-report",
    titlePt: "Relatório de notificação NIS2",
    titleEn: "NIS2 notification report",
    subtitlePt: "Modelo editável conforme Lei 49/2024 e Diretiva (UE) 2022/2555",
    subtitleEn: "Editable template per Law 49/2024 and Directive (EU) 2022/2555",
    legalNotice: "NIS2 (UE 2022/2555) · Lei 49/2024 · CSIRT.PT",
    accent: [34, 211, 238],
    fields: [
      { key: "org", labelPt: "Organização", labelEn: "Organization", hintPt: "Nome legal completo.", hintEn: "Full legal name." },
      { key: "entityType", labelPt: "Tipo de entidade", labelEn: "Entity type", hintPt: "Essencial ou Importante (Anexo I/II).", hintEn: "Essential or Important (Annex I/II)." },
      { key: "poc", labelPt: "Ponto de contacto", labelEn: "Point of contact", hintPt: "Nome, função, email, telefone 24/7.", hintEn: "Name, role, email, 24/7 phone." },
      { key: "incidentId", labelPt: "Referência do incidente", labelEn: "Incident reference", hintPt: "INC-AAAA-NNNN.", hintEn: "INC-YYYY-NNNN." },
      { key: "detected", labelPt: "Detetado em", labelEn: "Detected at", type: "date", hintPt: "Data/hora da deteção (UTC).", hintEn: "Detection date/time (UTC)." },
      { key: "reportDate", labelPt: "Data de emissão", labelEn: "Issue date", type: "date", hintPt: "Data da assinatura.", hintEn: "Signing date." },
      { key: "summary", labelPt: "Sumário do incidente", labelEn: "Incident summary", type: "textarea", full: true, rows: 4,
        hintPt: "Natureza, vetor inicial, impacto observado.", hintEn: "Nature, initial vector, observed impact." },
      { key: "impact", labelPt: "Avaliação de impacto", labelEn: "Impact assessment", type: "textarea", full: true, rows: 4,
        hintPt: "Utilizadores afetados, perdas financeiras, downtime, efeitos transfronteiriços.", hintEn: "Affected users, financial loss, downtime, cross-border effects." },
      { key: "measures", labelPt: "Medidas tomadas", labelEn: "Measures taken", type: "textarea", full: true, rows: 3,
        hintPt: "Contenção, erradicação, comunicações.", hintEn: "Containment, eradication, communications." },
      { key: "rca", labelPt: "Causa-raiz", labelEn: "Root cause", type: "textarea", full: true, rows: 3,
        hintPt: "Análise final (apenas no relatório de 1 mês).", hintEn: "Final analysis (only in 1-month report)." },
    ],
    tables: [
      {
        key: "deadlines", labelPt: "Janelas NIS2", labelEn: "NIS2 windows",
        addLabelPt: "Adicionar janela", addLabelEn: "Add window",
        columns: [
          { key: "window", labelPt: "Janela", labelEn: "Window", hintPt: "24h / 72h / 1 mês", hintEn: "24h / 72h / 1 month", width: "100px" },
          { key: "due", labelPt: "Deadline", labelEn: "Deadline", hintPt: "Data/hora", hintEn: "Date/time", width: "160px" },
          { key: "submitted", labelPt: "Submetido", labelEn: "Submitted", hintPt: "Data/hora real", hintEn: "Actual date/time", width: "160px" },
          { key: "status", labelPt: "Estado", labelEn: "Status", hintPt: "OK / Breach", hintEn: "OK / Breach", width: "100px" },
          { key: "ref", labelPt: "Refª submissão", labelEn: "Submission ref.", hintPt: "ID do CSIRT.PT", hintEn: "CSIRT.PT ID" },
        ],
        pdfWidths: [0.5, 0.8, 0.8, 0.5, 0.8],
      },
      {
        key: "iocs", labelPt: "IOCs partilhados", labelEn: "Shared IOCs",
        addLabelPt: "Adicionar IOC", addLabelEn: "Add IOC",
        columns: [
          { key: "type", labelPt: "Tipo", labelEn: "Type", hintPt: "IP / domain / hash / URL", hintEn: "IP / domain / hash / URL", width: "100px" },
          { key: "value", labelPt: "Valor", labelEn: "Value", hintPt: "Indicador (anonimizado se necessário)", hintEn: "Indicator (anonymised if needed)" },
          { key: "tlp", labelPt: "TLP", labelEn: "TLP", hintPt: "WHITE/GREEN/AMBER/RED", hintEn: "WHITE/GREEN/AMBER/RED", width: "80px" },
        ],
        pdfWidths: [0.4, 1.6, 0.4],
      },
    ],
    pdfSections: [
      { headingPt: "1. Identificação", headingEn: "1. Identification", fieldKeys: ["org", "entityType", "poc", "incidentId", "detected", "reportDate"] },
      { headingPt: "2. Sumário do incidente", headingEn: "2. Incident summary", bodyKey: "summary" },
      { headingPt: "3. Avaliação de impacto", headingEn: "3. Impact assessment", bodyKey: "impact" },
      { headingPt: "4. Medidas tomadas", headingEn: "4. Measures taken", bodyKey: "measures" },
      { headingPt: "5. Janelas NIS2", headingEn: "5. NIS2 windows", tableKey: "deadlines" },
      { headingPt: "6. IOCs partilhados", headingEn: "6. Shared IOCs", tableKey: "iocs" },
      { headingPt: "7. Causa-raiz", headingEn: "7. Root cause", bodyKey: "rca" },
    ],
  },

  explanation: {
    whatPt: "Calculadora de prazos NIS2 e modelo de relatório de notificação ao CSIRT.PT.",
    whatEn: "NIS2 deadline calculator and CSIRT.PT notification report template.",
    whatBulletsPt: ["Calcula 24h/72h/1 mês desde a deteção.", "Gera evidência auditável para o regulador.", "Modelo PT/EN editável com export PDF/CSV."],
    whatBulletsEn: ["Computes 24h/72h/1 month from detection.", "Generates auditable regulator evidence.", "Editable PT/EN template with PDF/CSV export."],
    preventsPt: "Evita multas NIS2 por atraso ou omissão de notificação.",
    preventsEn: "Prevents NIS2 fines for delayed or omitted notification.",
    preventsBulletsPt: ["Multas até 10M€ ou 2% volume de negócios.", "Suspensão de gestor responsável.", "Reputação institucional."],
    preventsBulletsEn: ["Fines up to €10M or 2% of turnover.", "Suspension of responsible manager.", "Institutional reputation."],
    howToPt: "Regista a hora de deteção, segue o countdown, preenche o modelo e exporta para o regulador.",
    howToEn: "Log detection time, follow the countdown, fill the template and export for the regulator.",
    howToBulletsPt: [
      "Abre a Calculadora e insere o timestamp de deteção.",
      "Configura PoC e canal de submissão no Setup.",
      "Revê as 15 regras antes de cada submissão.",
      "Adapta scripts Linux/Windows ao teu SOC.",
      "Preenche o modelo de relatório e exporta PDF para o CNCS.",
      "Arquiva o CSV no risk register como evidência.",
    ],
    howToBulletsEn: [
      "Open the Calculator and enter the detection timestamp.",
      "Configure PoC and submission channel in Setup.",
      "Review the 15 rules before each submission.",
      "Adapt Linux/Windows scripts to your SOC.",
      "Fill the report template and export the PDF to CNCS.",
      "Archive the CSV in the risk register as evidence.",
    ],
  },
};
