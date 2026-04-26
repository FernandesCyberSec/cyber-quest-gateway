import SimpleReportPage from "./SimpleReportPage";

export default function SocMonthlyReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "soc_monthly_report",
        titlePt: "SOC — Relatório Mensal de Operações",
        titleEn: "SOC — Monthly Operations Report",
        legalNotice: "MITRE 11 Strategies of a World-Class SOC · ENISA SOC Reference Architecture",
        pdfSubtitle: "SOC Monthly Operations Report",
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
                    labelPt: "SOC Manager",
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
                    labelPt: "Foco do próximo mês",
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
                    labelPt: "Métricas operacionais",
                    labelEn: "Operational metrics",
                    addLabelPt: "Adicionar métrica",
                    addLabelEn: "Add metric",
                    columns: [
                              {
                                        key: "metric",
                                        labelPt: "Métrica",
                                        labelEn: "Metric",
                                        placeholder: "Alertas/Incidentes/MTTD/MTTR/% true positive"
                              },
                              {
                                        key: "value",
                                        labelPt: "Valor",
                                        labelEn: "Value",
                                        width: "100px"
                              },
                              {
                                        key: "previous",
                                        labelPt: "Período anterior",
                                        labelEn: "Previous",
                                        width: "120px"
                              },
                              {
                                        key: "target",
                                        labelPt: "Alvo",
                                        labelEn: "Target",
                                        width: "100px"
                              },
                              {
                                        key: "trend",
                                        labelPt: "Tendência",
                                        labelEn: "Trend",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              2,
                              0.7,
                              0.8,
                              0.7,
                              0.8
                    ]
          },
          {
                    key: "incidents",
                    labelPt: "Incidentes do mês",
                    labelEn: "Month incidents",
                    addLabelPt: "Adicionar incidente",
                    addLabelEn: "Add incident",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "80px"
                              },
                              {
                                        key: "title",
                                        labelPt: "Título",
                                        labelEn: "Title"
                              },
                              {
                                        key: "severity",
                                        labelPt: "Sev.",
                                        labelEn: "Sev.",
                                        width: "80px"
                              },
                              {
                                        key: "status",
                                        labelPt: "Estado",
                                        labelEn: "Status",
                                        width: "100px"
                              },
                              {
                                        key: "mttr",
                                        labelPt: "MTTR",
                                        labelEn: "MTTR",
                                        width: "100px"
                              },
                              {
                                        key: "rootCause",
                                        labelPt: "Causa",
                                        labelEn: "Cause"
                              }
                    ],
                    pdfWidths: [
                              0.5,
                              1.5,
                              0.4,
                              0.6,
                              0.5,
                              1.5
                    ]
          },
          {
                    key: "topThreats",
                    labelPt: "Top ameaças/táticas (ATT&CK)",
                    labelEn: "Top threats/tactics (ATT&CK)",
                    addLabelPt: "Adicionar entrada",
                    addLabelEn: "Add entry",
                    columns: [
                              {
                                        key: "tactic",
                                        labelPt: "Tática",
                                        labelEn: "Tactic"
                              },
                              {
                                        key: "technique",
                                        labelPt: "Técnica",
                                        labelEn: "Technique"
                              },
                              {
                                        key: "count",
                                        labelPt: "Contagem",
                                        labelEn: "Count",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              1.5,
                              2.5,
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
                              "period",
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Executive summary",
                    bodyKey: "executiveSummary"
          },
          {
                    heading: "3. Operational metrics",
                    tableKey: "metrics"
          },
          {
                    heading: "4. Incidents",
                    tableKey: "incidents"
          },
          {
                    heading: "5. Top threats",
                    tableKey: "topThreats"
          },
          {
                    heading: "6. Next month focus",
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
