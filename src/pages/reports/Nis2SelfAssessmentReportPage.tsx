import SimpleReportPage from "./SimpleReportPage";

export default function Nis2SelfAssessmentReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nis2_compliance_self_assessment",
        titlePt: "NIS2 — Auto-avaliação de Conformidade (Art. 21)",
        titleEn: "NIS2 — Self-Assessment Compliance (Art. 21)",
        legalNotice: "Diretiva (UE) 2022/2555 Art. 21(2) · ENISA Implementation Guide",
        pdfSubtitle: "NIS2 Article 21 Self-Assessment",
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
                    labelPt: "CISO / DPO",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "classification",
                    labelPt: "Classificação NIS2",
                    labelEn: "NIS2 classification",
                    placeholder: "Essencial / Importante"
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
                    key: "context",
                    labelPt: "Contexto e ambição",
                    labelEn: "Context and ambition",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Maturidade visada, prazo, recursos atribuídos."
          },
          {
                    key: "gap_summary",
                    labelPt: "Síntese das lacunas",
                    labelEn: "Gap summary",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Visão executiva: % conformidade global, áreas críticas, riscos materiais."
          },
          {
                    key: "conclusions",
                    labelPt: "Roadmap e priorização",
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
                    key: "measures",
                    labelPt: "10 Medidas do Art. 21(2)",
                    labelEn: "10 Measures of Art. 21(2)",
                    addLabelPt: "Adicionar medida",
                    addLabelEn: "Add measure",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "Letra",
                                        labelEn: "Letter",
                                        width: "70px",
                                        placeholder: "a-j"
                              },
                              {
                                        key: "measure",
                                        labelPt: "Medida",
                                        labelEn: "Measure",
                                        placeholder: "Ex: 'Políticas de análise de risco e segurança dos sistemas'"
                              },
                              {
                                        key: "implementation",
                                        labelPt: "Implementação",
                                        labelEn: "Implementation",
                                        placeholder: "Como está implementado"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence",
                                        placeholder: "Documento, sistema, processo"
                              },
                              {
                                        key: "maturity",
                                        labelPt: "Maturidade",
                                        labelEn: "Maturity",
                                        width: "100px",
                                        placeholder: "0-5 (CMMI)"
                              },
                              {
                                        key: "gap",
                                        labelPt: "Lacuna",
                                        labelEn: "Gap"
                              },
                              {
                                        key: "owner",
                                        labelPt: "Owner",
                                        labelEn: "Owner",
                                        width: "120px"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              1.4,
                              1.4,
                              1,
                              0.5,
                              1,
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
                              "classification",
                              "reference",
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Context",
                    bodyKey: "context"
          },
          {
                    heading: "3. Measures assessment (Art. 21(2))",
                    tableKey: "measures"
          },
          {
                    heading: "4. Gap summary",
                    bodyKey: "gap_summary"
          },
          {
                    heading: "5. Roadmap & prioritization",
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
