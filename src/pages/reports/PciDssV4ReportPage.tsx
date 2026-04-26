import SimpleReportPage from "./SimpleReportPage";

export default function PciDssV4ReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "framework_pci_dss_v4",
        titlePt: "PCI DSS v4.0.1 — Self-Assessment",
        titleEn: "PCI DSS v4.0.1 — Self-Assessment",
        legalNotice: "PCI DSS v4.0.1 (June 2024) · PCI SSC",
        pdfSubtitle: "PCI DSS v4.0.1 Self-Assessment",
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
                    labelPt: "ISA/QSA",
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
                    key: "merchantLevel",
                    labelPt: "Nível de Merchant/SP",
                    labelEn: "Merchant/SP level",
                    placeholder: "Ex: Merchant Level 1 (>6M tx/ano), SAQ-D"
          },
          {
                    key: "saq",
                    labelPt: "SAQ aplicável",
                    labelEn: "Applicable SAQ",
                    placeholder: "A/A-EP/B/B-IP/C/C-VT/D"
          },
          {
                    key: "scope",
                    labelPt: "CDE — Cardholder Data Environment",
                    labelEn: "CDE — Cardholder Data Environment",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Sistemas que armazenam, processam ou transmitem dados de cartões. Diagrama de fluxo de dados."
          },
          {
                    key: "compensating",
                    labelPt: "Controlos compensatórios",
                    labelEn: "Compensating controls",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Quando um requisito não pode ser cumprido literalmente — justificação e controlo equivalente (Worksheet C)."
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
                    key: "requirements",
                    labelPt: "12 Requisitos PCI DSS",
                    labelEn: "12 PCI DSS Requirements",
                    addLabelPt: "Adicionar requisito",
                    addLabelEn: "Add requirement",
                    columns: [
                              {
                                        key: "req",
                                        labelPt: "Req.",
                                        labelEn: "Req.",
                                        width: "70px",
                                        placeholder: "1-12"
                              },
                              {
                                        key: "title",
                                        labelPt: "Título",
                                        labelEn: "Title"
                              },
                              {
                                        key: "result",
                                        labelPt: "Resultado",
                                        labelEn: "Result",
                                        width: "120px",
                                        placeholder: "In Place/Not Applicable/Not in Place/Compensating"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence"
                              },
                              {
                                        key: "remediation",
                                        labelPt: "Remediação",
                                        labelEn: "Remediation"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              1.4,
                              0.7,
                              1.6,
                              1.6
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
                              "merchantLevel",
                              "saq"
                    ]
          },
          {
                    heading: "2. CDE scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Requirements assessment",
                    tableKey: "requirements"
          },
          {
                    heading: "4. Compensating controls",
                    bodyKey: "compensating"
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
