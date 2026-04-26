import SimpleReportPage from "./SimpleReportPage";

export default function AuditWorkpapersReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "audit_workpapers",
        titlePt: "Audit Workpapers — Papéis de Trabalho",
        titleEn: "Audit Workpapers",
        legalNotice: "IIA Standards 2330 · ISO 19011:2018 §6.6",
        pdfSubtitle: "Audit Workpapers / Evidence Pack",
        accent: [16, 185, 129],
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
                    labelPt: "Lead auditor",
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
                    key: "engagement",
                    labelPt: "Engagement",
                    labelEn: "Engagement",
                    placeholder: "Nome/ID do engagement"
          },
          {
                    key: "objective",
                    labelPt: "Objetivo do teste",
                    labelEn: "Test objective",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "samplingMethod",
                    labelPt: "Método de amostragem",
                    labelEn: "Sampling method",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Statistical/Judgmental, tamanho, critério."
          },
          {
                    key: "result",
                    labelPt: "Resultado e conclusão do teste",
                    labelEn: "Test result & conclusion",
                    type: "textarea",
                    full: true,
                    rows: 4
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
                    key: "evidence",
                    labelPt: "Inventário de evidências",
                    labelEn: "Evidence inventory",
                    addLabelPt: "Adicionar evidência",
                    addLabelEn: "Add evidence",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "70px",
                                        placeholder: "WP-001"
                              },
                              {
                                        key: "type",
                                        labelPt: "Tipo",
                                        labelEn: "Type",
                                        width: "120px",
                                        placeholder: "Documento/Screenshot/Query/Entrevista"
                              },
                              {
                                        key: "source",
                                        labelPt: "Fonte",
                                        labelEn: "Source"
                              },
                              {
                                        key: "date",
                                        labelPt: "Data",
                                        labelEn: "Date",
                                        width: "100px"
                              },
                              {
                                        key: "hash",
                                        labelPt: "Hash SHA-256",
                                        labelEn: "SHA-256 hash",
                                        placeholder: "Para integridade"
                              },
                              {
                                        key: "obtainedBy",
                                        labelPt: "Obtido por",
                                        labelEn: "Obtained by",
                                        width: "120px"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              0.8,
                              1.4,
                              0.6,
                              1.6,
                              0.7
                    ]
          },
          {
                    key: "tests",
                    labelPt: "Testes executados",
                    labelEn: "Tests executed",
                    addLabelPt: "Adicionar teste",
                    addLabelEn: "Add test",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "70px"
                              },
                              {
                                        key: "control",
                                        labelPt: "Controlo",
                                        labelEn: "Control"
                              },
                              {
                                        key: "procedure",
                                        labelPt: "Procedimento",
                                        labelEn: "Procedure"
                              },
                              {
                                        key: "sampleSize",
                                        labelPt: "Amostra",
                                        labelEn: "Sample size",
                                        width: "90px"
                              },
                              {
                                        key: "exceptions",
                                        labelPt: "Exceções",
                                        labelEn: "Exceptions",
                                        width: "90px"
                              },
                              {
                                        key: "result",
                                        labelPt: "Resultado",
                                        labelEn: "Result",
                                        width: "120px"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              1,
                              1.7,
                              0.5,
                              0.5,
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
                              "engagement",
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Test objective",
                    bodyKey: "objective"
          },
          {
                    heading: "3. Sampling method",
                    bodyKey: "samplingMethod"
          },
          {
                    heading: "4. Evidence inventory",
                    tableKey: "evidence"
          },
          {
                    heading: "5. Tests executed",
                    tableKey: "tests"
          },
          {
                    heading: "6. Result & conclusion",
                    bodyKey: "result"
          },
          {
                    heading: "7. Recommendations",
                    bodyKey: "conclusions"
          },
          {
                    heading: "8. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
