import SimpleReportPage from "./SimpleReportPage";

export default function HuntHypothesisReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "hunt_hypothesis_driven",
        titlePt: "Threat Hunt — Hypothesis-Driven (TaHiTI)",
        titleEn: "Threat Hunt — Hypothesis-Driven (TaHiTI)",
        legalNotice: "TaHiTI methodology · PEAK Framework · MITRE ATT&CK",
        pdfSubtitle: "Hypothesis-Driven Threat Hunt",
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
                    labelPt: "Threat Hunter",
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
                    key: "hypothesis",
                    labelPt: "Hipótese",
                    labelEn: "Hypothesis",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Ex: 'O ator FIN7 está a usar Carbanak via spear-phishing para roubar credenciais Office 365 nesta organização'."
          },
          {
                    key: "intelligence",
                    labelPt: "Threat intelligence base",
                    labelEn: "Underlying threat intelligence",
                    type: "textarea",
                    full: true,
                    rows: 3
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
                    key: "dataSources",
                    labelPt: "Fontes de dados usadas",
                    labelEn: "Data sources used",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "queries",
                    labelPt: "Queries / técnicas analíticas",
                    labelEn: "Queries / analytics",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Sigma/SPL/KQL com explicação. Lógica de stack-counting, outliers, etc."
          },
          {
                    key: "conclusions",
                    labelPt: "Validação da hipótese e novas regras de deteção",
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
                    key: "findings",
                    labelPt: "Achados",
                    labelEn: "Findings",
                    addLabelPt: "Adicionar achado",
                    addLabelEn: "Add finding",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "70px"
                              },
                              {
                                        key: "host",
                                        labelPt: "Host/conta",
                                        labelEn: "Host/account"
                              },
                              {
                                        key: "ts",
                                        labelPt: "Timestamp",
                                        labelEn: "Timestamp",
                                        width: "150px"
                              },
                              {
                                        key: "attack",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "100px"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence"
                              },
                              {
                                        key: "verdict",
                                        labelPt: "Veredicto",
                                        labelEn: "Verdict",
                                        width: "100px",
                                        placeholder: "TP/FP/Suspect"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              1.2,
                              1,
                              0.6,
                              1.8,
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
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Hypothesis",
                    bodyKey: "hypothesis"
          },
          {
                    heading: "3. Intelligence",
                    bodyKey: "intelligence"
          },
          {
                    heading: "4. Scope & data",
                    fieldKeys: [
                              "scope",
                              "dataSources"
                    ]
          },
          {
                    heading: "5. Queries / analytics",
                    bodyKey: "queries"
          },
          {
                    heading: "6. Findings",
                    tableKey: "findings"
          },
          {
                    heading: "7. Validation & new detections",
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
