import SimpleReportPage from "./SimpleReportPage";

export default function DoraAssessmentReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "framework_dora_assessment",
        titlePt: "DORA — Avaliação de Resiliência Operacional Digital (Reg. UE 2022/2554)",
        titleEn: "DORA — Digital Operational Resilience Assessment (Reg. EU 2022/2554)",
        legalNotice: "Reg. (UE) 2022/2554 (DORA) · RTS/ITS · EBA/ESMA/EIOPA",
        pdfSubtitle: "DORA (EU 2022/2554) Assessment",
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
                    labelPt: "CISO/Risk Officer",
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
                    labelPt: "Âmbito (entidade financeira/ICT TPP)",
                    labelEn: "Scope (financial entity/ICT TPP)",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "ictRisk",
                    labelPt: "Pilar 1 — ICT Risk Management Framework",
                    labelEn: "Pillar 1 — ICT Risk Management",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Governance (Art. 5), framework (Art. 6-15), proteção, deteção, resposta, comunicação."
          },
          {
                    key: "incidents",
                    labelPt: "Pilar 2 — Gestão e Reporte de Incidentes ICT",
                    labelEn: "Pillar 2 — ICT Incident Mgmt & Reporting",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Classificação, taxonomia (Art. 18), 4h initial / 72h intermediate / 1 month final."
          },
          {
                    key: "testing",
                    labelPt: "Pilar 3 — Testes de Resiliência (TLPT)",
                    labelEn: "Pillar 3 — Resilience Testing (TLPT)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Programa de testes (Art. 24-27), TLPT a cada 3 anos para entidades significativas."
          },
          {
                    key: "tpp",
                    labelPt: "Pilar 4 — ICT Third-Party Risk",
                    labelEn: "Pillar 4 — ICT Third-Party Risk",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Registo de contratos (Art. 28), due diligence, exit strategy, oversight (Art. 31-44)."
          },
          {
                    key: "infoSharing",
                    labelPt: "Pilar 5 — Partilha de Informação",
                    labelEn: "Pillar 5 — Information Sharing",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Acordos voluntários para partilha de cyber threat intelligence (Art. 45)."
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
        tables: [],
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
                    heading: "3. Pillar 1 — ICT Risk",
                    bodyKey: "ictRisk"
          },
          {
                    heading: "4. Pillar 2 — Incidents",
                    bodyKey: "incidents"
          },
          {
                    heading: "5. Pillar 3 — Testing",
                    bodyKey: "testing"
          },
          {
                    heading: "6. Pillar 4 — Third-party",
                    bodyKey: "tpp"
          },
          {
                    heading: "7. Pillar 5 — Info sharing",
                    bodyKey: "infoSharing"
          },
          {
                    heading: "8. Conclusions",
                    bodyKey: "conclusions"
          },
          {
                    heading: "9. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
