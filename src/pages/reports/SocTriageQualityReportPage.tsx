import SimpleReportPage from "./SimpleReportPage";

export default function SocTriageQualityReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "soc_alert_triage_quality",
        titlePt: "SOC — Qualidade do Triagem (Tier 1/2)",
        titleEn: "SOC — Triage Quality (Tier 1/2)",
        legalNotice: "ISO 9001 (qualidade) · MITRE 11 Strategies",
        pdfSubtitle: "SOC Triage Quality Audit",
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
                    labelPt: "SOC QA Lead",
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
                    key: "sample",
                    labelPt: "Amostra",
                    labelEn: "Sample",
                    placeholder: "Nº alertas auditados, critério (random/risk-weighted)"
          },
          {
                    key: "method",
                    labelPt: "Método de avaliação",
                    labelEn: "Evaluation method",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Rubrica: enriquecimento, classificação, escalação, comunicação. Escala 1-5."
          },
          {
                    key: "conclusions",
                    labelPt: "Plano de melhoria e formação",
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
                    key: "scores",
                    labelPt: "Pontuações por analista",
                    labelEn: "Per-analyst scores",
                    addLabelPt: "Adicionar analista",
                    addLabelEn: "Add analyst",
                    columns: [
                              {
                                        key: "analyst",
                                        labelPt: "Analista",
                                        labelEn: "Analyst"
                              },
                              {
                                        key: "tier",
                                        labelPt: "Tier",
                                        labelEn: "Tier",
                                        width: "70px"
                              },
                              {
                                        key: "alerts",
                                        labelPt: "Nº alertas",
                                        labelEn: "# alerts",
                                        width: "90px"
                              },
                              {
                                        key: "scoreEnrichment",
                                        labelPt: "Enriq.",
                                        labelEn: "Enrich.",
                                        width: "80px"
                              },
                              {
                                        key: "scoreTriage",
                                        labelPt: "Triagem",
                                        labelEn: "Triage",
                                        width: "80px"
                              },
                              {
                                        key: "scoreComm",
                                        labelPt: "Comm",
                                        labelEn: "Comm",
                                        width: "80px"
                              },
                              {
                                        key: "overall",
                                        labelPt: "Geral",
                                        labelEn: "Overall",
                                        width: "80px"
                              },
                              {
                                        key: "notes",
                                        labelPt: "Notas",
                                        labelEn: "Notes"
                              }
                    ],
                    pdfWidths: [
                              1,
                              0.4,
                              0.5,
                              0.5,
                              0.5,
                              0.5,
                              0.5,
                              1.6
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
                    heading: "2. Sample & method",
                    fieldKeys: [
                              "sample"
                    ]
          },
          {
                    heading: "3. Method",
                    bodyKey: "method"
          },
          {
                    heading: "4. Per-analyst scores",
                    tableKey: "scores"
          },
          {
                    heading: "5. Improvement plan",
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
