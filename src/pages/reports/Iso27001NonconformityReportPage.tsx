import SimpleReportPage from "./SimpleReportPage";

export default function Iso27001NonconformityReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iso27001_nonconformity_capa",
        titlePt: "ISO 27001 — Não-Conformidades e Ações Corretivas (cl. 10.2)",
        titleEn: "ISO 27001 — Nonconformities & Corrective Actions (cl. 10.2)",
        legalNotice: "ISO/IEC 27001:2022 §10.2 · ISO 19011:2018",
        pdfSubtitle: "Nonconformity & CAPA Register",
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
                    labelPt: "Responsável da qualidade/ISMS",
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
                    key: "context",
                    labelPt: "Contexto da revisão",
                    labelEn: "Review context",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Origem das NCs: auditoria interna, externa, incidente, reclamação, monitorização contínua."
          },
          {
                    key: "rca_method",
                    labelPt: "Metodologia RCA usada",
                    labelEn: "RCA methodology used",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Ex: 5 Whys, Ishikawa (fishbone), análise de Pareto."
          },
          {
                    key: "summary_status",
                    labelPt: "Estado global",
                    labelEn: "Overall status",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Ex: '12 NCs abertas, 3 críticas, 8 dentro do prazo, 1 vencida.' Inclui tendências."
          },
          {
                    key: "conclusions",
                    labelPt: "Recomendações ao Comité ISMS",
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
                    key: "nonconformities",
                    labelPt: "Registo de não-conformidades",
                    labelEn: "Nonconformities register",
                    addLabelPt: "Adicionar NC",
                    addLabelEn: "Add NC",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "70px",
                                        placeholder: "NC-2026-001"
                              },
                              {
                                        key: "clause",
                                        labelPt: "Cláusula",
                                        labelEn: "Clause",
                                        width: "90px",
                                        placeholder: "Ex: A.5.15"
                              },
                              {
                                        key: "description",
                                        labelPt: "Descrição",
                                        labelEn: "Description",
                                        placeholder: "O que foi observado vs. requisito"
                              },
                              {
                                        key: "severity",
                                        labelPt: "Sev.",
                                        labelEn: "Sev.",
                                        width: "90px",
                                        placeholder: "Major/Minor/Obs"
                              },
                              {
                                        key: "rootCause",
                                        labelPt: "Causa raiz",
                                        labelEn: "Root cause",
                                        placeholder: "Resultado do RCA"
                              },
                              {
                                        key: "owner",
                                        labelPt: "Owner",
                                        labelEn: "Owner",
                                        width: "120px"
                              },
                              {
                                        key: "due",
                                        labelPt: "Prazo",
                                        labelEn: "Due",
                                        width: "100px"
                              },
                              {
                                        key: "status",
                                        labelPt: "Estado",
                                        labelEn: "Status",
                                        width: "90px",
                                        placeholder: "Aberta/Em curso/Fechada"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              0.5,
                              1.6,
                              0.5,
                              1.4,
                              0.7,
                              0.6,
                              0.6
                    ]
          },
          {
                    key: "actions",
                    labelPt: "Ações corretivas (CAPA)",
                    labelEn: "Corrective actions (CAPA)",
                    addLabelPt: "Adicionar ação",
                    addLabelEn: "Add action",
                    columns: [
                              {
                                        key: "ncId",
                                        labelPt: "NC",
                                        labelEn: "NC",
                                        width: "80px"
                              },
                              {
                                        key: "action",
                                        labelPt: "Ação",
                                        labelEn: "Action",
                                        placeholder: "Ação concreta a executar"
                              },
                              {
                                        key: "type",
                                        labelPt: "Tipo",
                                        labelEn: "Type",
                                        width: "120px",
                                        placeholder: "Correção/Corretiva/Preventiva"
                              },
                              {
                                        key: "owner",
                                        labelPt: "Owner",
                                        labelEn: "Owner",
                                        width: "120px"
                              },
                              {
                                        key: "verification",
                                        labelPt: "Verificação eficácia",
                                        labelEn: "Effectiveness check",
                                        placeholder: "Como será verificada (data, evidência)"
                              }
                    ],
                    pdfWidths: [
                              0.5,
                              1.8,
                              0.8,
                              0.7,
                              1.5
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
                    heading: "2. Context",
                    bodyKey: "context"
          },
          {
                    heading: "3. Overall status",
                    bodyKey: "summary_status"
          },
          {
                    heading: "4. Nonconformities register",
                    tableKey: "nonconformities"
          },
          {
                    heading: "5. RCA methodology",
                    bodyKey: "rca_method"
          },
          {
                    heading: "6. Corrective actions (CAPA)",
                    tableKey: "actions"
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
