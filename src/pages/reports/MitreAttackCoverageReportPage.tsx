import SimpleReportPage from "./SimpleReportPage";

export default function MitreAttackCoverageReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "framework_mitre_attack_navigator",
        titlePt: "MITRE ATT&CK — Mapeamento de Cobertura (Navigator Layer)",
        titleEn: "MITRE ATT&CK — Coverage Mapping (Navigator Layer)",
        legalNotice: "MITRE ATT&CK v15 · MITRE D3FEND · ATT&CK Navigator",
        pdfSubtitle: "MITRE ATT&CK Coverage Mapping",
        accent: [16, 185, 129],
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
                    labelPt: "Detection Engineer / SOC lead",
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
                    key: "platforms",
                    labelPt: "Plataformas em escopo",
                    labelEn: "Platforms in scope",
                    placeholder: "Ex: Windows, Linux, macOS, Office 365, Azure AD, Containers"
          },
          {
                    key: "actorFocus",
                    labelPt: "Atores prioritários",
                    labelEn: "Priority threat actors",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Ex: APT29, FIN7, ransomware afiliados — baseado em TI."
          },
          {
                    key: "scoringMethod",
                    labelPt: "Método de scoring",
                    labelEn: "Scoring method",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Escala (0-3): 0=sem cobertura, 1=parcial, 2=boa, 3=excelente. Critérios: log source + regra Sigma + tested."
          },
          {
                    key: "navigatorJson",
                    labelPt: "Referência ao Navigator JSON",
                    labelEn: "Navigator JSON reference",
                    placeholder: "Ficheiro/URL exportado do ATT&CK Navigator"
          },
          {
                    key: "conclusions",
                    labelPt: "Lacunas e roadmap de novas deteções",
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
                    key: "techniques",
                    labelPt: "Técnicas avaliadas",
                    labelEn: "Assessed techniques",
                    addLabelPt: "Adicionar técnica",
                    addLabelEn: "Add technique",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "100px",
                                        placeholder: "T1059.001"
                              },
                              {
                                        key: "tactic",
                                        labelPt: "Tática",
                                        labelEn: "Tactic",
                                        width: "150px"
                              },
                              {
                                        key: "name",
                                        labelPt: "Técnica",
                                        labelEn: "Technique"
                              },
                              {
                                        key: "score",
                                        labelPt: "Score",
                                        labelEn: "Score",
                                        width: "70px"
                              },
                              {
                                        key: "ruleRef",
                                        labelPt: "Regra/fonte",
                                        labelEn: "Rule/source"
                              },
                              {
                                        key: "gap",
                                        labelPt: "Lacuna",
                                        labelEn: "Gap"
                              }
                    ],
                    pdfWidths: [
                              0.5,
                              1,
                              1.4,
                              0.4,
                              1.3,
                              1.3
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
                              "platforms"
                    ]
          },
          {
                    heading: "2. Threat actor focus",
                    bodyKey: "actorFocus"
          },
          {
                    heading: "3. Scoring method",
                    bodyKey: "scoringMethod"
          },
          {
                    heading: "4. Techniques assessed",
                    tableKey: "techniques"
          },
          {
                    heading: "5. Navigator export",
                    fieldKeys: [
                              "navigatorJson"
                    ]
          },
          {
                    heading: "6. Gaps & roadmap",
                    bodyKey: "conclusions"
          },
          {
                    heading: "7. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
