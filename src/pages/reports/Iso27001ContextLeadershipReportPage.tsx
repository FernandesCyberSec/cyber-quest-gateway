import SimpleReportPage from "./SimpleReportPage";

export default function Iso27001ContextLeadershipReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iso27001_context_leadership",
        titlePt: "ISO 27001 — Contexto da Organização e Liderança (cl. 4-5)",
        titleEn: "ISO 27001 — Context & Leadership (cl. 4-5)",
        legalNotice: "ISO/IEC 27001:2022 §4-5 · ISO/IEC 27003:2017",
        pdfSubtitle: "ISMS Context, Stakeholders & Leadership",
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
                    labelPt: "Responsável (CISO/IS Manager)",
                    labelEn: "Owner (CISO/IS Manager)",
                    placeholder: "Nome, função e contacto"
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
                    key: "isms_scope",
                    labelPt: "Âmbito do SGSI",
                    labelEn: "ISMS scope",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Sites, processos, dados, sistemas, exclusões justificadas. Ex: 'Operações cloud-only — sede + 2 DR sites, exclui retalho físico'."
          },
          {
                    key: "internal_issues",
                    labelPt: "Questões internas (4.1)",
                    labelEn: "Internal issues (4.1)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Cultura, recursos, competências, sistemas legacy, governança interna. Mínimo 3 questões."
          },
          {
                    key: "external_issues",
                    labelPt: "Questões externas (4.1)",
                    labelEn: "External issues (4.1)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Regulamentação (RGPD, NIS2, DORA), concorrência, ameaças geopolíticas, tecnologias emergentes."
          },
          {
                    key: "policy",
                    labelPt: "Política de Segurança da Informação (5.2)",
                    labelEn: "Information Security Policy (5.2)",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Compromissos, princípios, alinhamento estratégico. Aprovada e assinada pelo órgão de gestão."
          },
          {
                    key: "leadership_commitment",
                    labelPt: "Compromisso da liderança (5.1)",
                    labelEn: "Leadership commitment (5.1)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Como a gestão de topo demonstra liderança: budget, recursos, comunicação, integração estratégica, KPIs revistos."
          },
          {
                    key: "conclusions",
                    labelPt: "Conclusões e plano de comunicação",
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
                    key: "stakeholders",
                    labelPt: "Partes interessadas e requisitos (4.2)",
                    labelEn: "Interested parties & requirements (4.2)",
                    addLabelPt: "Adicionar parte interessada",
                    addLabelEn: "Add stakeholder",
                    columns: [
                              {
                                        key: "party",
                                        labelPt: "Parte",
                                        labelEn: "Party",
                                        placeholder: "Ex: clientes, reguladores, fornecedores, colaboradores"
                              },
                              {
                                        key: "needs",
                                        labelPt: "Necessidades/expectativas",
                                        labelEn: "Needs/expectations",
                                        placeholder: "Ex: confidencialidade, SLAs, conformidade RGPD"
                              },
                              {
                                        key: "compliance",
                                        labelPt: "Requisitos de conformidade",
                                        labelEn: "Compliance requirements",
                                        placeholder: "Ex: RGPD Art. 32, NIS2 Art. 21"
                              },
                              {
                                        key: "monitoring",
                                        labelPt: "Como monitorizar",
                                        labelEn: "Monitoring",
                                        placeholder: "Ex: NPS trimestral, auditoria anual"
                              }
                    ],
                    pdfWidths: [
                              1,
                              1.6,
                              1.4,
                              1.2
                    ]
          },
          {
                    key: "roles",
                    labelPt: "Papéis e responsabilidades (5.3)",
                    labelEn: "Roles & responsibilities (5.3)",
                    addLabelPt: "Adicionar papel",
                    addLabelEn: "Add role",
                    columns: [
                              {
                                        key: "role",
                                        labelPt: "Papel",
                                        labelEn: "Role",
                                        placeholder: "Ex: CISO, DPO, Risk Owner, Asset Owner"
                              },
                              {
                                        key: "person",
                                        labelPt: "Titular",
                                        labelEn: "Holder",
                                        placeholder: "Nome / função"
                              },
                              {
                                        key: "responsibilities",
                                        labelPt: "Responsabilidades",
                                        labelEn: "Responsibilities",
                                        placeholder: "Descrição clara das responsabilidades atribuídas"
                              },
                              {
                                        key: "delegation",
                                        labelPt: "Substituto",
                                        labelEn: "Delegate",
                                        placeholder: "Quem assume em caso de ausência"
                              }
                    ],
                    pdfWidths: [
                              1,
                              1,
                              2.2,
                              1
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
                    heading: "2. ISMS scope (cl. 4.3)",
                    bodyKey: "isms_scope"
          },
          {
                    heading: "3. Internal & external issues (cl. 4.1)",
                    fieldKeys: [
                              "internal_issues",
                              "external_issues"
                    ]
          },
          {
                    heading: "4. Stakeholders (cl. 4.2)",
                    tableKey: "stakeholders"
          },
          {
                    heading: "5. Information security policy (cl. 5.2)",
                    bodyKey: "policy"
          },
          {
                    heading: "6. Leadership commitment (cl. 5.1)",
                    bodyKey: "leadership_commitment"
          },
          {
                    heading: "7. Roles & responsibilities (cl. 5.3)",
                    tableKey: "roles"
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
