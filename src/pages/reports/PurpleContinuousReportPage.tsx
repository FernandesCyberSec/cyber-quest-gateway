import SimpleReportPage from "./SimpleReportPage";

export default function PurpleContinuousReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "purple_detection_validation_continuous",
        titlePt: "Purple Team — Validação Contínua de Deteções (BAS)",
        titleEn: "Purple Team — Continuous Detection Validation (BAS)",
        legalNotice: "MITRE ATT&CK · BAS tooling (AttackIQ/SafeBreach/CymulateE/Picus)",
        pdfSubtitle: "Continuous Detection Validation (BAS)",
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
                    labelPt: "BAS Lead",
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
                    key: "platform",
                    labelPt: "Plataforma BAS",
                    labelEn: "BAS platform",
                    placeholder: "AttackIQ/SafeBreach/Cymulate/Picus/Atomic Red Team"
          },
          {
                    key: "scope",
                    labelPt: "Âmbito",
                    labelEn: "Scope",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "frequency",
                    labelPt: "Frequência de execução",
                    labelEn: "Execution frequency",
                    placeholder: "Diária/semanal/mensal"
          },
          {
                    key: "conclusions",
                    labelPt: "Tendências e backlog de deteção",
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
                    key: "scenarios",
                    labelPt: "Cenários executados",
                    labelEn: "Executed scenarios",
                    addLabelPt: "Adicionar cenário",
                    addLabelEn: "Add scenario",
                    columns: [
                              {
                                        key: "scenario",
                                        labelPt: "Cenário",
                                        labelEn: "Scenario"
                              },
                              {
                                        key: "attack",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "100px"
                              },
                              {
                                        key: "runs",
                                        labelPt: "Execuções",
                                        labelEn: "Runs",
                                        width: "100px"
                              },
                              {
                                        key: "prevented",
                                        labelPt: "Prevenido %",
                                        labelEn: "Prevented %",
                                        width: "100px"
                              },
                              {
                                        key: "detected",
                                        labelPt: "Detetado %",
                                        labelEn: "Detected %",
                                        width: "100px"
                              },
                              {
                                        key: "missed",
                                        labelPt: "Falhado %",
                                        labelEn: "Missed %",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              1.6,
                              0.7,
                              0.7,
                              0.7,
                              0.7,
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
                              "reportDate",
                              "platform",
                              "frequency"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Scenarios",
                    tableKey: "scenarios"
          },
          {
                    heading: "4. Trends & backlog",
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
