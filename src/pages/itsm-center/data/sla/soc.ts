import type { MetricToolMeta } from "../../components/MetricToolCenterPage";

export const SOC_SLA_META: MetricToolMeta = {
  key: "itsm.sla.soc",
  family: "sla",
  titlePt: "Triagem SOC por prioridade",
  titleEn: "SOC triage SLA by priority",
  subtitlePt:
    "Matriz de tempos de triagem e resposta inicial do SOC por prioridade do alerta (P1–P4), alinhada a NIST SP 800-61 e MITRE D3FEND.",
  subtitleEn:
    "SOC triage and initial-response time matrix by alert priority (P1–P4), aligned with NIST SP 800-61 and MITRE D3FEND.",
  tagline: "ITSM · SLA · SOC",
  accentColor: "#22d3ee",
  norms: ["NIST SP 800-61r2", "ISO/IEC 27035-1", "MITRE D3FEND", "ENISA SOC reference"],
  officialUrl: "https://www.enisa.europa.eu/publications/how-to-set-up-csirt-and-soc",

  summaryPt:
    "Define os tempos máximos para o analista L1/L2 do SOC fazer triagem e desencadear a primeira resposta consoante a prioridade do alerta. Permite calibrar shift schedules, contratos MSSP e SLAs do SOAR.\n\nUsa-a sempre que reveres a fila de tickets do SIEM (Splunk/Sentinel/QRadar) ou definires SLAs internos para o SOC.",
  summaryEn:
    "Defines the maximum times for SOC L1/L2 analysts to triage and trigger initial response based on alert priority. Useful to calibrate shift schedules, MSSP contracts and SOAR SLAs.\n\nUse whenever reviewing the SIEM queue (Splunk/Sentinel/QRadar) or defining internal SOC SLAs.",

  setup: {
    prereqsPt:
      "Requer: (a) SIEM com fila de notables/offenses priorizada; (b) SOAR ou ticketing com timestamp de assign; (c) shift 24/7 ou cobertura on-call definida.",
    prereqsEn:
      "Requires: (a) SIEM with priority-ordered notable/offense queue; (b) SOAR or ticketing with assignment timestamp; (c) defined 24/7 shift or on-call coverage.",
    fields: [
      { pt: "SIEM em uso", en: "SIEM in use", example: "Splunk ES / Sentinel / QRadar / Elastic", helpPt: "Fonte da fila de alertas.", helpEn: "Source of alert queue." },
      { pt: "SOAR/Ticketing", en: "SOAR/Ticketing", example: "Splunk SOAR / XSOAR / TheHive", helpPt: "Mede tempo de triagem.", helpEn: "Measures triage time." },
      { pt: "Shifts", en: "Shifts", example: "3×8h vs follow-the-sun", helpPt: "Impacta cobertura 24/7.", helpEn: "Impacts 24/7 coverage." },
      { pt: "Critério P1", en: "P1 criterion", example: "IOC confirmado em asset crítico", helpPt: "Define escalada imediata.", helpEn: "Defines immediate escalation." },
      { pt: "MSSP envolvido?", en: "MSSP involved?", example: "Sim — SLA contratado", helpPt: "Alinha SLA do contrato.", helpEn: "Align contract SLA." },
      { pt: "Janela de medição", en: "Measurement window", example: "Mensal (rolling 30d)", helpPt: "Para reporting.", helpEn: "For reporting." },
    ],
  },

  rules: [
    { pt: "P1 — triagem em ≤10 min", en: "P1 — triage within 10 min",
      descPt: "IOC confirmado em asset crítico ou ransomware suspeito.",
      descEn: "Confirmed IOC on critical asset or suspected ransomware.",
      stepsPt: ["Receber paging.", "Abrir caso no SOAR.", "Validar IOC em SIEM.", "Escalar L3/IR."],
      stepsEn: ["Receive page.", "Open SOAR case.", "Validate IOC in SIEM.", "Escalate to L3/IR."] },
    { pt: "P1 — resposta inicial em ≤60 min", en: "P1 — initial response within 60 min",
      descPt: "Contenção EDR/network ativada.",
      descEn: "EDR/network containment triggered.",
      stepsPt: ["Confirmar âmbito do compromisso.", "Disparar isolamento EDR/firewall.", "Notificar IR e CISO.", "Atualizar timeline no caso SOAR."],
      stepsEn: ["Confirm scope of compromise.", "Trigger EDR/firewall isolation.", "Notify IR and CISO.", "Update timeline in SOAR case."] },
    { pt: "P2 — triagem em ≤30 min", en: "P2 — triage within 30 min",
      descPt: "Alerta correlacionado multi-source.",
      descEn: "Multi-source correlated alert.",
      stepsPt: ["Correlacionar fontes (SIEM + EDR + proxy).", "Validar TTP no ATT&CK.", "Decidir resposta vs monitorização.", "Documentar decisão."],
      stepsEn: ["Correlate sources (SIEM + EDR + proxy).", "Validate TTP in ATT&CK.", "Decide response vs monitor.", "Document decision."] },
    { pt: "P3 — triagem em ≤2h", en: "P3 — triage within 2h",
      descPt: "Alerta isolado, baixo risco.",
      descEn: "Isolated alert, low risk.",
      stepsPt: ["Validar contra baseline.", "Verificar histórico do utilizador/asset.", "Tunar regra se for falso positivo.", "Encerrar com classificação."],
      stepsEn: ["Validate against baseline.", "Check user/asset history.", "Tune rule if false positive.", "Close with classification."] },
    { pt: "P4 — triagem em ≤4h ou next-business-day", en: "P4 — triage within 4h or NBD",
      descPt: "Informativo, requer fechar como ticket.",
      descEn: "Informational, requires ticket closure.",
      stepsPt: ["Adicionar à queue de baixa prioridade.", "Revisar em batch.", "Fechar com tag de tipologia.", "Alimentar métricas de tuning."],
      stepsEn: ["Add to low-priority queue.", "Review in batch.", "Close with typology tag.", "Feed tuning metrics."] },
    { pt: "Multi-channel paging para P1", en: "Multi-channel paging for P1",
      descPt: "Push + voz + SMS redundante.",
      descEn: "Redundant push + voice + SMS.",
      stepsPt: ["Configurar PagerDuty/Opsgenie com 3 canais.", "Definir escalação após 5 min sem ack.", "Testar mensalmente.", "Auditar logs de paging."],
      stepsEn: ["Configure PagerDuty/Opsgenie with 3 channels.", "Set escalation after 5 min no-ack.", "Test monthly.", "Audit paging logs."] },
    { pt: "Auto-assign por skill no SOAR", en: "Skill-based auto-assign in SOAR",
      descPt: "Reduz tempo de triagem.",
      descEn: "Reduces triage time.",
      stepsPt: ["Mapear analistas por skill (cloud, EDR, identity).", "Configurar playbook de routing.", "Medir tempo de assign.", "Rever matriz trimestralmente."],
      stepsEn: ["Map analysts by skill (cloud, EDR, identity).", "Configure routing playbook.", "Measure assign time.", "Review matrix quarterly."] },
    { pt: "Playbook por alert type", en: "Playbook per alert type",
      descPt: "Cada use case com runbook.",
      descEn: "Each use case with a runbook.",
      stepsPt: ["Inventariar use cases ativos.", "Escrever runbook por cada um.", "Versionar em Git.", "Treinar L1 a cada novo runbook."],
      stepsEn: ["Inventory active use cases.", "Write runbook for each.", "Version in Git.", "Train L1 on each new runbook."] },
    { pt: "Cap de queue para evitar overload", en: "Queue cap to avoid overload",
      descPt: "Auto-escalar se queue >X.",
      descEn: "Auto-escalate when queue >X.",
      stepsPt: ["Definir threshold por turno.", "Configurar alerta no SOAR.", "Acionar reforço (on-call L2).", "Revisar threshold a cada quarter."],
      stepsEn: ["Define per-shift threshold.", "Configure SOAR alert.", "Activate reinforcement (on-call L2).", "Review threshold quarterly."] },
    { pt: "Pair-rotation L1↔L2 trimestral", en: "Quarterly L1↔L2 pair rotation",
      descPt: "Cross-skilling do SOC.",
      descEn: "SOC cross-skilling.",
      stepsPt: ["Planear rotação no calendário.", "Definir buddy por par.", "Documentar lições aprendidas.", "Avaliar progresso individual."],
      stepsEn: ["Schedule rotation in the calendar.", "Define buddy per pair.", "Document lessons learned.", "Assess individual progress."] },
    { pt: "Medir TTA (Time to Assign) e TTT (Time to Triage)", en: "Measure TTA and TTT",
      descPt: "KPIs separados do MTTD.",
      descEn: "KPIs separate from MTTD.",
      stepsPt: ["Instrumentar timestamps no SOAR.", "Construir dashboard Grafana.", "Definir SLO por prioridade.", "Reportar semanalmente."],
      stepsEn: ["Instrument timestamps in SOAR.", "Build Grafana dashboard.", "Define SLO per priority.", "Report weekly."] },
    { pt: "Definir RACI por prioridade", en: "Define RACI per priority",
      descPt: "L1 (R) → L2 (A) → L3 (C/I).",
      descEn: "L1 (R) → L2 (A) → L3 (C/I).",
      stepsPt: ["Desenhar matriz RACI por priority.", "Validar com SOC manager.", "Publicar no wiki do SOC.", "Rever após incidente major."],
      stepsEn: ["Draft RACI matrix per priority.", "Validate with SOC manager.", "Publish in SOC wiki.", "Review after major incident."] },
    { pt: "Reportar SLA breaches semanalmente", en: "Report SLA breaches weekly",
      descPt: "Stand-up com SOC Manager.",
      descEn: "Stand-up with SOC Manager.",
      stepsPt: ["Extrair breaches do SIEM/SOAR.", "Identificar root cause por breach.", "Discutir em stand-up semanal.", "Abrir ações corretivas."],
      stepsEn: ["Extract breaches from SIEM/SOAR.", "Identify root cause per breach.", "Discuss in weekly stand-up.", "Open corrective actions."] },
    { pt: "Auto-close alertas duplicados (dedup)", en: "Auto-close duplicate alerts (dedup)",
      descPt: "Liberta capacidade analista.",
      descEn: "Frees analyst capacity.",
      stepsPt: ["Definir chave de dedup (src+dst+rule).", "Configurar janela temporal (15 min).", "Auto-close com link ao original.", "Auditar mensalmente."],
      stepsEn: ["Define dedup key (src+dst+rule).", "Configure time window (15 min).", "Auto-close with link to original.", "Audit monthly."] },
    { pt: "Health check do SIEM antes de shift", en: "SIEM health check before shift",
      descPt: "Confirma ingestion sem gaps.",
      descEn: "Confirm ingestion without gaps.",
      stepsPt: ["Correr dashboard de ingestion lag.", "Verificar sources críticas.", "Abrir incidente se gap >5 min.", "Registar no shift handover."],
      stepsEn: ["Run ingestion-lag dashboard.", "Check critical sources.", "Open incident if gap >5 min.", "Log on shift handover."] },
  ],

  linuxExample: {
    title: "Medir TTT (Time-To-Triage) no Splunk via REST",
    purposePt: "Extrai notables abertos do Splunk ES e calcula o tempo desde a criação até ao primeiro assign.",
    purposeEn: "Extracts open notables from Splunk ES and computes time from creation to first assignment.",
    code: `#!/usr/bin/env bash
# soc_ttt.sh — calcular Time-To-Triage do SOC
set -euo pipefail
SPLUNK_URL="\${SPLUNK_URL:?}"
TOKEN="\${SPLUNK_TOKEN:?}"

curl -s -k -H "Authorization: Bearer $TOKEN" \\
  --data-urlencode 'search=| from datamodel:"Incident_Management"."Notable_Events" 
                   | where status=1 OR status=2
                   | eval ttt=(assigned_time - _time)/60
                   | stats avg(ttt) p95(ttt) count by urgency' \\
  -d output_mode=json "$SPLUNK_URL/services/search/jobs/export" \\
  | jq '.result | {urgency,avg_ttt:.["avg(ttt)"],p95:.["p95(ttt)"],count}'`,
    stepsPt: [
      "Passo 1: criar Splunk HEC token com role can_read.",
      "Passo 2: correr search SPL com janela rolling 7d.",
      "Passo 3: extrair média e P95 por urgency.",
      "Passo 4: validar contra SLA (P1≤10, P2≤30, P3≤120, P4≤240).",
      "Passo 5: alimentar Grafana com o resultado.",
    ],
    stepsEn: [
      "Step 1: create Splunk HEC token with can_read role.",
      "Step 2: run SPL search over rolling 7d window.",
      "Step 3: extract avg and P95 per urgency.",
      "Step 4: compare with SLA (P1≤10, P2≤30, P3≤120, P4≤240).",
      "Step 5: feed Grafana with the result.",
    ],
  },

  windowsExample: {
    title: "Medir TTT no Microsoft Sentinel (KQL via PowerShell)",
    purposePt: "Executa KQL no Sentinel para extrair TTT por severidade.",
    purposeEn: "Runs KQL in Sentinel to extract TTT per severity.",
    code: `# Soc-Ttt.ps1
$ws  = $env:SENTINEL_WS_ID
$kql = @'
SecurityIncident
| where TimeGenerated > ago(7d)
| extend ttt = datetime_diff('minute', FirstActivityTime, CreatedTime)
| summarize avgTtt=avg(ttt), p95=percentile(ttt,95), n=count() by Severity
'@

Invoke-RestMethod -Method Post -Headers @{ Authorization="Bearer $env:AAD_TOKEN" } \`
  -Uri "https://api.loganalytics.io/v1/workspaces/$ws/query" \`
  -Body (@{ query=$kql } | ConvertTo-Json) -ContentType 'application/json' |
  Select-Object -ExpandProperty tables`,
    stepsPt: [
      "Passo 1: app registration com Log Analytics Reader.",
      "Passo 2: obter token AAD via client credentials.",
      "Passo 3: correr KQL para últimos 7d.",
      "Passo 4: comparar contra SLA por severidade.",
      "Passo 5: gerar Power BI report mensal.",
    ],
    stepsEn: [
      "Step 1: app registration with Log Analytics Reader.",
      "Step 2: obtain AAD token via client credentials.",
      "Step 3: run KQL for last 7d.",
      "Step 4: compare to SLA per severity.",
      "Step 5: generate monthly Power BI report.",
    ],
  },

  integrations: [
    { pt: "Splunk ES — Notable adaptive response", en: "Splunk ES — Notable adaptive response", categoryPt: "SIEM", categoryEn: "SIEM",
      descPt: "Triage actions on assign.", descEn: "Triage actions on assign." },
    { pt: "Microsoft Sentinel — Automation rule por severity", en: "Microsoft Sentinel — Automation rule per severity", categoryPt: "SIEM", categoryEn: "SIEM",
      descPt: "Assign + tag por SOC tier.", descEn: "Assign + tag by SOC tier." },
    { pt: "QRadar — Custom property TTT", en: "QRadar — Custom property TTT", categoryPt: "SIEM", categoryEn: "SIEM",
      descPt: "Property calculada nos offenses.", descEn: "Calculated property on offenses." },
    { pt: "Elastic Security — Cases con SLA fields", en: "Elastic Security — Cases with SLA fields", categoryPt: "SIEM", categoryEn: "SIEM",
      descPt: "Custom fields P1..P4.", descEn: "Custom fields P1..P4." },
    { pt: "Splunk SOAR — playbook por severity", en: "Splunk SOAR — playbook per severity", categoryPt: "SOAR", categoryEn: "SOAR",
      descPt: "Playbook P1 com enrichment + page.", descEn: "P1 playbook with enrichment + page." },
    { pt: "Cortex XSOAR — incident type per priority", en: "Cortex XSOAR — incident type per priority", categoryPt: "SOAR", categoryEn: "SOAR",
      descPt: "Layouts e SLA por type.", descEn: "Per-type layouts and SLAs." },
    { pt: "TheHive — case template SOC", en: "TheHive — SOC case template", categoryPt: "SOAR", categoryEn: "SOAR",
      descPt: "Open-source + Cortex analyzers.", descEn: "Open-source + Cortex analyzers." },
    { pt: "PagerDuty — escalation policy SOC", en: "PagerDuty — SOC escalation policy", categoryPt: "Paging", categoryEn: "Paging",
      descPt: "L1→L2→L3 com auto-escalate.", descEn: "L1→L2→L3 with auto-escalate." },
    { pt: "Grafana — heatmap TTT por shift", en: "Grafana — TTT heatmap per shift", categoryPt: "Dashboards", categoryEn: "Dashboards",
      descPt: "Identifica turnos com gaps.", descEn: "Identifies shifts with gaps." },
    { pt: "ServiceNow SecOps — SIR SLAs", en: "ServiceNow SecOps — SIR SLAs", categoryPt: "ITSM", categoryEn: "ITSM",
      descPt: "Workflow IR com SLAs por priority.", descEn: "IR workflow with priority SLAs." },
  ],

  report: {
    filenameBase: "soc-triage-sla-report",
    titlePt: "Relatório de SLA de triagem do SOC",
    titleEn: "SOC triage SLA report",
    subtitlePt: "Modelo editável conforme NIST SP 800-61 e ENISA SOC reference",
    subtitleEn: "Editable template per NIST SP 800-61 and ENISA SOC reference",
    legalNotice: "NIST SP 800-61r2 · ISO 27035 · ENISA SOC",
    accent: [34, 211, 238],
    fields: [
      { key: "org", labelPt: "Organização", labelEn: "Organization", hintPt: "Nome legal.", hintEn: "Legal name." },
      { key: "socManager", labelPt: "SOC Manager", labelEn: "SOC Manager", hintPt: "Nome e contacto.", hintEn: "Name and contact." },
      { key: "period", labelPt: "Período", labelEn: "Period", hintPt: "AAAA-MM.", hintEn: "YYYY-MM." },
      { key: "reportDate", labelPt: "Data de emissão", labelEn: "Issue date", type: "date", hintPt: "Data da assinatura.", hintEn: "Signing date." },
      { key: "scope", labelPt: "Âmbito", labelEn: "Scope", type: "textarea", full: true, rows: 3,
        hintPt: "Fontes de alerta, shifts cobertos, MSSP.", hintEn: "Alert sources, covered shifts, MSSP." },
      { key: "summary", labelPt: "Sumário", labelEn: "Summary", type: "textarea", full: true, rows: 4,
        hintPt: "Volume de alertas, top use cases, breaches.", hintEn: "Alert volume, top use cases, breaches." },
      { key: "csi", labelPt: "Melhoria contínua", labelEn: "Continual improvement", type: "textarea", full: true, rows: 3,
        hintPt: "Ações para próximo período.", hintEn: "Actions for next period." },
    ],
    tables: [
      {
        key: "byPriority", labelPt: "SLA por prioridade", labelEn: "SLA per priority",
        addLabelPt: "Adicionar linha", addLabelEn: "Add row",
        columns: [
          { key: "prio", labelPt: "Prioridade", labelEn: "Priority", hintPt: "P1..P4", hintEn: "P1..P4", width: "90px" },
          { key: "alerts", labelPt: "Alertas", labelEn: "Alerts", hintPt: "Total no período", hintEn: "Total in period", width: "100px" },
          { key: "tttTarget", labelPt: "TTT alvo (min)", labelEn: "TTT target (min)", hintPt: "10/30/120/240", hintEn: "10/30/120/240", width: "110px" },
          { key: "tttActual", labelPt: "TTT real (mediana)", labelEn: "TTT actual (median)", hintPt: "Em min", hintEn: "Minutes", width: "120px" },
          { key: "pct", labelPt: "% Conforme", labelEn: "% Compliant", hintPt: "Alvo ≥95%", hintEn: "Target ≥95%", width: "100px" },
        ],
        pdfWidths: [0.5, 0.5, 0.6, 0.7, 0.5],
      },
      {
        key: "topUC", labelPt: "Top use cases", labelEn: "Top use cases",
        addLabelPt: "Adicionar use case", addLabelEn: "Add use case",
        columns: [
          { key: "uc", labelPt: "Use case", labelEn: "Use case", hintPt: "Nome da regra/correlation", hintEn: "Rule/correlation name" },
          { key: "vol", labelPt: "Volume", labelEn: "Volume", hintPt: "Nº alertas", hintEn: "Alert count", width: "90px" },
          { key: "fp", labelPt: "% FP", labelEn: "% FP", hintPt: "Falsos positivos", hintEn: "False positives", width: "90px" },
          { key: "act", labelPt: "Ação", labelEn: "Action", hintPt: "Tuning / Manter / Disable", hintEn: "Tuning / Keep / Disable" },
        ],
        pdfWidths: [1.2, 0.5, 0.5, 0.8],
      },
    ],
    pdfSections: [
      { headingPt: "1. Identificação", headingEn: "1. Identification", fieldKeys: ["org", "socManager", "period", "reportDate"] },
      { headingPt: "2. Âmbito", headingEn: "2. Scope", bodyKey: "scope" },
      { headingPt: "3. Sumário", headingEn: "3. Summary", bodyKey: "summary" },
      { headingPt: "4. SLA por prioridade", headingEn: "4. SLA per priority", tableKey: "byPriority" },
      { headingPt: "5. Top use cases", headingEn: "5. Top use cases", tableKey: "topUC" },
      { headingPt: "6. Melhoria contínua", headingEn: "6. Continual improvement", bodyKey: "csi" },
    ],
  },

  explanation: {
    whatPt: "Matriz de tempos de triagem do SOC por prioridade, com modelo de relatório editável.",
    whatEn: "SOC triage time matrix per priority, with editable report template.",
    whatBulletsPt: ["Define TTT por P1..P4.", "Calibra shifts e MSSP.", "Suporta reporting mensal para CISO."],
    whatBulletsEn: ["Defines TTT for P1..P4.", "Calibrates shifts and MSSP.", "Supports monthly CISO reporting."],
    preventsPt: "Evita alerts perdidos e SLA breaches contratuais.",
    preventsEn: "Prevents missed alerts and contract SLA breaches.",
    preventsBulletsPt: ["P1 perdido por falta de paging.", "Multas MSSP por TTT>SLA.", "Burnout do analista por queue overload."],
    preventsBulletsEn: ["P1 missed due to paging gap.", "MSSP fines for TTT>SLA.", "Analyst burnout from queue overload."],
    howToPt: "Define a matriz, automatiza com SOAR e mede mensalmente.",
    howToEn: "Define the matrix, automate via SOAR and measure monthly.",
    howToBulletsPt: [
      "Abre a Calculadora para ver a matriz de referência.",
      "Configura SIEM, SOAR e shifts no Setup.",
      "Revê as 15 regras com a equipa.",
      "Adapta os scripts Linux/Windows ao teu SIEM.",
      "Preenche o relatório mensal e exporta PDF.",
      "Apresenta CSV no comité semanal de SOC.",
    ],
    howToBulletsEn: [
      "Open the Calculator to see the reference matrix.",
      "Configure SIEM, SOAR and shifts in Setup.",
      "Review the 15 rules with the team.",
      "Adapt the Linux/Windows scripts to your SIEM.",
      "Fill the monthly report and export PDF.",
      "Present the CSV in the weekly SOC committee.",
    ],
  },
};
