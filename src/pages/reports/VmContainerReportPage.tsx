import SimpleReportPage from "./SimpleReportPage";

export default function VmContainerReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "vm_container_image",
        titlePt: "Análise de Vulnerabilidades em Containers e Imagens",
        titleEn: "Container & Image Vulnerability Analysis",
        legalNotice: "NIST SP 800-190 · CIS Docker/Kubernetes Benchmark · OWASP Container Top 10",
        pdfSubtitle: "Container & Image Vulnerability Analysis",
        accent: [245, 158, 11],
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
                    labelPt: "DevSecOps",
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
                    key: "registry",
                    labelPt: "Registry/clusters",
                    labelEn: "Registry/clusters",
                    placeholder: "Ex: ECR (eu-west-1), GKE production-1"
          },
          {
                    key: "tooling",
                    labelPt: "Tooling",
                    labelEn: "Tooling",
                    placeholder: "Trivy/Grype/Snyk + Falco + admission controller (Kyverno/OPA)"
          },
          {
                    key: "policy",
                    labelPt: "Política de admission",
                    labelEn: "Admission policy",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Bloqueio de imagens com CVE Critical, sem signature, root user, capabilities elevadas."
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
                    key: "images",
                    labelPt: "Imagens analisadas",
                    labelEn: "Analyzed images",
                    addLabelPt: "Adicionar imagem",
                    addLabelEn: "Add image",
                    columns: [
                              {
                                        key: "image",
                                        labelPt: "Imagem:tag",
                                        labelEn: "Image:tag"
                              },
                              {
                                        key: "base",
                                        labelPt: "Base",
                                        labelEn: "Base",
                                        width: "120px",
                                        placeholder: "alpine/distroless/ubuntu"
                              },
                              {
                                        key: "critical",
                                        labelPt: "Crit",
                                        labelEn: "Crit",
                                        width: "70px"
                              },
                              {
                                        key: "high",
                                        labelPt: "High",
                                        labelEn: "High",
                                        width: "70px"
                              },
                              {
                                        key: "med",
                                        labelPt: "Med",
                                        labelEn: "Med",
                                        width: "70px"
                              },
                              {
                                        key: "sbom",
                                        labelPt: "SBOM",
                                        labelEn: "SBOM",
                                        width: "100px",
                                        placeholder: "CycloneDX/SPDX"
                              },
                              {
                                        key: "action",
                                        labelPt: "Ação",
                                        labelEn: "Action",
                                        placeholder: "Rebuild/upgrade base/patch"
                              }
                    ],
                    pdfWidths: [
                              1.5,
                              0.8,
                              0.4,
                              0.4,
                              0.4,
                              0.6,
                              1.4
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
                              "registry",
                              "tooling"
                    ]
          },
          {
                    heading: "2. Admission policy",
                    bodyKey: "policy"
          },
          {
                    heading: "3. Images analyzed",
                    tableKey: "images"
          },
          {
                    heading: "4. Conclusions",
                    bodyKey: "conclusions"
          },
          {
                    heading: "5. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
