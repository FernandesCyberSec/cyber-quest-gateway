import type { MetricToolMeta } from "../../components/MetricToolCenterPage";

export const PATCH_SLA_META: MetricToolMeta = {
  key: "itsm.sla.patch",
  family: "sla",
  titlePt: "Conformidade de patching",
  titleEn: "Patch SLA compliance",
  subtitlePt:
    "Calculadora de % de endpoints/servers patchados dentro do SLA (Críticos ≤7d, Altos ≤30d), alinhada a CIS Control 7, ENISA Patch Mgmt e CISA BOD 22-01.",
  subtitleEn:
    "Calculator of % endpoints/servers patched within SLA (Critical ≤7d, High ≤30d), aligned with CIS Control 7, ENISA Patch Mgmt and CISA BOD 22-01.",
  tagline: "ITSM · SLA · Patch",
  accentColor: "#22d3ee",
  norms: ["CIS Control 7", "ENISA Patch Mgmt 2024", "ISO/IEC 27001 A.8.8", "CISA BOD 22-01"],
  officialUrl: "https://www.cisecurity.org/controls/continuous-vulnerability-management",

  summaryPt:
    "Mede a percentagem de patches Críticos e Altos aplicados dentro do SLA contratado. Calibra o programa de patch management (WSUS/SCCM/Intune/Tanium/Ansible) e suporta auditorias ISO 27001 e NIS2.\n\nUsa-a no comité mensal de IT Operations e na revisão de riscos.",
  summaryEn:
    "Measures the percentage of Critical and High patches applied within contracted SLAs. Calibrates the patch management program (WSUS/SCCM/Intune/Tanium/Ansible) and supports ISO 27001 and NIS2 audits.\n\nUse in the monthly IT Operations committee and risk review.",

  setup: {
    prereqsPt:
      "Requer: (a) inventário CMDB atualizado; (b) patch tool (WSUS/SCCM/Intune/Tanium/Ansible) com reporting; (c) scanner para validação; (d) janela de maintenance window definida.",
    prereqsEn:
      "Requires: (a) up-to-date CMDB inventory; (b) patch tool (WSUS/SCCM/Intune/Tanium/Ansible) with reporting; (c) scanner for validation; (d) defined maintenance window.",
    fields: [
      { pt: "Tool de patching", en: "Patch tool", example: "Intune / Tanium / Ansible", helpPt: "Fonte de verdade.", helpEn: "Source of truth." },
      { pt: "Scanner de validação", en: "Validation scanner", example: "Tenable / Qualys", helpPt: "Confirma aplicação.", helpEn: "Confirms application." },
      { pt: "Janela de manutenção", en: "Maintenance window", example: "Sábado 02:00–06:00", helpPt: "Mensal/semanal.", helpEn: "Monthly/weekly." },
      { pt: "Tier de assets", en: "Asset tiering", example: "Tier1 prod, Tier2 staging, Tier3 dev", helpPt: "SLA pode variar.", helpEn: "SLA may vary." },
      { pt: "Exceções aprovadas", en: "Approved exceptions", example: "Owner-signed + expira em 90d", helpPt: "Mantidas no risk register.", helpEn: "Kept in risk register." },
      { pt: "Janela de reporting", en: "Reporting window", example: "Mensal rolling 30d", helpPt: "Consistente entre meses.", helpEn: "Consistent across months." },
    ],
  },

  rules: [
    { pt: "Críticos — aplicar em ≤7 dias após release", en: "Critical — apply within 7 days of release",
      descPt: "Inclui patches out-of-band do vendor.",
      descEn: "Includes vendor out-of-band patches.",
      stepsPt: ["Receber boletim do vendor.", "Validar em staging em 48h.", "Aprovar emergency change.", "Aplicar e re-scan."],
      stepsEn: ["Receive vendor bulletin.", "Validate in staging within 48h.", "Approve emergency change.", "Apply and re-scan."] },
    { pt: "Altos — aplicar em ≤30 dias", en: "High — apply within 30 days",
      descPt: "Janela de manutenção mensal padrão.", descEn: "Standard monthly maintenance window.",
      stepsPt: ["Agendar na janela mensal.", "Validar dependências.", "Aplicar em ondas (pilot→broad).", "Confirmar com scanner."],
      stepsEn: ["Schedule in the monthly window.", "Validate dependencies.", "Roll out in waves (pilot→broad).", "Confirm with scanner."] },
    { pt: "Médios — aplicar em ≤90 dias", en: "Medium — apply within 90 days", descPt: "Trimestral.", descEn: "Quarterly.",
      stepsPt: ["Agrupar no ciclo trimestral.", "Priorizar por exposição.", "Aplicar com change normal.", "Atualizar inventário."],
      stepsEn: ["Group into the quarterly cycle.", "Prioritise by exposure.", "Apply via normal change.", "Update inventory."] },
    { pt: "KEV (CISA) — aplicar em ≤14 dias", en: "KEV (CISA) — apply within 14 days",
      descPt: "Independente do CVSS.", descEn: "Regardless of CVSS.",
      stepsPt: ["Monitorizar feed CISA KEV diariamente.", "Mapear CVEs ao inventário.", "Abrir emergency change.", "Aplicar e validar em ≤14 dias."],
      stepsEn: ["Monitor CISA KEV feed daily.", "Map CVEs to inventory.", "Open emergency change.", "Apply and validate within 14 days."] },
    { pt: "Cobertura ≥95% em assets Tier1", en: "≥95% coverage on Tier1 assets",
      descPt: "Endpoints e servers de produção.", descEn: "Production endpoints and servers.",
      stepsPt: ["Definir Tier1 no CMDB.", "Medir compliance via scanner.", "Reportar gap a asset owners.", "Forçar remediação."],
      stepsEn: ["Define Tier1 in CMDB.", "Measure compliance via scanner.", "Report gap to asset owners.", "Force remediation."] },
    { pt: "Validar com scanner pós-patch", en: "Validate with post-patch scanner",
      descPt: "Re-scan obrigatório antes de fechar ticket.", descEn: "Mandatory re-scan before ticket closure.",
      stepsPt: ["Agendar re-scan autenticado.", "Verificar ausência do CVE.", "Anexar relatório ao change.", "Encerrar ticket."],
      stepsEn: ["Schedule authenticated re-scan.", "Verify CVE absence.", "Attach report to change.", "Close ticket."] },
    { pt: "Roll-back plan documentado para Críticos", en: "Documented roll-back plan for Critical",
      descPt: "Snapshot/backup antes de aplicar.", descEn: "Snapshot/backup before applying.",
      stepsPt: ["Tirar snapshot/backup.", "Documentar passos de roll-back.", "Validar com teste em staging.", "Anexar ao change record."],
      stepsEn: ["Take snapshot/backup.", "Document roll-back steps.", "Validate via staging test.", "Attach to change record."] },
    { pt: "Compensating control quando patch atrasa", en: "Compensating control when patch is delayed",
      descPt: "WAF, isolation, network segmentation.", descEn: "WAF, isolation, network segmentation.",
      stepsPt: ["Identificar risco residual.", "Aplicar WAF/IPS/segmentation.", "Documentar mitigação.", "Rever quando patch estiver disponível."],
      stepsEn: ["Identify residual risk.", "Apply WAF/IPS/segmentation.", "Document mitigation.", "Review once patch is available."] },
    { pt: "Exceções com owner-signed + expiração", en: "Exceptions with owner-signed + expiry",
      descPt: "Máximo 90 dias, revisão obrigatória.", descEn: "Max 90 days, mandatory review.",
      stepsPt: ["Justificar a exceção por escrito.", "Obter assinatura do owner + CISO.", "Definir expiração ≤90 dias.", "Rever obrigatoriamente antes de renovar."],
      stepsEn: ["Document exception justification.", "Get owner + CISO sign-off.", "Set expiry ≤90 days.", "Mandatory review before renewing."] },
    { pt: "Reportar mensalmente por tier", en: "Report monthly per tier",
      descPt: "Trend chart Critical/High por mês.", descEn: "Critical/High trend chart per month.",
      stepsPt: ["Extrair compliance % por tier.", "Construir trend mensal.", "Apresentar ao SteerCo.", "Acionar planos para gaps."],
      stepsEn: ["Extract compliance % per tier.", "Build monthly trend.", "Present to SteerCo.", "Trigger gap action plans."] },
    { pt: "Patch Tuesday calendar sincronizado", en: "Patch Tuesday calendar synced",
      descPt: "Microsoft 2ª terça do mês.", descEn: "Microsoft 2nd Tuesday of the month.",
      stepsPt: ["Subscrever calendário do vendor.", "Bloquear janela com antecedência.", "Notificar utilizadores.", "Acompanhar boletins emitidos."],
      stepsEn: ["Subscribe to vendor calendar.", "Block window in advance.", "Notify users.", "Track issued bulletins."] },
    { pt: "Test ring para reduzir risco", en: "Test ring to reduce risk",
      descPt: "Pilot group → broader → all.", descEn: "Pilot group → broader → all.",
      stepsPt: ["Definir grupo pilot (5–10%).", "Aplicar e monitorizar 48h.", "Expandir para broad (50%).", "Roll out 100%."],
      stepsEn: ["Define pilot group (5–10%).", "Apply and monitor 48h.", "Expand to broad (50%).", "Roll out 100%."] },
    { pt: "Auto-remediation em endpoints managed", en: "Auto-remediation on managed endpoints",
      descPt: "Intune autopatch ou Tanium.", descEn: "Intune autopatch or Tanium.",
      stepsPt: ["Configurar políticas autopatch.", "Definir maintenance window.", "Monitorizar success rate.", "Investigar falhas."],
      stepsEn: ["Configure autopatch policies.", "Set maintenance window.", "Monitor success rate.", "Investigate failures."] },
    { pt: "Auditar 10% dos tickets de exceção", en: "Audit 10% of exception tickets",
      descPt: "Garante justificação adequada.", descEn: "Ensures adequate justification.",
      stepsPt: ["Sortear 10% das exceções abertas.", "Validar evidência e assinatura.", "Documentar não-conformidades.", "Reportar a auditoria interna."],
      stepsEn: ["Sample 10% of open exceptions.", "Validate evidence and sign-off.", "Document non-conformities.", "Report to internal audit."] },
    { pt: "Comunicar utilizadores antes de reboot forçado", en: "Notify users before forced reboot",
      descPt: "48h de aviso para Tier1.", descEn: "48h notice for Tier1.",
      stepsPt: ["Programar comunicação 48h antes.", "Enviar via email + Teams.", "Permitir adiamento até deadline.", "Forçar reboot na janela acordada."],
      stepsEn: ["Schedule comms 48h ahead.", "Send via email + Teams.", "Allow deferral up to deadline.", "Force reboot in the agreed window."] },
  ],

  linuxExample: {
    title: "Auditar conformidade patch com Ansible + Tenable",
    purposePt: "Inventaria pacotes upgradable nos hosts Linux e cruza com CVEs do Tenable.",
    purposeEn: "Inventories upgradable packages on Linux hosts and crosses with Tenable CVEs.",
    code: `#!/usr/bin/env bash
# patch_audit.sh — auditar % de hosts patchados
set -euo pipefail

# Ansible: lista de hosts com updates pendentes
ansible all -i inventory.ini -m shell \\
  -a "apt list --upgradable 2>/dev/null | grep -c upgradable" \\
  > /tmp/pending.txt

# Conta hosts compliant (0 pending)
TOTAL=$(wc -l < /tmp/pending.txt)
OK=$(awk '/^\\s*0\\s*$/{c++} END{print c+0}' /tmp/pending.txt)
PCT=$(awk -v o=$OK -v t=$TOTAL 'BEGIN{printf "%.1f", (o/t)*100}')

echo "Patch compliance: $OK/$TOTAL ($PCT%)"
[ "$(echo "$PCT < 95" | bc)" -eq 1 ] && echo "❌ Below SLA threshold (95%)"`,
    stepsPt: [
      "Passo 1: configurar inventory Ansible com hosts Tier1.",
      "Passo 2: correr semanalmente via cron + relay para Slack.",
      "Passo 3: cruzar hosts non-compliant com CVE feed.",
      "Passo 4: abrir tickets ITSM automaticamente para hosts <SLA.",
      "Passo 5: alimentar Grafana com a percentagem semanal.",
    ],
    stepsEn: [
      "Step 1: configure Ansible inventory with Tier1 hosts.",
      "Step 2: run weekly via cron + Slack relay.",
      "Step 3: cross non-compliant hosts with CVE feed.",
      "Step 4: auto-open ITSM tickets for hosts <SLA.",
      "Step 5: feed Grafana with the weekly percentage.",
    ],
  },

  windowsExample: {
    title: "Compliance Intune/WSUS em PowerShell",
    purposePt: "Extrai compliance via Microsoft Graph e calcula % por update ring.",
    purposeEn: "Pulls compliance via Microsoft Graph and computes % per update ring.",
    code: `# Patch-Compliance.ps1
$token = $env:GRAPH_TOKEN
$h = @{ Authorization = "Bearer $token" }

$devices = Invoke-RestMethod -Headers $h \`
  -Uri 'https://graph.microsoft.com/beta/deviceManagement/managedDevices?$select=deviceName,osVersion,lastSyncDateTime,complianceState'

$total = $devices.value.Count
$ok    = ($devices.value | Where-Object complianceState -eq 'compliant').Count
$pct   = [math]::Round(($ok/$total)*100, 1)

[pscustomobject]@{
  Total=$total; Compliant=$ok; Percent=$pct;
  Status= if ($pct -ge 95) {'OK'} elseif ($pct -ge 85) {'WARN'} else {'BREACH'}
} | Export-Csv -NoTypeInformation 'C:\\Patch\\compliance.csv'`,
    stepsPt: [
      "Passo 1: app registration Entra ID com DeviceManagementManagedDevices.Read.All.",
      "Passo 2: obter token via client credentials.",
      "Passo 3: extrair complianceState de todos os devices.",
      "Passo 4: calcular % e classificar OK/WARN/BREACH.",
      "Passo 5: agendar via Task Scheduler diariamente.",
    ],
    stepsEn: [
      "Step 1: Entra ID app registration with DeviceManagementManagedDevices.Read.All.",
      "Step 2: obtain token via client credentials.",
      "Step 3: pull complianceState for all devices.",
      "Step 4: compute % and classify OK/WARN/BREACH.",
      "Step 5: schedule via Task Scheduler daily.",
    ],
  },

  integrations: [
    { pt: "Microsoft Intune — autopatch + reports", en: "Microsoft Intune — autopatch + reports",
      categoryPt: "Patching", categoryEn: "Patching",
      descPt: "Rings de update + compliance.", descEn: "Update rings + compliance." },
    { pt: "WSUS — classifications por SLA", en: "WSUS — classifications per SLA",
      categoryPt: "Patching", categoryEn: "Patching",
      descPt: "Approval workflow.", descEn: "Approval workflow." },
    { pt: "SCCM/MECM — software updates groups", en: "SCCM/MECM — software update groups",
      categoryPt: "Patching", categoryEn: "Patching",
      descPt: "Collections + deadlines.", descEn: "Collections + deadlines." },
    { pt: "Tanium — patch module com reporting", en: "Tanium — patch module with reporting",
      categoryPt: "Patching", categoryEn: "Patching",
      descPt: "Real-time inventory + apply.", descEn: "Real-time inventory + apply." },
    { pt: "Ansible — playbooks de update", en: "Ansible — update playbooks",
      categoryPt: "Patching", categoryEn: "Patching",
      descPt: "Linux/Unix orchestration.", descEn: "Linux/Unix orchestration." },
    { pt: "Tenable.io — scan de validação", en: "Tenable.io — validation scan",
      categoryPt: "Scanner", categoryEn: "Scanner",
      descPt: "Re-scan pós-patch.", descEn: "Post-patch re-scan." },
    { pt: "Qualys VMDR — patch deployment", en: "Qualys VMDR — patch deployment",
      categoryPt: "Scanner", categoryEn: "Scanner",
      descPt: "Patch + verify integrado.", descEn: "Integrated patch + verify." },
    { pt: "ServiceNow ITSM — change records", en: "ServiceNow ITSM — change records",
      categoryPt: "ITSM", categoryEn: "ITSM",
      descPt: "CR por janela mensal.", descEn: "CR per monthly window." },
    { pt: "Grafana — burndown por tier", en: "Grafana — burndown per tier",
      categoryPt: "Dashboards", categoryEn: "Dashboards",
      descPt: "Stack chart Critical/High/Medium.", descEn: "Stack chart Critical/High/Medium." },
    { pt: "Splunk — SLA breach savedsearch", en: "Splunk — SLA breach savedsearch",
      categoryPt: "SIEM", categoryEn: "SIEM",
      descPt: "Alerta diário ao CISO.", descEn: "Daily alert to CISO." },
  ],

  report: {
    filenameBase: "patch-sla-report",
    titlePt: "Relatório de conformidade de patching",
    titleEn: "Patch SLA compliance report",
    subtitlePt: "Modelo editável conforme CIS Control 7 e ENISA Patch Mgmt",
    subtitleEn: "Editable template per CIS Control 7 and ENISA Patch Mgmt",
    legalNotice: "CIS Control 7 · ENISA Patch Mgmt · ISO 27001 A.8.8",
    accent: [34, 211, 238],
    fields: [
      { key: "org", labelPt: "Organização", labelEn: "Organization", hintPt: "Nome legal.", hintEn: "Legal name." },
      { key: "owner", labelPt: "Patch Manager", labelEn: "Patch Manager", hintPt: "Nome e contacto.", hintEn: "Name and contact." },
      { key: "period", labelPt: "Período", labelEn: "Period", hintPt: "AAAA-MM.", hintEn: "YYYY-MM." },
      { key: "reportDate", labelPt: "Data de emissão", labelEn: "Issue date", type: "date", hintPt: "Data da assinatura.", hintEn: "Signing date." },
      { key: "scope", labelPt: "Âmbito", labelEn: "Scope", type: "textarea", full: true, rows: 3,
        hintPt: "Plataformas, tiers, janelas.", hintEn: "Platforms, tiers, windows." },
      { key: "summary", labelPt: "Sumário", labelEn: "Summary", type: "textarea", full: true, rows: 4,
        hintPt: "Estado geral, principais lacunas.", hintEn: "Overall state, main gaps." },
      { key: "csi", labelPt: "Melhoria contínua", labelEn: "Continual improvement", type: "textarea", full: true, rows: 3,
        hintPt: "Plano de ações próximo período.", hintEn: "Next-period action plan." },
    ],
    tables: [
      {
        key: "tiers", labelPt: "Conformidade por tier", labelEn: "Compliance per tier",
        addLabelPt: "Adicionar tier", addLabelEn: "Add tier",
        columns: [
          { key: "tier", labelPt: "Tier", labelEn: "Tier", hintPt: "Critical/High/Medium/KEV", hintEn: "Critical/High/Medium/KEV", width: "100px" },
          { key: "total", labelPt: "Hosts (total)", labelEn: "Hosts (total)", hintPt: "Universo", hintEn: "Universe", width: "100px" },
          { key: "ok", labelPt: "No SLA", labelEn: "Within SLA", hintPt: "Compliant", hintEn: "Compliant", width: "100px" },
          { key: "breach", labelPt: "Breach", labelEn: "Breach", hintPt: "Fora SLA", hintEn: "Outside SLA", width: "80px" },
          { key: "pct", labelPt: "% Conforme", labelEn: "% Compliant", hintPt: "Alvo ≥95%", hintEn: "Target ≥95%", width: "100px" },
        ],
        pdfWidths: [0.5, 0.5, 0.5, 0.4, 0.6],
      },
      {
        key: "exceptions", labelPt: "Exceções aprovadas", labelEn: "Approved exceptions",
        addLabelPt: "Adicionar exceção", addLabelEn: "Add exception",
        columns: [
          { key: "id", labelPt: "Ref.", labelEn: "Ref.", hintPt: "EXC-NNNN", hintEn: "EXC-NNNN", width: "100px" },
          { key: "asset", labelPt: "Asset/grupo", labelEn: "Asset/group", hintPt: "Nome ou tag", hintEn: "Name or tag" },
          { key: "reason", labelPt: "Justificação", labelEn: "Justification", hintPt: "Risco aceite + compensating", hintEn: "Accepted risk + compensating" },
          { key: "expiry", labelPt: "Expira em", labelEn: "Expires", hintPt: "AAAA-MM-DD", hintEn: "YYYY-MM-DD", width: "110px" },
          { key: "owner", labelPt: "Owner", labelEn: "Owner", hintPt: "Quem assina", hintEn: "Signer", width: "130px" },
        ],
        pdfWidths: [0.5, 0.9, 1.2, 0.6, 0.7],
      },
    ],
    pdfSections: [
      { headingPt: "1. Identificação", headingEn: "1. Identification", fieldKeys: ["org", "owner", "period", "reportDate"] },
      { headingPt: "2. Âmbito", headingEn: "2. Scope", bodyKey: "scope" },
      { headingPt: "3. Sumário", headingEn: "3. Summary", bodyKey: "summary" },
      { headingPt: "4. Conformidade por tier", headingEn: "4. Compliance per tier", tableKey: "tiers" },
      { headingPt: "5. Exceções", headingEn: "5. Exceptions", tableKey: "exceptions" },
      { headingPt: "6. Melhoria contínua", headingEn: "6. Continual improvement", bodyKey: "csi" },
    ],
  },

  explanation: {
    whatPt: "Calculadora de % patch compliance e modelo de relatório mensal.",
    whatEn: "Patch compliance % calculator and monthly report template.",
    whatBulletsPt: ["Mede compliance por tier.", "Integra Intune/WSUS/Tanium/Ansible.", "Suporta auditoria ISO 27001 A.8.8."],
    whatBulletsEn: ["Measures compliance per tier.", "Integrates Intune/WSUS/Tanium/Ansible.", "Supports ISO 27001 A.8.8 audit."],
    preventsPt: "Evita exposição a CVEs corrigíveis e achados de auditoria.",
    preventsEn: "Prevents exposure to fixable CVEs and audit findings.",
    preventsBulletsPt: ["Ransomware via patch em falta.", "Achados auditor externo.", "Cláusulas contratuais violadas."],
    preventsBulletsEn: ["Ransomware via missing patch.", "External auditor findings.", "Breached contractual clauses."],
    howToPt: "Mede semanalmente, reporta mensalmente e ajusta tooling.",
    howToEn: "Measure weekly, report monthly and adjust tooling.",
    howToBulletsPt: [
      "Abre a Calculadora e insere totais por tier.",
      "Configura tool de patching no Setup.",
      "Revê as 15 regras com IT Ops.",
      "Adapta scripts Linux/Windows ao teu inventário.",
      "Preenche o relatório e exporta PDF.",
      "Apresenta CSV no comité mensal.",
    ],
    howToBulletsEn: [
      "Open the Calculator and enter totals per tier.",
      "Configure patching tool in Setup.",
      "Review the 15 rules with IT Ops.",
      "Adapt Linux/Windows scripts to your inventory.",
      "Fill the report and export the PDF.",
      "Present the CSV in the monthly committee.",
    ],
  },
};
