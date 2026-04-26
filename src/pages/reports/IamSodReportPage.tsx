import SimpleReportPage from "./SimpleReportPage";

export default function IamSodReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iam_segregation_of_duties",
        titlePt: "IAM — Segregação de Funções (SoD)",
        titleEn: "IAM — Segregation of Duties (SoD)",
        legalNotice: "COSO · ISACA SoD · ISO 27001 A.5.3 · SOX 404",
        pdfSubtitle: "Segregation of Duties Analysis",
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
                    labelPt: "Internal Audit / IAM",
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
                    key: "scope",
                    labelPt: "Âmbito (sistemas)",
                    labelEn: "Scope (systems)",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "matrix",
                    labelPt: "Matriz de conflitos usada",
                    labelEn: "Conflict matrix used",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Lista pares de funções incompatíveis (ex: criar fornecedor + aprovar pagamento)."
          },
          {
                    key: "conclusions",
                    labelPt: "Conclusões e recomendações",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          },
          {
                    key: "nextReview",
                    labelPt: "Próxima revisão",
                    labelEn: "Next review",
                    type: "date"
          }
],
        tables: [
          {
                    key: "conflicts",
                    labelPt: "Conflitos identificados",
                    labelEn: "Identified conflicts",
                    addLabelPt: "Adicionar conflito",
                    addLabelEn: "Add conflict",
                    columns: [
                              {
                                        key: "user",
                                        labelPt: "Utilizador",
                                        labelEn: "User"
                              },
                              {
                                        key: "rolesA",
                                        labelPt: "Funções A",
                                        labelEn: "Roles A"
                              },
                              {
                                        key: "rolesB",
                                        labelPt: "Funções B (conflito)",
                                        labelEn: "Roles B (conflict)"
                              },
                              {
                                        key: "risk",
                                        labelPt: "Risco",
                                        labelEn: "Risk",
                                        width: "80px"
                              },
                              {
                                        key: "mitigation",
                                        labelPt: "Mitigação",
                                        labelEn: "Mitigation"
                              }
                    ],
                    pdfWidths: [
                              1,
                              1.4,
                              1.4,
                              0.5,
                              1.7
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
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Conflict matrix",
                    bodyKey: "matrix"
          },
          {
                    heading: "4. Conflicts",
                    tableKey: "conflicts"
          },
          {
                    heading: "5. Conclusions",
                    bodyKey: "conclusions"
          },
          {
                    heading: "6. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
