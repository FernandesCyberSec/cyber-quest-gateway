import SimpleReportPage from "./SimpleReportPage";

export default function PurpleRemediationReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "purple_post_engagement_remediation",
        titlePt: "Purple Team — Plano de Remediação Pós-Exercício",
        titleEn: "Purple Team — Post-Exercise Remediation Plan",
        legalNotice: "MITRE ATT&CK · D3FEND · NIST SP 800-53",
        pdfSubtitle: "Purple Team Post-Exercise Remediation",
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
                    labelPt: "Purple Team Lead",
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
                    key: "exerciseRef",
                    labelPt: "Exercício de origem (ref)",
                    labelEn: "Source exercise (ref)"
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
                    key: "items",
                    labelPt: "Itens de remediação",
                    labelEn: "Remediation items",
                    addLabelPt: "Adicionar item",
                    addLabelEn: "Add item",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "70px"
                              },
                              {
                                        key: "gap",
                                        labelPt: "Lacuna",
                                        labelEn: "Gap"
                              },
                              {
                                        key: "attack",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "100px"
                              },
                              {
                                        key: "remediation",
                                        labelPt: "Remediação",
                                        labelEn: "Remediation"
                              },
                              {
                                        key: "owner",
                                        labelPt: "Owner",
                                        labelEn: "Owner",
                                        width: "120px"
                              },
                              {
                                        key: "due",
                                        labelPt: "Prazo",
                                        labelEn: "Due",
                                        width: "100px"
                              },
                              {
                                        key: "status",
                                        labelPt: "Estado",
                                        labelEn: "Status",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              1.4,
                              0.6,
                              1.6,
                              0.7,
                              0.6,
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
                              "exerciseRef"
                    ]
          },
          {
                    heading: "2. Remediation items",
                    tableKey: "items"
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
