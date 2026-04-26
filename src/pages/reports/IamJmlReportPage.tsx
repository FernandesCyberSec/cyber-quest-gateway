import SimpleReportPage from "./SimpleReportPage";

export default function IamJmlReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iam_jml_audit",
        titlePt: "IAM — Auditoria do Processo Joiners/Movers/Leavers (JML)",
        titleEn: "IAM — Joiners/Movers/Leavers (JML) Audit",
        legalNotice: "ISO 27001 A.5.16/A.5.18 · NIST SP 800-53 AC-2",
        pdfSubtitle: "JML Process Audit",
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
                    labelPt: "IAM Auditor / HR liaison",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "period",
                    labelPt: "Período coberto",
                    labelEn: "Period covered",
                    placeholder: "Ex: 2026-Q1 (01/01 a 31/03)"
          },
          {
                    key: "reportDate",
                    labelPt: "Data do relatório",
                    labelEn: "Report date",
                    type: "date"
          },
          {
                    key: "tooling",
                    labelPt: "Ferramentas IGA/IDM",
                    labelEn: "IGA/IDM tooling",
                    placeholder: "SailPoint/Saviynt/Okta IGA/Microsoft Entra Lifecycle"
          },
          {
                    key: "executiveSummary",
                    labelPt: "Sumário executivo",
                    labelEn: "Executive summary",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Resumo de 5-10 linhas legível por gestores: contexto, principais conclusões, decisão recomendada."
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
                    key: "metrics",
                    labelPt: "Métricas JML",
                    labelEn: "JML metrics",
                    addLabelPt: "Adicionar métrica",
                    addLabelEn: "Add metric",
                    columns: [
                              {
                                        key: "metric",
                                        labelPt: "Métrica",
                                        labelEn: "Metric",
                                        placeholder: "Tempo provisionamento, leavers offboarded em 24h, contas órfãs"
                              },
                              {
                                        key: "value",
                                        labelPt: "Valor",
                                        labelEn: "Value",
                                        width: "100px"
                              },
                              {
                                        key: "target",
                                        labelPt: "Alvo",
                                        labelEn: "Target",
                                        width: "100px"
                              },
                              {
                                        key: "exceptions",
                                        labelPt: "Exceções",
                                        labelEn: "Exceptions"
                              }
                    ],
                    pdfWidths: [
                              2,
                              0.7,
                              0.7,
                              1.6
                    ]
          },
          {
                    key: "orphans",
                    labelPt: "Contas órfãs/inativas",
                    labelEn: "Orphan/inactive accounts",
                    addLabelPt: "Adicionar conta",
                    addLabelEn: "Add account",
                    columns: [
                              {
                                        key: "account",
                                        labelPt: "Conta",
                                        labelEn: "Account"
                              },
                              {
                                        key: "system",
                                        labelPt: "Sistema",
                                        labelEn: "System"
                              },
                              {
                                        key: "lastSeen",
                                        labelPt: "Último login",
                                        labelEn: "Last login",
                                        width: "120px"
                              },
                              {
                                        key: "action",
                                        labelPt: "Ação",
                                        labelEn: "Action",
                                        width: "150px"
                              }
                    ],
                    pdfWidths: [
                              1.5,
                              1.3,
                              0.8,
                              1.2
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "period",
                              "reportDate",
                              "tooling"
                    ]
          },
          {
                    heading: "2. Executive summary",
                    bodyKey: "executiveSummary"
          },
          {
                    heading: "3. JML metrics",
                    tableKey: "metrics"
          },
          {
                    heading: "4. Orphan accounts",
                    tableKey: "orphans"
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
