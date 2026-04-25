import SimpleReportPage from "./SimpleReportPage";

export default function ExternalAuditFollowupReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "external_audit_followup",
        titlePt: "Auditoria Externa — Plano de Acompanhamento",
        titleEn: "External Audit — Follow-up Plan",
        legalNotice: "ISO 19011:2018 §6.7 · IIA IPPF 2500 · ISO 27001 §10.2",
        pdfSubtitle: "External Audit Findings — Corrective Action Plan",
        accent: [124, 58, 237],
        orgKey: "organization", authorKey: "responsible",
        fields: [
          { key: "organization", labelPt: "Organização auditada", labelEn: "Audited organization", placeholder: "Nome legal" },
          { key: "auditFirm", labelPt: "Entidade auditora", labelEn: "Audit firm", placeholder: "Ex: BSI, DNV, Bureau Veritas, Deloitte" },
          { key: "auditScope", labelPt: "Âmbito da auditoria", labelEn: "Audit scope", placeholder: "Ex: Certificação ISO 27001 — Sede Lisboa" },
          { key: "auditDate", labelPt: "Data da auditoria", labelEn: "Audit date", type: "date" },
          { key: "responsible", labelPt: "Responsável pelo seguimento", labelEn: "Follow-up owner", placeholder: "Ex: CISO João Silva" },
          { key: "summary", labelPt: "Resumo executivo dos achados", labelEn: "Executive summary of findings", type: "textarea", full: true, rows: 4, placeholder: "Ex: 2 NCs maiores, 5 NCs menores, 8 oportunidades de melhoria. Áreas mais afetadas: gestão de fornecedores e logging." },
        ],
        tables: [
          {
            key: "findings",
            labelPt: "Achados de auditoria",
            labelEn: "Audit findings",
            addLabelPt: "Adicionar achado",
            addLabelEn: "Add finding",
            columns: [
              { key: "id", labelPt: "Ref.", labelEn: "Ref.", width: "70px", placeholder: "NC-01" },
              { key: "type", labelPt: "Tipo", labelEn: "Type", width: "100px", placeholder: "NC maior / NC menor / OFI" },
              { key: "clause", labelPt: "Cláusula", labelEn: "Clause", width: "100px", placeholder: "A.5.19" },
              { key: "description", labelPt: "Descrição do achado", labelEn: "Finding description", placeholder: "Texto exato do auditor" },
              { key: "rootCause", labelPt: "Causa-raiz", labelEn: "Root cause", placeholder: "5 Whys / Ishikawa" },
              { key: "action", labelPt: "Ação corretiva", labelEn: "Corrective action", placeholder: "O quê e como" },
              { key: "owner", labelPt: "Owner", labelEn: "Owner", width: "120px", placeholder: "Nome do responsável" },
              { key: "deadline", labelPt: "Prazo", labelEn: "Deadline", width: "100px", placeholder: "AAAA-MM-DD" },
              { key: "evidence", labelPt: "Evidência prevista", labelEn: "Planned evidence", placeholder: "Ex: política assinada, screenshot, ticket" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "100px", placeholder: "Aberto / Em curso / Fechado" },
            ],
            pdfWidths: [0.5, 0.7, 0.6, 1.6, 1.0, 1.4, 0.8, 0.7, 1.2, 0.7],
          },
        ],
        pdfSections: [
          { heading: "1. Audit identification", fieldKeys: ["organization", "auditFirm", "auditScope", "auditDate", "responsible"] },
          { heading: "2. Executive summary", fieldKeys: ["summary"] },
          { heading: "3. Findings & corrective action plan", tableKey: "findings" },
        ],
      }}
    />
  );
}
