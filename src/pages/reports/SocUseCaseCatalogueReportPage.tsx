import SimpleReportPage from "./SimpleReportPage";

export default function SocUseCaseCatalogueReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "soc_use_case_catalogue",
        titlePt: "SOC — Catálogo de Use Cases",
        titleEn: "SOC — Use Case Catalogue",
        legalNotice: "MITRE ATT&CK · Sigma · MaGMa Use Case Framework",
        pdfSubtitle: "SOC Use Case Catalogue",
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
                    labelPt: "Detection Engineering Lead",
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
                    key: "scope",
                    labelPt: "Âmbito (plataformas)",
                    labelEn: "Scope (platforms)"
          },
          {
                    key: "framework",
                    labelPt: "Framework de gestão",
                    labelEn: "Management framework",
                    placeholder: "Ex: MaGMa, Atomic-Threat-Coverage"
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
                    key: "catalogue",
                    labelPt: "Catálogo",
                    labelEn: "Catalogue",
                    addLabelPt: "Adicionar use case",
                    addLabelEn: "Add use case",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "80px"
                              },
                              {
                                        key: "name",
                                        labelPt: "Nome",
                                        labelEn: "Name"
                              },
                              {
                                        key: "attack",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "120px"
                              },
                              {
                                        key: "logSource",
                                        labelPt: "Log source",
                                        labelEn: "Log source"
                              },
                              {
                                        key: "severity",
                                        labelPt: "Sev.",
                                        labelEn: "Sev.",
                                        width: "80px"
                              },
                              {
                                        key: "fpRate",
                                        labelPt: "FP rate",
                                        labelEn: "FP rate",
                                        width: "80px"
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
                              1.4,
                              0.6,
                              1.2,
                              0.4,
                              0.5,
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
                              "reference",
                              "reportDate",
                              "scope",
                              "framework"
                    ]
          },
          {
                    heading: "2. Use case catalogue",
                    tableKey: "catalogue"
          },
          {
                    heading: "3. Conclusions",
                    bodyKey: "conclusions"
          },
          {
                    heading: "4. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
