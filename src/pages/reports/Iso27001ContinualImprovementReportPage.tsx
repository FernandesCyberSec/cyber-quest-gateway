import SimpleReportPage from "./SimpleReportPage";

export default function Iso27001ContinualImprovementReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iso27001_continual_improvement",
        titlePt: "ISO 27001 — Melhoria Contínua (cl. 10.1) e Métricas",
        titleEn: "ISO 27001 — Continual Improvement (cl. 10.1) & Metrics",
        legalNotice: "ISO/IEC 27001:2022 §9.1 / §10.1 · ISO/IEC 27004:2016",
        pdfSubtitle: "ISMS Performance & Continual Improvement",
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
                    labelPt: "CISO / Responsável SGSI",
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
                    key: "context",
                    labelPt: "Contexto da medição",
                    labelEn: "Measurement context",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Origem dos dados, frequência, ferramentas (GRC, SIEM, ticketing). Ex: '12 meses, GRC Eramba + Splunk + Jira'."
          },
          {
                    key: "trend",
                    labelPt: "Tendências observadas",
                    labelEn: "Observed trends",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Análise temporal: o que melhorou, regrediu, manteve. Compara com período homólogo."
          },
          {
                    key: "conclusions",
                    labelPt: "Iniciativas de melhoria propostas",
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
                    key: "kpis",
                    labelPt: "KPIs do SGSI",
                    labelEn: "ISMS KPIs",
                    addLabelPt: "Adicionar KPI",
                    addLabelEn: "Add KPI",
                    columns: [
                              {
                                        key: "kpi",
                                        labelPt: "KPI",
                                        labelEn: "KPI",
                                        placeholder: "Ex: MTTD, MTTR, % patches críticos em 7d"
                              },
                              {
                                        key: "objective",
                                        labelPt: "Alvo",
                                        labelEn: "Target",
                                        width: "100px",
                                        placeholder: "Ex: <24h"
                              },
                              {
                                        key: "current",
                                        labelPt: "Atual",
                                        labelEn: "Current",
                                        width: "100px",
                                        placeholder: "Valor medido"
                              },
                              {
                                        key: "previous",
                                        labelPt: "Período anterior",
                                        labelEn: "Previous",
                                        width: "100px"
                              },
                              {
                                        key: "trend",
                                        labelPt: "Tendência",
                                        labelEn: "Trend",
                                        width: "100px",
                                        placeholder: "↑ / ↓ / ="
                              },
                              {
                                        key: "comments",
                                        labelPt: "Comentários",
                                        labelEn: "Comments",
                                        placeholder: "Justificação e ações associadas"
                              }
                    ],
                    pdfWidths: [
                              1.4,
                              0.7,
                              0.7,
                              0.7,
                              0.6,
                              1.5
                    ]
          },
          {
                    key: "initiatives",
                    labelPt: "Iniciativas de melhoria",
                    labelEn: "Improvement initiatives",
                    addLabelPt: "Adicionar iniciativa",
                    addLabelEn: "Add initiative",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "80px"
                              },
                              {
                                        key: "title",
                                        labelPt: "Iniciativa",
                                        labelEn: "Initiative",
                                        placeholder: "Ex: 'Rollout MFA em SaaS críticos'"
                              },
                              {
                                        key: "objective",
                                        labelPt: "Objetivo",
                                        labelEn: "Objective",
                                        placeholder: "Resultado esperado"
                              },
                              {
                                        key: "kpi_link",
                                        labelPt: "KPI ligado",
                                        labelEn: "Linked KPI"
                              },
                              {
                                        key: "owner",
                                        labelPt: "Owner",
                                        labelEn: "Owner",
                                        width: "120px"
                              },
                              {
                                        key: "status",
                                        labelPt: "Estado",
                                        labelEn: "Status",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              0.5,
                              1.6,
                              1.6,
                              1,
                              0.7,
                              0.6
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
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Measurement context",
                    bodyKey: "context"
          },
          {
                    heading: "3. KPIs",
                    tableKey: "kpis"
          },
          {
                    heading: "4. Trends",
                    bodyKey: "trend"
          },
          {
                    heading: "5. Improvement initiatives",
                    tableKey: "initiatives"
          },
          {
                    heading: "6. Conclusions",
                    bodyKey: "conclusions"
          },
          {
                    heading: "7. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
