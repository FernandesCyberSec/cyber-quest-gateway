import SimpleReportPage from "./SimpleReportPage";

export default function HuntAnomalyReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "hunt_anomaly_baseline",
        titlePt: "Threat Hunt — Anomalia / Baseline",
        titleEn: "Threat Hunt — Anomaly / Baseline",
        legalNotice: "MITRE ATT&CK · NIST SP 800-94 (IDPS) · UEBA principles",
        pdfSubtitle: "Anomaly / Baseline Threat Hunt",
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
                    key: "domain",
                    labelPt: "Domínio",
                    labelEn: "Domain",
                    placeholder: "Ex: autenticação, DNS, lateral movement, processos"
          },
          {
                    key: "baseline",
                    labelPt: "Baseline estabelecido",
                    labelEn: "Baseline established",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Período usado, estatística (mean/std/quantis), filtros aplicados."
          },
          {
                    key: "method",
                    labelPt: "Método de deteção de anomalia",
                    labelEn: "Anomaly detection method",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Z-score, IQR, isolation forest, frequency analysis, rare combinations."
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
                    key: "outliers",
                    labelPt: "Outliers identificados",
                    labelEn: "Identified outliers",
                    addLabelPt: "Adicionar outlier",
                    addLabelEn: "Add outlier",
                    columns: [
                              {
                                        key: "entity",
                                        labelPt: "Entidade",
                                        labelEn: "Entity"
                              },
                              {
                                        key: "feature",
                                        labelPt: "Feature",
                                        labelEn: "Feature"
                              },
                              {
                                        key: "expected",
                                        labelPt: "Esperado",
                                        labelEn: "Expected",
                                        width: "120px"
                              },
                              {
                                        key: "observed",
                                        labelPt: "Observado",
                                        labelEn: "Observed",
                                        width: "120px"
                              },
                              {
                                        key: "verdict",
                                        labelPt: "Veredicto",
                                        labelEn: "Verdict",
                                        width: "120px"
                              }
                    ],
                    pdfWidths: [
                              1.2,
                              1.2,
                              0.8,
                              0.8,
                              0.8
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
                              "domain"
                    ]
          },
          {
                    heading: "2. Baseline",
                    bodyKey: "baseline"
          },
          {
                    heading: "3. Method",
                    bodyKey: "method"
          },
          {
                    heading: "4. Outliers",
                    tableKey: "outliers"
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
