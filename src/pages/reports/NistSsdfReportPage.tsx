import SimpleReportPage from "./SimpleReportPage";

export default function NistSsdfReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nist_ssdf_assessment",
        titlePt: "NIST SP 800-218 SSDF — Secure Software Development Framework",
        titleEn: "NIST SP 800-218 SSDF — Secure Software Development Framework",
        legalNotice: "NIST SP 800-218 v1.1 · EO 14028",
        pdfSubtitle: "NIST SSDF (SP 800-218) Assessment",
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
                    labelPt: "AppSec lead",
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
                    key: "products",
                    labelPt: "Produtos/equipas avaliadas",
                    labelEn: "Products/teams assessed",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Lista produtos e equipas. Indica linguagens, pipelines, registry usados."
          },
          {
                    key: "toolchain",
                    labelPt: "Toolchain de segurança",
                    labelEn: "Security toolchain",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "SAST, DAST, SCA, secrets scanning, SBOM (CycloneDX/SPDX), assinatura (Sigstore)."
          },
          {
                    key: "sbom",
                    labelPt: "Política de SBOM",
                    labelEn: "SBOM policy",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Formato, frequência, distribuição, armazenamento."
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
                    key: "practices",
                    labelPt: "Práticas SSDF (PO/PS/PW/RV)",
                    labelEn: "SSDF practices (PO/PS/PW/RV)",
                    addLabelPt: "Adicionar prática",
                    addLabelEn: "Add practice",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "90px",
                                        placeholder: "PO.1.1"
                              },
                              {
                                        key: "group",
                                        labelPt: "Grupo",
                                        labelEn: "Group",
                                        width: "80px",
                                        placeholder: "PO/PS/PW/RV"
                              },
                              {
                                        key: "practice",
                                        labelPt: "Prática",
                                        labelEn: "Practice"
                              },
                              {
                                        key: "implementation",
                                        labelPt: "Implementação",
                                        labelEn: "Implementation"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence"
                              },
                              {
                                        key: "status",
                                        labelPt: "Estado",
                                        labelEn: "Status",
                                        width: "100px",
                                        placeholder: "Implemented/Partial/Not"
                              }
                    ],
                    pdfWidths: [
                              0.5,
                              0.4,
                              1.2,
                              1.5,
                              1.5,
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
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Products/teams",
                    bodyKey: "products"
          },
          {
                    heading: "3. Toolchain",
                    bodyKey: "toolchain"
          },
          {
                    heading: "4. Practices assessment",
                    tableKey: "practices"
          },
          {
                    heading: "5. SBOM policy",
                    bodyKey: "sbom"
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
