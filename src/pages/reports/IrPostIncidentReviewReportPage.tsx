import SimpleReportPage from "./SimpleReportPage";

export default function IrPostIncidentReviewReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "ir_post_incident_review",
        titlePt: "Post-Incident Review (PIR / AAR)",
        titleEn: "Post-Incident Review (PIR / AAR)",
        legalNotice: "NIST SP 800-61r2 §3.4 · SANS PICERL",
        pdfSubtitle: "Post-Incident Review (PIR)",
        accent: [220, 38, 38],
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
                    labelPt: "IR Coordinator",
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
                    key: "incidentId",
                    labelPt: "ID incidente",
                    labelEn: "Incident ID"
          },
          {
                    key: "severity",
                    labelPt: "Severidade final",
                    labelEn: "Final severity",
                    placeholder: "Sev1/Sev2/Sev3/Sev4"
          },
          {
                    key: "summary",
                    labelPt: "Resumo executivo",
                    labelEn: "Executive summary",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Que aconteceu, impacto, duração, status atual. Para CEO/Board."
          },
          {
                    key: "rca",
                    labelPt: "Análise de causa raiz (RCA)",
                    labelEn: "Root cause analysis (RCA)",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "5 Whys / Ishikawa. Causa técnica + processo + humano. Sem culpabilizar individualmente."
          },
          {
                    key: "whatWorked",
                    labelPt: "O que funcionou bem",
                    labelEn: "What worked well",
                    type: "textarea",
                    full: true,
                    rows: 3
          },
          {
                    key: "whatDidnt",
                    labelPt: "O que não funcionou",
                    labelEn: "What didn't work",
                    type: "textarea",
                    full: true,
                    rows: 3
          },
          {
                    key: "conclusions",
                    labelPt: "Action items concretos com owners e prazos",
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
                    key: "timeline",
                    labelPt: "Timeline detalhada",
                    labelEn: "Detailed timeline",
                    addLabelPt: "Adicionar evento",
                    addLabelEn: "Add event",
                    columns: [
                              {
                                        key: "ts",
                                        labelPt: "Timestamp UTC",
                                        labelEn: "UTC timestamp",
                                        width: "150px"
                              },
                              {
                                        key: "actor",
                                        labelPt: "Ator",
                                        labelEn: "Actor",
                                        width: "120px"
                              },
                              {
                                        key: "event",
                                        labelPt: "Evento",
                                        labelEn: "Event"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence"
                              }
                    ],
                    pdfWidths: [
                              1.1,
                              0.8,
                              1.9,
                              1.5
                    ]
          },
          {
                    key: "metrics",
                    labelPt: "Métricas IR",
                    labelEn: "IR metrics",
                    addLabelPt: "Adicionar métrica",
                    addLabelEn: "Add metric",
                    columns: [
                              {
                                        key: "metric",
                                        labelPt: "Métrica",
                                        labelEn: "Metric",
                                        placeholder: "MTTD/MTTC/MTTR/Dwell time"
                              },
                              {
                                        key: "value",
                                        labelPt: "Valor",
                                        labelEn: "Value"
                              },
                              {
                                        key: "target",
                                        labelPt: "Alvo",
                                        labelEn: "Target"
                              },
                              {
                                        key: "delta",
                                        labelPt: "Delta",
                                        labelEn: "Delta"
                              }
                    ],
                    pdfWidths: [
                              1.5,
                              1,
                              1,
                              1
                    ]
          },
          {
                    key: "actions",
                    labelPt: "Action items",
                    labelEn: "Action items",
                    addLabelPt: "Adicionar ação",
                    addLabelEn: "Add action",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "70px"
                              },
                              {
                                        key: "action",
                                        labelPt: "Ação",
                                        labelEn: "Action"
                              },
                              {
                                        key: "owner",
                                        labelPt: "Owner",
                                        labelEn: "Owner",
                                        width: "120px"
                              },
                              {
                                        key: "priority",
                                        labelPt: "Prioridade",
                                        labelEn: "Priority",
                                        width: "100px"
                              },
                              {
                                        key: "due",
                                        labelPt: "Prazo",
                                        labelEn: "Due",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              2.5,
                              0.7,
                              0.6,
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
                              "reference",
                              "reportDate",
                              "incidentId",
                              "severity"
                    ]
          },
          {
                    heading: "2. Executive summary",
                    bodyKey: "summary"
          },
          {
                    heading: "3. Timeline",
                    tableKey: "timeline"
          },
          {
                    heading: "4. Metrics",
                    tableKey: "metrics"
          },
          {
                    heading: "5. Root cause analysis",
                    bodyKey: "rca"
          },
          {
                    heading: "6. What worked",
                    bodyKey: "whatWorked"
          },
          {
                    heading: "7. What didn't work",
                    bodyKey: "whatDidnt"
          },
          {
                    heading: "8. Action items",
                    tableKey: "actions"
          },
          {
                    heading: "9. Recommendations",
                    bodyKey: "conclusions"
          },
          {
                    heading: "10. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
