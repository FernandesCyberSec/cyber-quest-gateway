import SimpleReportPage from "./SimpleReportPage";

export default function RedLateralReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "redteam_lateral_movement",
        titlePt: "Red Team — Movimento Lateral e Escalada",
        titleEn: "Red Team — Lateral Movement & Escalation",
        legalNotice: "MITRE ATT&CK TA0008/TA0004 · Lei 109/2009",
        pdfSubtitle: "Lateral Movement & Escalation",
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
                    key: "tier",
                    labelPt: "Tier inicial",
                    labelEn: "Starting tier",
                    placeholder: "Tier 2 → Tier 0 (DA)"
          },
          {
                    key: "domainContext",
                    labelPt: "Contexto de domínio",
                    labelEn: "Domain context",
                    type: "textarea",
                    full: true,
                    rows: 3
          },
          {
                    key: "conclusions",
                    labelPt: "Hardening AD recomendado",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          }
],
        tables: [
          {
                    key: "chain",
                    labelPt: "Cadeia de movimento lateral",
                    labelEn: "Lateral movement chain",
                    addLabelPt: "Adicionar passo",
                    addLabelEn: "Add step",
                    columns: [
                              {
                                        key: "step",
                                        labelPt: "Passo",
                                        labelEn: "Step",
                                        width: "60px"
                              },
                              {
                                        key: "fromHost",
                                        labelPt: "From",
                                        labelEn: "From"
                              },
                              {
                                        key: "toHost",
                                        labelPt: "To",
                                        labelEn: "To"
                              },
                              {
                                        key: "technique",
                                        labelPt: "Técnica",
                                        labelEn: "Technique"
                              },
                              {
                                        key: "attack",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "100px"
                              },
                              {
                                        key: "credential",
                                        labelPt: "Credencial usada",
                                        labelEn: "Credential used"
                              }
                    ],
                    pdfWidths: [
                              0.3,
                              1,
                              1,
                              1.4,
                              0.6,
                              1.4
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
                              "tier"
                    ]
          },
          {
                    heading: "2. Domain context",
                    bodyKey: "domainContext"
          },
          {
                    heading: "3. Lateral movement chain",
                    tableKey: "chain"
          },
          {
                    heading: "4. Recommendations",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
