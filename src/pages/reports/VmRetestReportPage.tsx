import SimpleReportPage from "./SimpleReportPage";

export default function VmRetestReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "vm_pen_test_retest",
        titlePt: "Retest de Vulnerabilidades / Validação de Remediação",
        titleEn: "Vulnerability Retest / Remediation Validation",
        legalNotice: "PTES · OWASP Testing Guide v4 · NIST SP 800-115 §6.5",
        pdfSubtitle: "Vulnerability Retest / Validation",
        accent: [245, 158, 11],
        orgKey: "organization",
        authorKey: "author",
        fields: [
          {
                    key: "organization",
                    labelPt: "Organização",
                    labelEn: "Organization",
                    placeholder: "Ex: Acme Lda. — NIPC 500000000, Lisboa"
          },
          {
                    key: "author",
                    labelPt: "VM/Pentester",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "reference",
                    labelPt: "Referência interna",
                    labelEn: "Internal reference",
                    placeholder: "Ex: REL-2026-001 — código único de rastreabilidade"
          },
          {
                    key: "reportDate",
                    labelPt: "Data do relatório",
                    labelEn: "Report date",
                    type: "date"
          },
          {
                    key: "originalEngagement",
                    labelPt: "Engagement original (ref)",
                    labelEn: "Original engagement (ref)"
          },
          {
                    key: "scope",
                    labelPt: "Âmbito do retest",
                    labelEn: "Retest scope",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "summary",
                    labelPt: "Sumário",
                    labelEn: "Summary",
                    type: "textarea",
                    full: true,
                    rows: 3
          },
          {
                    key: "conclusions",
                    labelPt: "Conclusões e recomendações",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          }
],
        tables: [
          {
                    key: "findings",
                    labelPt: "Findings revalidados",
                    labelEn: "Revalidated findings",
                    addLabelPt: "Adicionar finding",
                    addLabelEn: "Add finding",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "70px"
                              },
                              {
                                        key: "title",
                                        labelPt: "Título",
                                        labelEn: "Title"
                              },
                              {
                                        key: "originalSev",
                                        labelPt: "Sev. orig.",
                                        labelEn: "Orig. sev.",
                                        width: "100px"
                              },
                              {
                                        key: "result",
                                        labelPt: "Resultado retest",
                                        labelEn: "Retest result",
                                        width: "150px",
                                        placeholder: "Fixed/Partial/Open/Re-introduced"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence"
                              },
                              {
                                        key: "newSev",
                                        labelPt: "Sev. residual",
                                        labelEn: "Residual sev.",
                                        width: "120px"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              1.5,
                              0.7,
                              0.9,
                              1.7,
                              0.7
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "reference",
                              "reportDate",
                              "originalEngagement"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Summary",
                    bodyKey: "summary"
          },
          {
                    heading: "4. Findings",
                    tableKey: "findings"
          },
          {
                    heading: "5. Conclusions",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
