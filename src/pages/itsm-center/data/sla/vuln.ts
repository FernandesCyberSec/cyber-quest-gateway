import type { MetricToolMeta } from "../../components/MetricToolCenterPage";

export const VULN_SLA_META: MetricToolMeta = {
  key: "itsm.sla.vuln",
  family: "sla",
  titlePt: "Remediação por CVSS",
  titleEn: "Vulnerability remediation (CVSS)",
  subtitlePt:
    "Calculadora que converte o CVSS v3.1 base score em prazo máximo de remediação (Critical 7d, High 30d, Medium 90d, Low 180d), alinhada a CISA BOD 22-01 e ENISA Vulnerability Disclosure.",
  subtitleEn:
    "Calculator that turns CVSS v3.1 base score into a maximum remediation deadline (Critical 7d, High 30d, Medium 90d, Low 180d), aligned with CISA BOD 22-01 and ENISA Vulnerability Disclosure.",
  tagline: "ITSM · SLA · VM",
  accentColor: "#22d3ee",
  norms: ["CVSS v3.1 (FIRST)", "CISA BOD 22-01", "ENISA Vuln Disclosure 2022", "ISO/IEC 30111"],
  officialUrl: "https://www.first.org/cvss/v3.1/specification-document",

  summaryPt:
    "Define o tempo máximo entre publicação de uma vulnerabilidade e a sua remediação consoante o CVSS. Inclui exceção CISA KEV (14 dias) para vulnerabilidades exploradas em ambiente real.\n\nUsa-a no Vulnerability Management para priorizar tickets do scanner (Tenable/Qualys/Rapid7) e reportar conformidade.",
  summaryEn:
    "Defines the maximum time between vulnerability disclosure and remediation based on CVSS. Includes CISA KEV exception (14 days) for actively exploited vulnerabilities.\n\nUse in Vulnerability Management to prioritise scanner tickets (Tenable/Qualys/Rapid7) and report compliance.",

  setup: {
    prereqsPt:
      "Requer: (a) scanner ativo (Tenable.io/Nessus/Qualys/Rapid7); (b) integração com ITSM para criar tickets; (c) feed CISA KEV; (d) política de exceções com risco aceite.",
    prereqsEn:
      "Requires: (a) active scanner (Tenable.io/Nessus/Qualys/Rapid7); (b) ITSM integration for ticket creation; (c) CISA KEV feed; (d) exception policy with accepted risk.",
    fields: [
      { pt: "Scanner em uso", en: "Scanner in use", example: "Tenable.io / Qualys VMDR / Rapid7", helpPt: "Fonte autoritativa de scores.", helpEn: "Authoritative score source." },
      { pt: "CVSS aplicado", en: "CVSS applied", example: "v3.1 base (não temporal)", helpPt: "Mantém metodologia única.", helpEn: "Stick to one methodology." },
      { pt: "Feed KEV", en: "KEV feed", example: "CISA KEV JSON", helpPt: "Atualizado diariamente.", helpEn: "Updated daily." },
      { pt: "ITSM destino", en: "Target ITSM", example: "Jira / ServiceNow / DefectDojo", helpPt: "Tickets com SLA herdado.", helpEn: "Tickets with inherited SLA." },
      { pt: "Política de exceções", en: "Exception policy", example: "Risk register + assinatura do owner", helpPt: "Sem exceção ≠ sem remediação.", helpEn: "Exception ≠ no remediation." },
      { pt: "Janela de scan", en: "Scan window", example: "Semanal full + diário delta", helpPt: "Sincronizada com patch Tuesday.", helpEn: "Sync with patch Tuesday." },
    ],
  },

  rules: [
    { pt: "Critical (≥9.0) — patch em ≤7 dias", en: "Critical (≥9.0) — patch within 7 days",
      descPt: "Inclui ransomware, RCE pre-auth, supply chain.",
      descEn: "Includes ransomware, pre-auth RCE, supply chain.",
      stepsPt: ["Validar exposição (asset crítico?).", "Abrir ticket de change emergency.", "Aplicar patch ou compensating control.", "Re-scan e fechar com evidência."],
      stepsEn: ["Validate exposure (critical asset?).", "Open emergency change ticket.", "Apply patch or compensating control.", "Re-scan and close with evidence."] },
    { pt: "High (7.0–8.9) — remediar em ≤30 dias", en: "High (7.0–8.9) — remediate within 30 days",
      descPt: "Standard change com aprovação CAB.",
      descEn: "Standard change with CAB approval.",
      stepsPt: ["Classificar como standard change.", "Agendar CAB semanal.", "Aplicar patch em janela acordada.", "Validar com re-scan."],
      stepsEn: ["Classify as standard change.", "Schedule weekly CAB.", "Apply patch in agreed window.", "Validate with re-scan."] },
    { pt: "Medium (4.0–6.9) — remediar em ≤90 dias", en: "Medium (4.0–6.9) — remediate within 90 days",
      descPt: "Pode agendar para janela de manutenção mensal.",
      descEn: "Can be scheduled for monthly maintenance window.",
      stepsPt: ["Agrupar com outros patches Medium.", "Agendar manutenção mensal.", "Aplicar e re-scan.", "Atualizar ticket no ITSM."],
      stepsEn: ["Batch with other Medium patches.", "Schedule monthly maintenance.", "Apply and re-scan.", "Update ticket in ITSM."] },
    { pt: "Low (0.1–3.9) — remediar em ≤180 dias", en: "Low (0.1–3.9) — remediate within 180 days",
      descPt: "Inclui no roadmap trimestral.",
      descEn: "Include in quarterly roadmap.",
      stepsPt: ["Adicionar ao backlog trimestral.", "Priorizar por asset criticality.", "Agrupar com upgrades de versão.", "Reportar no QBR."],
      stepsEn: ["Add to quarterly backlog.", "Prioritise by asset criticality.", "Bundle with version upgrades.", "Report at QBR."] },
    { pt: "CISA KEV — remediar em ≤14 dias (independente do CVSS)", en: "CISA KEV — remediate within 14 days (regardless of CVSS)",
      descPt: "BOD 22-01: aplica a federal mas adota como best practice.",
      descEn: "BOD 22-01: federal mandate, adopted as best practice.",
      stepsPt: ["Subscrever feed CISA KEV.", "Cruzar CVEs com inventário diariamente.", "Sobrescrever SLA para 14 dias.", "Notificar CISO se houver match."],
      stepsEn: ["Subscribe to CISA KEV feed.", "Cross CVEs with inventory daily.", "Override SLA to 14 days.", "Notify CISO on match."] },
    { pt: "Re-scan obrigatório antes de fechar ticket", en: "Mandatory re-scan before ticket closure",
      descPt: "Sem re-scan, sem fecho.",
      descEn: "No re-scan, no closure.",
      stepsPt: ["Disparar scan autenticado ao asset.", "Confirmar CVE ausente.", "Anexar evidência ao ticket.", "Fechar com aprovação L2."],
      stepsEn: ["Trigger authenticated scan on asset.", "Confirm CVE absent.", "Attach evidence to ticket.", "Close with L2 approval."] },
    { pt: "Calcular exposição real (não apenas CVSS base)", en: "Compute actual exposure (not only CVSS base)",
      descPt: "Asset criticality × exposição internet × exploit público.",
      descEn: "Asset criticality × internet exposure × public exploit.",
      stepsPt: ["Marcar assets críticos no CMDB.", "Identificar exposição externa.", "Verificar PoC público (Exploit-DB).", "Recalcular prioridade."],
      stepsEn: ["Tag critical assets in CMDB.", "Identify external exposure.", "Check public PoC (Exploit-DB).", "Recompute priority."] },
    { pt: "Excecionar com risco aceite e expiração", en: "Approve exceptions with accepted risk and expiry",
      descPt: "Owner assina + expiração ≤180 dias.",
      descEn: "Owner signs + expiry ≤180 days.",
      stepsPt: ["Documentar justificação técnica.", "Owner do asset assina aceitação.", "Definir data de expiração.", "Registar no risk register."],
      stepsEn: ["Document technical justification.", "Asset owner signs acceptance.", "Set expiry date.", "Log in risk register."] },
    { pt: "Sincronizar com patch Tuesday", en: "Sync with patch Tuesday",
      descPt: "Janela mensal para Critical/High Microsoft.",
      descEn: "Monthly window for Microsoft Critical/High.",
      stepsPt: ["Acompanhar MSRC release notes.", "Testar em ring pilot 24h após release.", "Deploy broad em 7 dias.", "Reportar coverage."],
      stepsEn: ["Track MSRC release notes.", "Test in pilot ring 24h after release.", "Broad deploy within 7 days.", "Report coverage."] },
    { pt: "Reportar conformidade mensal por SLA tier", en: "Report monthly compliance per SLA tier",
      descPt: "Burndown chart para o CISO.",
      descEn: "Burndown chart for the CISO.",
      stepsPt: ["Extrair métricas do scanner.", "Calcular % conforme por tier.", "Gerar burndown.", "Apresentar ao CISO."],
      stepsEn: ["Extract metrics from scanner.", "Compute % compliant per tier.", "Generate burndown.", "Present to CISO."] },
    { pt: "Aplicar compensating control quando patch impossível", en: "Apply compensating control when patch is not feasible",
      descPt: "Ex.: WAF rule, network segmentation.",
      descEn: "E.g. WAF rule, network segmentation.",
      stepsPt: ["Avaliar viabilidade técnica do patch.", "Definir controlo compensatório.", "Implementar (WAF/segmentação).", "Documentar no risk register."],
      stepsEn: ["Assess patch feasibility.", "Define compensating control.", "Implement (WAF/segmentation).", "Document in risk register."] },
    { pt: "Integrar feed EPSS para priorização", en: "Integrate EPSS feed for prioritisation",
      descPt: "Exploit Prediction Scoring System (FIRST).",
      descEn: "Exploit Prediction Scoring System (FIRST).",
      stepsPt: ["Subscrever EPSS API (FIRST).", "Enriquecer CVEs com score EPSS.", "Priorizar EPSS ≥0.7.", "Rever semanalmente."],
      stepsEn: ["Subscribe to EPSS API (FIRST).", "Enrich CVEs with EPSS score.", "Prioritise EPSS ≥0.7.", "Review weekly."] },
    { pt: "Confirmar autoria de patch (vendor signed)", en: "Confirm patch authorship (vendor signed)",
      descPt: "Evita supply chain attacks.",
      descEn: "Avoids supply chain attacks.",
      stepsPt: ["Verificar assinatura digital do patch.", "Confirmar hash no site oficial.", "Bloquear patches não-assinados.", "Logar verificação."],
      stepsEn: ["Verify patch digital signature.", "Confirm hash on official site.", "Block unsigned patches.", "Log verification."] },
    { pt: "Auditar amostra mensal de tickets fechados", en: "Audit monthly sample of closed tickets",
      descPt: "10% mínimo, foco em Critical/High.",
      descEn: "Min. 10%, focus on Critical/High.",
      stepsPt: ["Selecionar amostra aleatória 10%.", "Validar evidência de re-scan.", "Rever justificações de exceção.", "Reportar achados ao CISO."],
      stepsEn: ["Pick random 10% sample.", "Validate re-scan evidence.", "Review exception justifications.", "Report findings to CISO."] },
    { pt: "Treinar dev/ops em CVSS scoring", en: "Train dev/ops on CVSS scoring",
      descPt: "Sessões anuais com casos práticos.",
      descEn: "Annual sessions with practical cases.",
      stepsPt: ["Preparar workshop CVSS v3.1.", "Incluir casos reais da empresa.", "Avaliar com quiz.", "Repetir anualmente."],
      stepsEn: ["Prepare CVSS v3.1 workshop.", "Include real company cases.", "Assess with quiz.", "Repeat annually."] },
  ],

  linuxExample: {
    title: "Priorizar CVEs por CVSS via API Tenable",
    purposePt: "Script que extrai os CVEs Critical/High abertos em Tenable e calcula o SLA restante.",
    purposeEn: "Script extracting open Critical/High CVEs from Tenable and computing the remaining SLA.",
    code: `#!/usr/bin/env bash
# vuln_sla.sh — listar CVEs abertos com SLA restante
set -euo pipefail
TENABLE_URL="\${TENABLE_URL:?}"
TOKEN="\${TENABLE_TOKEN:?}"

curl -s -H "X-ApiKeys: $TOKEN" \\
  "$TENABLE_URL/vulns?severity=critical,high&state=open" \\
  | jq -r '.vulnerabilities[] |
    [.cve, .cvss_base_score, .published, .asset.hostname] | @tsv' \\
  | while IFS=$'\\t' read -r CVE SCORE PUB HOST; do
      DAYS=$(( ( $(date +%s) - $(date -d "$PUB" +%s) ) / 86400 ))
      SLA=$(awk -v s="$SCORE" 'BEGIN{ if(s>=9) print 7; else if(s>=7) print 30; else print 90 }')
      LEFT=$(( SLA - DAYS ))
      printf "%s\\t%s\\t%s\\t%d days left\\n" "$CVE" "$SCORE" "$HOST" "$LEFT"
    done`,
    stepsPt: [
      "Passo 1: pedir API token ao admin do Tenable.",
      "Passo 2: extrair CVEs abertos por severidade.",
      "Passo 3: calcular dias desde publicação e SLA tier.",
      "Passo 4: filtrar os que têm <0 dias (breach) para reporting.",
      "Passo 5: enviar lista para o canal #vuln-mgmt diariamente.",
    ],
    stepsEn: [
      "Step 1: request API token from Tenable admin.",
      "Step 2: extract open CVEs by severity.",
      "Step 3: compute days since publication and SLA tier.",
      "Step 4: filter those with <0 days (breach) for reporting.",
      "Step 5: send daily list to #vuln-mgmt channel.",
    ],
  },

  windowsExample: {
    title: "Mapear CVEs e SLA em PowerShell (Defender for Endpoint)",
    purposePt: "Usa o Microsoft Defender for Endpoint API para listar vulnerabilidades e calcular SLA.",
    purposeEn: "Uses Microsoft Defender for Endpoint API to list vulnerabilities and compute SLA.",
    code: `# Vuln-Sla.ps1
$token = $env:MDE_TOKEN
$headers = @{ Authorization = "Bearer $token" }

$vulns = Invoke-RestMethod -Headers $headers \`
  -Uri 'https://api.securitycenter.microsoft.com/api/vulnerabilities?$filter=severity eq ''Critical''' 

$vulns.value | ForEach-Object {
  $days = ((Get-Date) - [datetime]$_.publishedOn).Days
  $sla  = if ($_.cvssV3 -ge 9) { 7 } elseif ($_.cvssV3 -ge 7) { 30 } else { 90 }
  [pscustomobject]@{ CVE=$_.id; Score=$_.cvssV3; DaysOpen=$days; DaysLeft=($sla-$days) }
} | Export-Csv -NoTypeInformation 'C:\\VM\\vuln_sla.csv'`,
    stepsPt: [
      "Passo 1: registar app no Entra ID com Vulnerability.Read.All.",
      "Passo 2: obter token via client credentials.",
      "Passo 3: extrair CVEs Critical do tenant.",
      "Passo 4: calcular dias desde publicação e SLA.",
      "Passo 5: importar CSV no Power BI para dashboard CISO.",
    ],
    stepsEn: [
      "Step 1: register app in Entra ID with Vulnerability.Read.All.",
      "Step 2: obtain token via client credentials.",
      "Step 3: pull Critical CVEs from tenant.",
      "Step 4: compute days since publication and SLA.",
      "Step 5: import CSV into Power BI for CISO dashboard.",
    ],
  },

  integrations: [
    { pt: "Tenable.io — query saved by SLA tier", en: "Tenable.io — saved query by SLA tier",
      categoryPt: "Scanner", categoryEn: "Scanner",
      descPt: "Filtro por CVSS + age para criar dashboards.", descEn: "Filter by CVSS + age to build dashboards." },
    { pt: "Qualys VMDR — Asset Tag + remediation tracking", en: "Qualys VMDR — Asset Tag + remediation tracking",
      categoryPt: "Scanner", categoryEn: "Scanner",
      descPt: "Tags por tier para SLA enforcement.", descEn: "Tags per tier for SLA enforcement." },
    { pt: "Rapid7 InsightVM — Remediation Project", en: "Rapid7 InsightVM — Remediation Project",
      categoryPt: "Scanner", categoryEn: "Scanner",
      descPt: "Projetos com deadline automático.", descEn: "Projects with automatic deadlines." },
    { pt: "DefectDojo — engagement por sprint", en: "DefectDojo — engagement per sprint",
      categoryPt: "AppSec", categoryEn: "AppSec",
      descPt: "Open-source para AppSec vulns.", descEn: "Open-source for AppSec vulns." },
    { pt: "ServiceNow — VR (Vulnerability Response) module", en: "ServiceNow — VR module",
      categoryPt: "ITSM", categoryEn: "ITSM",
      descPt: "SLA herdado da severidade CVSS.", descEn: "SLA inherited from CVSS severity." },
    { pt: "Jira — workflow remediation por tier", en: "Jira — remediation workflow per tier",
      categoryPt: "ITSM", categoryEn: "ITSM",
      descPt: "Automation rules por priority.", descEn: "Automation rules per priority." },
    { pt: "CISA KEV — feed JSON diário", en: "CISA KEV — daily JSON feed",
      categoryPt: "CTI", categoryEn: "CTI",
      descPt: "Cruzar com inventory para 14d SLA.", descEn: "Cross with inventory for 14d SLA." },
    { pt: "EPSS — Exploit Prediction (FIRST)", en: "EPSS — Exploit Prediction (FIRST)",
      categoryPt: "CTI", categoryEn: "CTI",
      descPt: "Priorização por probabilidade de exploit.", descEn: "Prioritise by exploit probability." },
    { pt: "Splunk — savedsearch SLA breach por host", en: "Splunk — SLA breach savedsearch per host",
      categoryPt: "SIEM", categoryEn: "SIEM",
      descPt: "Alerta quando >0 breaches.", descEn: "Alert when >0 breaches." },
    { pt: "Grafana — dashboard burndown por tier", en: "Grafana — burndown dashboard per tier",
      categoryPt: "Dashboards", categoryEn: "Dashboards",
      descPt: "Stack chart Critical/High/Medium.", descEn: "Stack chart Critical/High/Medium." },
  ],

  report: {
    filenameBase: "vuln-sla-report",
    titlePt: "Relatório de conformidade Vulnerability Mgmt",
    titleEn: "Vulnerability Management compliance report",
    subtitlePt: "Modelo editável conforme CVSS v3.1, CISA BOD 22-01 e ENISA",
    subtitleEn: "Editable template per CVSS v3.1, CISA BOD 22-01 and ENISA",
    legalNotice: "FIRST CVSS v3.1 · CISA BOD 22-01 · ENISA Vuln Disclosure",
    accent: [34, 211, 238],
    fields: [
      { key: "org", labelPt: "Organização", labelEn: "Organization", hintPt: "Nome legal completo.", hintEn: "Full legal name." },
      { key: "owner", labelPt: "VM Manager", labelEn: "VM Manager", hintPt: "Nome, função, email.", hintEn: "Name, role, email." },
      { key: "period", labelPt: "Período", labelEn: "Period", hintPt: "AAAA-MM.", hintEn: "YYYY-MM." },
      { key: "reportDate", labelPt: "Data de emissão", labelEn: "Issue date", type: "date", hintPt: "Data da assinatura.", hintEn: "Signing date." },
      { key: "scope", labelPt: "Âmbito", labelEn: "Scope", type: "textarea", full: true, rows: 3,
        hintPt: "Assets/redes incluídos, scanners usados, exclusões.", hintEn: "Assets/networks included, scanners used, exclusions." },
      { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4,
        hintPt: "Estado geral, top 3 vulns, ações chave.", hintEn: "Overall state, top 3 vulns, key actions." },
      { key: "csi", labelPt: "Melhoria contínua (CSI)", labelEn: "Continual improvement (CSI)", type: "textarea", full: true, rows: 3,
        hintPt: "Ações para reduzir breach rate.", hintEn: "Actions to reduce breach rate." },
    ],
    tables: [
      {
        key: "compliance", labelPt: "Conformidade por tier", labelEn: "Compliance by tier",
        addLabelPt: "Adicionar tier", addLabelEn: "Add tier",
        columns: [
          { key: "tier", labelPt: "Tier", labelEn: "Tier", hintPt: "Critical/High/Medium/Low/KEV", hintEn: "Critical/High/Medium/Low/KEV", width: "90px" },
          { key: "total", labelPt: "Total", labelEn: "Total", hintPt: "Vulns no período", hintEn: "Vulns in period", width: "80px" },
          { key: "remediated", labelPt: "Remediadas", labelEn: "Remediated", hintPt: "Dentro do SLA", hintEn: "Within SLA", width: "100px" },
          { key: "breach", labelPt: "Breach", labelEn: "Breach", hintPt: "Fora do SLA", hintEn: "Outside SLA", width: "80px" },
          { key: "pct", labelPt: "% Conforme", labelEn: "% Compliant", hintPt: "Alvo ≥95%", hintEn: "Target ≥95%", width: "100px" },
        ],
        pdfWidths: [0.5, 0.4, 0.6, 0.4, 0.6],
      },
      {
        key: "top", labelPt: "Top vulnerabilidades", labelEn: "Top vulnerabilities",
        addLabelPt: "Adicionar CVE", addLabelEn: "Add CVE",
        columns: [
          { key: "cve", labelPt: "CVE", labelEn: "CVE", hintPt: "CVE-AAAA-NNNN", hintEn: "CVE-YYYY-NNNN", width: "130px" },
          { key: "cvss", labelPt: "CVSS", labelEn: "CVSS", hintPt: "0–10", hintEn: "0–10", width: "70px" },
          { key: "asset", labelPt: "Asset/grupo", labelEn: "Asset/group", hintPt: "Nome ou tag", hintEn: "Name or tag" },
          { key: "status", labelPt: "Estado", labelEn: "Status", hintPt: "OK / Breach / Exception", hintEn: "OK / Breach / Exception", width: "110px" },
          { key: "action", labelPt: "Ação", labelEn: "Action", hintPt: "Patch / WAF / Aceite", hintEn: "Patch / WAF / Accepted" },
        ],
        pdfWidths: [0.7, 0.4, 1.0, 0.6, 0.9],
      },
    ],
    pdfSections: [
      { headingPt: "1. Identificação", headingEn: "1. Identification", fieldKeys: ["org", "owner", "period", "reportDate"] },
      { headingPt: "2. Âmbito", headingEn: "2. Scope", bodyKey: "scope" },
      { headingPt: "3. Sumário executivo", headingEn: "3. Executive summary", bodyKey: "summary" },
      { headingPt: "4. Conformidade por tier", headingEn: "4. Compliance by tier", tableKey: "compliance" },
      { headingPt: "5. Top vulnerabilidades", headingEn: "5. Top vulnerabilities", tableKey: "top" },
      { headingPt: "6. Melhoria contínua", headingEn: "6. Continual improvement", bodyKey: "csi" },
    ],
  },

  explanation: {
    whatPt: "Calculadora CVSS→prazo e modelo de relatório de conformidade do Vulnerability Mgmt.",
    whatEn: "CVSS→deadline calculator and Vulnerability Management compliance report template.",
    whatBulletsPt: ["Mapeia CVSS em SLA (7/30/90/180d).", "Inclui exceção CISA KEV (14d).", "Modelo editável PT/EN com export PDF/CSV."],
    whatBulletsEn: ["Maps CVSS to SLA (7/30/90/180d).", "Includes CISA KEV exception (14d).", "Editable PT/EN template with PDF/CSV export."],
    preventsPt: "Evita exposição prolongada a CVEs exploradas e incumprimento contratual.",
    preventsEn: "Prevents prolonged exposure to exploited CVEs and contract breaches.",
    preventsBulletsPt: ["Ransomware via CVE Critical não corrigida.", "Multas de fornecedores que exigem SLA VM.", "Achados de auditoria ISO 27001 A.8.8."],
    preventsBulletsEn: ["Ransomware via uncorrected Critical CVE.", "Supplier fines requiring VM SLAs.", "ISO 27001 A.8.8 audit findings."],
    howToPt: "Insere o CVSS, obtém o SLA, prioriza tickets e reporta mensalmente.",
    howToEn: "Enter the CVSS, get the SLA, prioritise tickets and report monthly.",
    howToBulletsPt: [
      "Abre a Calculadora e insere o CVSS base score.",
      "Configura scanner e ITSM no Setup.",
      "Revê as 15 regras antes de fechar tickets.",
      "Adapta scripts Linux/Windows ao teu scanner.",
      "Preenche o modelo e exporta PDF mensalmente.",
      "Arquiva o CSV no risk register.",
    ],
    howToBulletsEn: [
      "Open the Calculator and enter the CVSS base score.",
      "Configure scanner and ITSM in Setup.",
      "Review the 15 rules before closing tickets.",
      "Adapt Linux/Windows scripts to your scanner.",
      "Fill the template and export the PDF monthly.",
      "Archive the CSV in the risk register.",
    ],
  },
};
