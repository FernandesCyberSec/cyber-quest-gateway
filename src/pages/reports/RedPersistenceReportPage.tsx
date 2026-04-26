import SimpleReportPage from "./SimpleReportPage";

export default function RedPersistenceReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "redteam_persistence_evasion",
        titlePt: "Red Team — Persistence & Defense Evasion",
        titleEn: "Red Team — Persistence & Defense Evasion",
        legalNotice: "MITRE ATT&CK TA0003/TA0005 · Lei 109/2009",
        pdfSubtitle: "Persistence & Defense Evasion",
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
                    labelPt: "Red Team operator",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "client",
                    labelPt: "Cliente",
                    labelEn: "Client"
          },
          {
                    key: "engagementId",
                    labelPt: "ID engagement",
                    labelEn: "Engagement ID"
          },
          {
                    key: "authorizationRef",
                    labelPt: "Ref. autorização escrita",
                    labelEn: "Written authorization ref",
                    full: true
          },
          {
                    key: "edrSolutions",
                    labelPt: "Soluções EDR/AV alvo",
                    labelEn: "Target EDR/AV solutions",
                    placeholder: "Ex: Defender for Endpoint, CrowdStrike Falcon, SentinelOne"
          },
          {
                    key: "conclusions",
                    labelPt: "Recomendações de hardening EDR",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          }
],
        tables: [
          {
                    key: "techniques",
                    labelPt: "Técnicas testadas",
                    labelEn: "Tested techniques",
                    addLabelPt: "Adicionar técnica",
                    addLabelEn: "Add technique",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "100px"
                              },
                              {
                                        key: "name",
                                        labelPt: "Técnica",
                                        labelEn: "Technique"
                              },
                              {
                                        key: "category",
                                        labelPt: "Categoria",
                                        labelEn: "Category",
                                        width: "150px",
                                        placeholder: "Persistence/Evasion"
                              },
                              {
                                        key: "outcome",
                                        labelPt: "Resultado",
                                        labelEn: "Outcome",
                                        width: "150px",
                                        placeholder: "Bypass/Detected/Blocked"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence"
                              }
                    ],
                    pdfWidths: [
                              0.6,
                              1.4,
                              0.9,
                              0.9,
                              1.7
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Engagement",
                    fieldKeys: [
                              "organization",
                              "author",
                              "client",
                              "engagementId",
                              "authorizationRef",
                              "edrSolutions"
                    ]
          },
          {
                    heading: "2. Tested techniques",
                    tableKey: "techniques"
          },
          {
                    heading: "3. Recommendations",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
