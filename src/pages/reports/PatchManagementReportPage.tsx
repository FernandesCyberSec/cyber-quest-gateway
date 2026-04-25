import SimpleReportPage from "./SimpleReportPage";

export default function PatchManagementReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "patch_management_report",
        titlePt: "Patch Management — Relatório Mensal de Conformidade",
        titleEn: "Patch Management — Monthly Compliance Report",
        legalNotice: "NIST SP 800-40r4 · ISO 27001 A.8.8 · CIS Control 7 · NIS2 Art. 21(2)(e)",
        pdfSubtitle: "Monthly Patching Compliance Report",
        accent: [234, 88, 12],
        orgKey: "organization", authorKey: "owner",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Nome legal" },
          { key: "owner", labelPt: "Responsável (Patch Owner)", labelEn: "Responsible (Patch Owner)", placeholder: "Ex: VM Lead — Vulnerability Management" },
          { key: "period", labelPt: "Período do relatório", labelEn: "Reporting period", placeholder: "Ex: Abril 2026" },
          { key: "tooling", labelPt: "Ferramentas utilizadas", labelEn: "Tooling used", placeholder: "Ex: WSUS, Intune, Tanium, Qualys, Tenable.io, Ansible" },
          { key: "slaCritical", labelPt: "SLA — Crítico (CVSS ≥9)", labelEn: "SLA — Critical (CVSS ≥9)", placeholder: "Ex: 7 dias" },
          { key: "slaHigh", labelPt: "SLA — Alto (CVSS 7-8.9)", labelEn: "SLA — High (CVSS 7-8.9)", placeholder: "Ex: 30 dias" },
          { key: "slaMedium", labelPt: "SLA — Médio (CVSS 4-6.9)", labelEn: "SLA — Medium (CVSS 4-6.9)", placeholder: "Ex: 90 dias" },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4, placeholder: "Cobertura global, evolução vs. mês anterior, top sistemas em incumprimento, riscos prioritários." },
          { key: "exceptions", labelPt: "Exceções aprovadas (com prazo de revisão)", labelEn: "Approved exceptions (with review deadline)", type: "textarea", full: true, placeholder: "Lista patches adiados, justificação técnica/negocial, mitigação compensatória, owner e data de revisão." },
          { key: "recommendations", labelPt: "Recomendações", labelEn: "Recommendations", type: "textarea", full: true, placeholder: "Automatizar deploy, formalizar janela de manutenção, contratar suporte estendido, etc." },
        ],
        tables: [
          {
            key: "groups",
            labelPt: "Cobertura por grupo de ativos",
            labelEn: "Coverage by asset group",
            addLabelPt: "Adicionar grupo",
            addLabelEn: "Add group",
            columns: [
              { key: "group", labelPt: "Grupo", labelEn: "Group", placeholder: "Ex: Servers Windows" },
              { key: "total", labelPt: "Total", labelEn: "Total", width: "80px", placeholder: "120" },
              { key: "compliant", labelPt: "Em conformidade", labelEn: "Compliant", width: "100px", placeholder: "115" },
              { key: "pct", labelPt: "%", labelEn: "%", width: "70px", placeholder: "95.8" },
              { key: "openCritical", labelPt: "Críticas em aberto", labelEn: "Open critical", width: "100px", placeholder: "2" },
              { key: "comments", labelPt: "Comentários", labelEn: "Comments", placeholder: "Causas e plano" },
            ],
            pdfWidths: [1.4, 0.5, 0.7, 0.5, 0.7, 1.6],
          },
          {
            key: "topVulns",
            labelPt: "Top vulnerabilidades por remediar",
            labelEn: "Top vulnerabilities to remediate",
            addLabelPt: "Adicionar vulnerabilidade",
            addLabelEn: "Add vulnerability",
            columns: [
              { key: "cve", labelPt: "CVE", labelEn: "CVE", width: "140px", placeholder: "CVE-2026-1234" },
              { key: "cvss", labelPt: "CVSS", labelEn: "CVSS", width: "70px", placeholder: "9.8" },
              { key: "asset", labelPt: "Ativo afetado", labelEn: "Affected asset", placeholder: "Ex: srv-erp-prd-01" },
              { key: "exploit", labelPt: "Exploit conhecido?", labelEn: "Known exploit?", width: "120px", placeholder: "Sim/Não — KEV?" },
              { key: "deadline", labelPt: "Prazo SLA", labelEn: "SLA deadline", width: "110px", placeholder: "AAAA-MM-DD" },
              { key: "owner", labelPt: "Owner", labelEn: "Owner", width: "120px", placeholder: "Equipa" },
            ],
            pdfWidths: [1.0, 0.5, 1.6, 0.8, 0.8, 0.8],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "owner", "period", "tooling"] },
          { heading: "2. SLA targets", fieldKeys: ["slaCritical", "slaHigh", "slaMedium"] },
          { heading: "3. Executive summary", fieldKeys: ["summary"] },
          { heading: "4. Coverage by asset group", tableKey: "groups" },
          { heading: "5. Top vulnerabilities outstanding", tableKey: "topVulns" },
          { heading: "6. Exceptions", fieldKeys: ["exceptions"] },
          { heading: "7. Recommendations", fieldKeys: ["recommendations"] },
        ],
      }}
    />
  );
}
