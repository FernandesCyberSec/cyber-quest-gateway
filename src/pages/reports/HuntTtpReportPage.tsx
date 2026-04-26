import SimpleReportPage from "./SimpleReportPage";

export default function HuntTtpReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "hunt_ttp_based",
        titlePt: "Threat Hunt — TTP-Based (Adversary Emulation)",
        titleEn: "Threat Hunt — TTP-Based (Adversary Emulation)",
        legalNotice: "MITRE ATT&CK · CTID Adversary Emulation Library",
        pdfSubtitle: "TTP-Based Threat Hunt",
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
                    key: "actor",
                    labelPt: "Ator emulado",
                    labelEn: "Emulated actor",
                    placeholder: "Ex: APT29 (Cozy Bear), Scattered Spider"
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
                    key: "approach",
                    labelPt: "Abordagem",
                    labelEn: "Approach",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Que TTPs serão procurados, em que ordem, com que data sources."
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
                    key: "ttps",
                    labelPt: "TTPs investigados",
                    labelEn: "Investigated TTPs",
                    addLabelPt: "Adicionar TTP",
                    addLabelEn: "Add TTP",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "100px"
                              },
                              {
                                        key: "tactic",
                                        labelPt: "Tática",
                                        labelEn: "Tactic",
                                        width: "120px"
                              },
                              {
                                        key: "technique",
                                        labelPt: "Técnica",
                                        labelEn: "Technique"
                              },
                              {
                                        key: "queries",
                                        labelPt: "Queries usadas",
                                        labelEn: "Queries used"
                              },
                              {
                                        key: "result",
                                        labelPt: "Resultado",
                                        labelEn: "Result",
                                        width: "120px"
                              }
                    ],
                    pdfWidths: [
                              0.6,
                              0.8,
                              1.4,
                              1.7,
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
                              "reference",
                              "reportDate",
                              "actor"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Approach",
                    bodyKey: "approach"
          },
          {
                    heading: "4. TTPs investigated",
                    tableKey: "ttps"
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
