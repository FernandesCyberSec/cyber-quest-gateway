import SimpleReportPage from "./SimpleReportPage";

export default function BcmSupplyChainReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "bcm_supply_chain_continuity",
        titlePt: "Continuidade da Cadeia de Fornecimento",
        titleEn: "Supply Chain Continuity",
        legalNotice: "ISO 22301:2019 §8.3 · ISO 28000 · NIST SP 800-161",
        pdfSubtitle: "Supply Chain Continuity Plan",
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
                    labelPt: "Procurement / BCM",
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
                    labelPt: "Âmbito",
                    labelEn: "Scope",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Tipos de fornecedores cobertos: ICT, logística, matéria-prima crítica, utilities."
          },
          {
                    key: "context",
                    labelPt: "Contexto e dependências críticas",
                    labelEn: "Context & critical dependencies",
                    type: "textarea",
                    full: true,
                    rows: 3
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
                    key: "suppliers",
                    labelPt: "Fornecedores críticos",
                    labelEn: "Critical suppliers",
                    addLabelPt: "Adicionar fornecedor",
                    addLabelEn: "Add supplier",
                    columns: [
                              {
                                        key: "supplier",
                                        labelPt: "Fornecedor",
                                        labelEn: "Supplier"
                              },
                              {
                                        key: "service",
                                        labelPt: "Serviço",
                                        labelEn: "Service"
                              },
                              {
                                        key: "tier",
                                        labelPt: "Tier",
                                        labelEn: "Tier",
                                        width: "80px",
                                        placeholder: "1/2/3"
                              },
                              {
                                        key: "criticality",
                                        labelPt: "Criticidade",
                                        labelEn: "Criticality",
                                        width: "100px"
                              },
                              {
                                        key: "alternative",
                                        labelPt: "Alternativa",
                                        labelEn: "Alternative"
                              },
                              {
                                        key: "switchTime",
                                        labelPt: "Tempo switch",
                                        labelEn: "Switch time",
                                        width: "100px",
                                        placeholder: "Ex: 48h"
                              }
                    ],
                    pdfWidths: [
                              1.2,
                              1.2,
                              0.4,
                              0.7,
                              1.5,
                              0.7
                    ]
          },
          {
                    key: "scenarios",
                    labelPt: "Cenários de disrupção",
                    labelEn: "Disruption scenarios",
                    addLabelPt: "Adicionar cenário",
                    addLabelEn: "Add scenario",
                    columns: [
                              {
                                        key: "scenario",
                                        labelPt: "Cenário",
                                        labelEn: "Scenario",
                                        placeholder: "Ex: insolvência, ciberataque ao fornecedor"
                              },
                              {
                                        key: "probability",
                                        labelPt: "Probabilidade",
                                        labelEn: "Probability",
                                        width: "120px"
                              },
                              {
                                        key: "impact",
                                        labelPt: "Impacto",
                                        labelEn: "Impact",
                                        width: "120px"
                              },
                              {
                                        key: "response",
                                        labelPt: "Resposta planeada",
                                        labelEn: "Planned response"
                              }
                    ],
                    pdfWidths: [
                              1.3,
                              0.7,
                              0.7,
                              2.2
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
                    heading: "3. Context",
                    bodyKey: "context"
          },
          {
                    heading: "4. Critical suppliers",
                    tableKey: "suppliers"
          },
          {
                    heading: "5. Disruption scenarios",
                    tableKey: "scenarios"
          },
          {
                    heading: "6. Conclusions",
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
