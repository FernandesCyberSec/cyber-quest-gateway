import SimpleReportPage from "./SimpleReportPage";

export default function NistZeroTrustReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nist_zero_trust",
        titlePt: "NIST SP 800-207 — Avaliação Zero Trust Architecture",
        titleEn: "NIST SP 800-207 — Zero Trust Architecture Assessment",
        legalNotice: "NIST SP 800-207 · CISA Zero Trust Maturity Model 2.0",
        pdfSubtitle: "NIST SP 800-207 Zero Trust Assessment",
        accent: [37, 99, 235],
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
                    labelPt: "Architect / CISO",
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
                    labelPt: "Âmbito (sistemas, identidades, dados)",
                    labelEn: "Scope",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Define perímetro lógico: identidades, devices, redes, apps, dados."
          },
          {
                    key: "currentState",
                    labelPt: "Estado atual (modelo de confiança)",
                    labelEn: "Current state (trust model)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Como funciona hoje a autenticação/autorização. Existe segmentação? VPN tradicional? Bastion hosts?"
          },
          {
                    key: "ztArchitecture",
                    labelPt: "Arquitetura ZT alvo",
                    labelEn: "Target ZT architecture",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "PEP/PDP, identidade como perímetro, micro-segmentação, autenticação contínua, telemetria."
          },
          {
                    key: "roadmap",
                    labelPt: "Roadmap (Traditional → Initial → Advanced → Optimal)",
                    labelEn: "Roadmap",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Etapas para atingir Optimal por pilar, com prazos."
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
                    key: "pillars",
                    labelPt: "7 Pilares Zero Trust (CISA)",
                    labelEn: "7 Zero Trust Pillars (CISA)",
                    addLabelPt: "Adicionar pilar",
                    addLabelEn: "Add pillar",
                    columns: [
                              {
                                        key: "pillar",
                                        labelPt: "Pilar",
                                        labelEn: "Pillar",
                                        width: "150px",
                                        placeholder: "Identity/Devices/Networks/Apps/Data/Visibility/Automation"
                              },
                              {
                                        key: "current",
                                        labelPt: "Atual",
                                        labelEn: "Current",
                                        width: "120px",
                                        placeholder: "Traditional/Initial/Advanced/Optimal"
                              },
                              {
                                        key: "target",
                                        labelPt: "Alvo",
                                        labelEn: "Target",
                                        width: "120px"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence"
                              },
                              {
                                        key: "gap",
                                        labelPt: "Ações para fechar lacuna",
                                        labelEn: "Actions to close gap"
                              }
                    ],
                    pdfWidths: [
                              1.2,
                              0.8,
                              0.8,
                              1.4,
                              1.8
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
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Current state",
                    bodyKey: "currentState"
          },
          {
                    heading: "4. ZT pillars maturity",
                    tableKey: "pillars"
          },
          {
                    heading: "5. Target architecture",
                    bodyKey: "ztArchitecture"
          },
          {
                    heading: "6. Roadmap",
                    bodyKey: "roadmap"
          },
          {
                    heading: "7. Conclusions",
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
