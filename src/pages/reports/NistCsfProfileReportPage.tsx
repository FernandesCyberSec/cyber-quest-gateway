import SimpleReportPage from "./SimpleReportPage";

export default function NistCsfProfileReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nist_csf_profile_target",
        titlePt: "NIST CSF 2.0 — Perfil Atual vs. Alvo (Profile)",
        titleEn: "NIST CSF 2.0 — Current vs. Target Profile",
        legalNotice: "NIST CSF 2.0 (Feb 2024) · NIST IR 8286",
        pdfSubtitle: "NIST CSF 2.0 Organizational Profile",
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
                    labelPt: "Risk Officer / CISO",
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
                    labelPt: "Âmbito (sistemas/processos)",
                    labelEn: "Scope (systems/processes)",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Define unidade(s) de negócio cobertas pelo perfil."
          },
          {
                    key: "businessDrivers",
                    labelPt: "Drivers de negócio",
                    labelEn: "Business drivers",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Pressões regulatórias, expectativas de stakeholders, apetite ao risco."
          },
          {
                    key: "transitionPlan",
                    labelPt: "Plano de transição (Current → Target)",
                    labelEn: "Transition plan (Current → Target)",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Sequência de iniciativas, prazos, dependências, recursos."
          },
          {
                    key: "conclusions",
                    labelPt: "Recomendações ao Comité de Risco",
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
                    key: "categories",
                    labelPt: "Categorias e subcategorias",
                    labelEn: "Categories & subcategories",
                    addLabelPt: "Adicionar categoria",
                    addLabelEn: "Add category",
                    columns: [
                              {
                                        key: "fn",
                                        labelPt: "Função",
                                        labelEn: "Function",
                                        width: "100px",
                                        placeholder: "GV/ID/PR/DE/RS/RC"
                              },
                              {
                                        key: "category",
                                        labelPt: "Categoria",
                                        labelEn: "Category",
                                        placeholder: "Ex: GV.OC, ID.AM"
                              },
                              {
                                        key: "subcategory",
                                        labelPt: "Subcategoria",
                                        labelEn: "Subcategory"
                              },
                              {
                                        key: "current",
                                        labelPt: "Tier atual",
                                        labelEn: "Current tier",
                                        width: "100px",
                                        placeholder: "1-4"
                              },
                              {
                                        key: "target",
                                        labelPt: "Tier alvo",
                                        labelEn: "Target tier",
                                        width: "100px"
                              },
                              {
                                        key: "gap",
                                        labelPt: "Lacuna/ações",
                                        labelEn: "Gap/actions",
                                        placeholder: "Ações para fechar a lacuna"
                              }
                    ],
                    pdfWidths: [
                              0.5,
                              0.7,
                              1.4,
                              0.5,
                              0.5,
                              1.7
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
                    heading: "3. Business drivers",
                    bodyKey: "businessDrivers"
          },
          {
                    heading: "4. Profile (per category)",
                    tableKey: "categories"
          },
          {
                    heading: "5. Transition plan",
                    bodyKey: "transitionPlan"
          },
          {
                    heading: "6. Recommendations",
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
