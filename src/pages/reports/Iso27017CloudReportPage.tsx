import SimpleReportPage from "./SimpleReportPage";

export default function Iso27017CloudReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "framework_iso27017_cloud",
        titlePt: "ISO 27017 — Controlos de Segurança em Cloud",
        titleEn: "ISO 27017 — Cloud Security Controls",
        legalNotice: "ISO/IEC 27017:2015 · ISO/IEC 27001:2022 · CSA CCM v4",
        pdfSubtitle: "ISO 27017 Cloud Controls Assessment",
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
                    labelPt: "Cloud Security Architect",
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
                    key: "providers",
                    labelPt: "Cloud providers",
                    labelEn: "Cloud providers",
                    placeholder: "Ex: AWS (eu-west-1), Azure (West Europe), GCP (europe-west1)"
          },
          {
                    key: "scope",
                    labelPt: "Âmbito",
                    labelEn: "Scope",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Workloads, regiões, modelos de serviço (IaaS/PaaS/SaaS)."
          },
          {
                    key: "shared_responsibility",
                    labelPt: "Modelo de responsabilidade partilhada",
                    labelEn: "Shared responsibility model",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Tabela RACI por camada (físico, virtualização, OS, app, dados) por modelo de serviço."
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
                    key: "controls",
                    labelPt: "Controlos ISO 27017",
                    labelEn: "ISO 27017 controls",
                    addLabelPt: "Adicionar controlo",
                    addLabelEn: "Add control",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "100px",
                                        placeholder: "CLD.6.3.1"
                              },
                              {
                                        key: "title",
                                        labelPt: "Título",
                                        labelEn: "Title"
                              },
                              {
                                        key: "responsibility",
                                        labelPt: "Responsabilidade",
                                        labelEn: "Responsibility",
                                        width: "120px",
                                        placeholder: "CSP/CSC/Shared"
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
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              0.6,
                              1.3,
                              0.7,
                              1.5,
                              1.4,
                              0.5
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
                              "providers"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Shared responsibility model",
                    bodyKey: "shared_responsibility"
          },
          {
                    heading: "4. Controls assessment",
                    tableKey: "controls"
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
