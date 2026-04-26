import SimpleReportPage from "./SimpleReportPage";

export default function HuntCtiReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "hunt_cti_pivot",
        titlePt: "Threat Hunt — CTI-Driven Pivot",
        titleEn: "Threat Hunt — CTI-Driven Pivot",
        legalNotice: "MITRE ATT&CK · STIX/TAXII · Diamond Model",
        pdfSubtitle: "CTI-Driven Threat Hunt",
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
                    key: "ctiSource",
                    labelPt: "Fonte de CTI",
                    labelEn: "CTI source",
                    placeholder: "Ex: MISP, Mandiant, MS DTI, ISAC, OSINT"
          },
          {
                    key: "report",
                    labelPt: "Referência ao relatório CTI",
                    labelEn: "CTI report reference"
          },
          {
                    key: "iocs_used",
                    labelPt: "IOCs/TTPs usados como pivot",
                    labelEn: "IOCs/TTPs used as pivot",
                    type: "textarea",
                    full: true,
                    rows: 4
          },
          {
                    key: "lookback",
                    labelPt: "Janela histórica analisada",
                    labelEn: "Historical window analyzed",
                    placeholder: "Ex: últimos 90 dias"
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
                    key: "matches",
                    labelPt: "Matches encontrados",
                    labelEn: "Matches found",
                    addLabelPt: "Adicionar match",
                    addLabelEn: "Add match",
                    columns: [
                              {
                                        key: "ioc",
                                        labelPt: "IOC",
                                        labelEn: "IOC"
                              },
                              {
                                        key: "type",
                                        labelPt: "Tipo",
                                        labelEn: "Type",
                                        width: "100px"
                              },
                              {
                                        key: "host",
                                        labelPt: "Host/conta",
                                        labelEn: "Host/account"
                              },
                              {
                                        key: "ts",
                                        labelPt: "Primeira vez",
                                        labelEn: "First seen",
                                        width: "150px"
                              },
                              {
                                        key: "context",
                                        labelPt: "Contexto",
                                        labelEn: "Context"
                              }
                    ],
                    pdfWidths: [
                              1.4,
                              0.5,
                              1.1,
                              1,
                              1.5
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
                              "ctiSource",
                              "report"
                    ]
          },
          {
                    heading: "2. IOCs/TTPs used",
                    bodyKey: "iocs_used"
          },
          {
                    heading: "3. Lookback window",
                    fieldKeys: [
                              "lookback"
                    ]
          },
          {
                    heading: "4. Matches",
                    tableKey: "matches"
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
