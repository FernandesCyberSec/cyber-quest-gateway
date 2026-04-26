import SimpleReportPage from "./SimpleReportPage";

export default function Nist800171ReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nist_800_171_assessment",
        titlePt: "NIST SP 800-171 Rev. 3 — Proteção de CUI",
        titleEn: "NIST SP 800-171 Rev. 3 — CUI Protection Assessment",
        legalNotice: "NIST SP 800-171 Rev. 3 · NIST SP 800-171A Rev. 3 · DFARS 252.204-7012",
        pdfSubtitle: "NIST SP 800-171 Rev. 3 CUI Assessment",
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
                    labelPt: "Avaliador (interno/3rd party)",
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
                    key: "system",
                    labelPt: "Sistema/ambiente avaliado",
                    labelEn: "System/environment assessed",
                    placeholder: "Nome do sistema, host, ambiente onde reside CUI"
          },
          {
                    key: "cuiCategories",
                    labelPt: "Categorias de CUI tratadas",
                    labelEn: "CUI categories handled",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Ex: Defense, Privacy, Critical Infrastructure"
          },
          {
                    key: "scope",
                    labelPt: "Âmbito",
                    labelEn: "Scope",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Define unidades de negócio, sistemas, localizações e dados abrangidos. Ex: 'Sede Lisboa + DC Porto, ERP SAP, dados pessoais de clientes UE'."
          },
          {
                    key: "methodology",
                    labelPt: "Metodologia",
                    labelEn: "Methodology",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Norma/framework, ferramentas e procedimentos usados. Ex: ISO 27005:2022 + CVSS v3.1 + entrevistas + revisão de evidências."
          },
          {
                    key: "executiveSummary",
                    labelPt: "Sumário executivo",
                    labelEn: "Executive summary",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Resumo de 5-10 linhas legível por gestores: contexto, principais conclusões, decisão recomendada."
          },
          {
                    key: "sspRef",
                    labelPt: "Referência SSP",
                    labelEn: "SSP reference",
                    placeholder: "Ref. ao System Security Plan"
          },
          {
                    key: "poam",
                    labelPt: "POA&M",
                    labelEn: "POA&M",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Plano de marcos para fechar lacunas (com datas)."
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
                    labelPt: "Controlos (14 famílias)",
                    labelEn: "Controls (14 families)",
                    addLabelPt: "Adicionar controlo",
                    addLabelEn: "Add control",
                    columns: [
                              {
                                        key: "family",
                                        labelPt: "Família",
                                        labelEn: "Family",
                                        width: "80px",
                                        placeholder: "AC, AT, AU, CM..."
                              },
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "100px",
                                        placeholder: "3.1.1"
                              },
                              {
                                        key: "title",
                                        labelPt: "Título",
                                        labelEn: "Title"
                              },
                              {
                                        key: "method",
                                        labelPt: "Método",
                                        labelEn: "Method",
                                        width: "120px",
                                        placeholder: "Examine/Interview/Test"
                              },
                              {
                                        key: "result",
                                        labelPt: "Resultado",
                                        labelEn: "Result",
                                        width: "120px",
                                        placeholder: "Met/Other than met/N/A"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              0.5,
                              1.4,
                              0.7,
                              0.7,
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
                              "system",
                              "sspRef"
                    ]
          },
          {
                    heading: "2. CUI categories",
                    bodyKey: "cuiCategories"
          },
          {
                    heading: "3. Scope & methodology",
                    fieldKeys: [
                              "scope",
                              "methodology"
                    ]
          },
          {
                    heading: "4. Executive summary",
                    bodyKey: "executiveSummary"
          },
          {
                    heading: "5. Controls assessment",
                    tableKey: "controls"
          },
          {
                    heading: "6. POA&M",
                    bodyKey: "poam"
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
