import SimpleReportPage from "./SimpleReportPage";

export default function PurpleMetricsReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "purple_metrics_program",
        titlePt: "Purple Team — Programa e Métricas",
        titleEn: "Purple Team — Programme & Metrics",
        legalNotice: "MITRE ATT&CK · Purple Team Maturity Model",
        pdfSubtitle: "Purple Team Programme Metrics",
        accent: [124, 58, 237],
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
                    labelPt: "Purple Team Lead",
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
                    key: "maturity",
                    labelPt: "Nível de maturidade",
                    labelEn: "Maturity level",
                    placeholder: "Ad-hoc/Recurring/Embedded/Optimized"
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
                    labelPt: "Métricas",
                    labelEn: "Metrics",
                    addLabelPt: "Adicionar métrica",
                    addLabelEn: "Add metric",
                    columns: [
                              {
                                        key: "metric",
                                        labelPt: "Métrica",
                                        labelEn: "Metric",
                                        placeholder: "Cobertura ATT&CK %, MTTD por tática, regras criadas"
                              },
                              {
                                        key: "value",
                                        labelPt: "Valor",
                                        labelEn: "Value",
                                        width: "100px"
                              },
                              {
                                        key: "previous",
                                        labelPt: "Anterior",
                                        labelEn: "Previous",
                                        width: "100px"
                              },
                              {
                                        key: "target",
                                        labelPt: "Alvo",
                                        labelEn: "Target",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              2.5,
                              0.7,
                              0.7,
                              0.7
                    ]
          },
          {
                    key: "improvements",
                    labelPt: "Melhorias entregues",
                    labelEn: "Delivered improvements",
                    addLabelPt: "Adicionar melhoria",
                    addLabelEn: "Add improvement",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "70px"
                              },
                              {
                                        key: "type",
                                        labelPt: "Tipo",
                                        labelEn: "Type",
                                        width: "150px",
                                        placeholder: "Detection rule/SOAR playbook/Block rule"
                              },
                              {
                                        key: "description",
                                        labelPt: "Descrição",
                                        labelEn: "Description"
                              },
                              {
                                        key: "attack",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              0.9,
                              2.6,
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
                              "reportDate",
                              "maturity"
                    ]
          },
          {
                    heading: "2. Metrics",
                    tableKey: "metrics"
          },
          {
                    heading: "3. Delivered improvements",
                    tableKey: "improvements"
          },
          {
                    heading: "4. Conclusions",
                    bodyKey: "conclusions"
          },
          {
                    heading: "5. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
