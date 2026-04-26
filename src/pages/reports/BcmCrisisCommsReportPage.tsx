import SimpleReportPage from "./SimpleReportPage";

export default function BcmCrisisCommsReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "bcm_crisis_communication",
        titlePt: "Plano de Comunicação de Crise (Crisis Communications)",
        titleEn: "Crisis Communications Plan",
        legalNotice: "ISO 22301:2019 §8.4 · ISO 22398:2013",
        pdfSubtitle: "Crisis Communications Plan",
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
                    labelPt: "Crisis comms lead / PR",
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
                    labelPt: "Cenários de ativação",
                    labelEn: "Activation scenarios",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Tipos de crise: ciberataque com fuga de dados, indisponibilidade prolongada, lesões a pessoas."
          },
          {
                    key: "spokesperson",
                    labelPt: "Porta-voz designado e suplente",
                    labelEn: "Designated spokesperson and backup",
                    placeholder: "Nomes, contactos 24/7, formação media training"
          },
          {
                    key: "holdingStatements",
                    labelPt: "Holding statements pré-aprovados",
                    labelEn: "Pre-approved holding statements",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Templates por cenário, em PT/EN, aprovados pela direção e jurídico."
          },
          {
                    key: "media",
                    labelPt: "Estratégia para media e redes sociais",
                    labelEn: "Media & social media strategy",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Canais oficiais, monitorização (mentions), prazos de resposta, escalação."
          },
          {
                    key: "conclusions",
                    labelPt: "Lições aprendidas e melhorias",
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
                    labelPt: "Stakeholders e cadência de comunicação",
                    labelEn: "Stakeholders & communication cadence",
                    addLabelPt: "Adicionar stakeholder",
                    addLabelEn: "Add stakeholder",
                    columns: [
                              {
                                        key: "group",
                                        labelPt: "Grupo",
                                        labelEn: "Group",
                                        placeholder: "Clientes/Colaboradores/Reguladores/Investidores/Imprensa"
                              },
                              {
                                        key: "channel",
                                        labelPt: "Canal",
                                        labelEn: "Channel",
                                        placeholder: "Email/SMS/Site/Press release"
                              },
                              {
                                        key: "owner",
                                        labelPt: "Owner",
                                        labelEn: "Owner"
                              },
                              {
                                        key: "first",
                                        labelPt: "1ª comunicação",
                                        labelEn: "First comm.",
                                        width: "120px",
                                        placeholder: "Ex: T+1h"
                              },
                              {
                                        key: "frequency",
                                        labelPt: "Frequência updates",
                                        labelEn: "Update freq.",
                                        width: "120px"
                              }
                    ],
                    pdfWidths: [
                              1.2,
                              1.1,
                              1,
                              0.8,
                              0.8
                    ]
          },
          {
                    key: "contacts",
                    labelPt: "Lista de contactos críticos",
                    labelEn: "Critical contacts list",
                    addLabelPt: "Adicionar contacto",
                    addLabelEn: "Add contact",
                    columns: [
                              {
                                        key: "name",
                                        labelPt: "Nome",
                                        labelEn: "Name"
                              },
                              {
                                        key: "role",
                                        labelPt: "Função",
                                        labelEn: "Role"
                              },
                              {
                                        key: "phone",
                                        labelPt: "Telefone (24/7)",
                                        labelEn: "Phone (24/7)"
                              },
                              {
                                        key: "email",
                                        labelPt: "Email",
                                        labelEn: "Email"
                              },
                              {
                                        key: "backup",
                                        labelPt: "Suplente",
                                        labelEn: "Backup"
                              }
                    ],
                    pdfWidths: [
                              1.1,
                              1,
                              1,
                              1.4,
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
                    heading: "2. Activation scenarios",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Spokesperson",
                    fieldKeys: [
                              "spokesperson"
                    ]
          },
          {
                    heading: "4. Holding statements",
                    bodyKey: "holdingStatements"
          },
          {
                    heading: "5. Media & social",
                    bodyKey: "media"
          },
          {
                    heading: "6. Stakeholders cadence",
                    tableKey: "stakeholders"
          },
          {
                    heading: "7. Critical contacts",
                    tableKey: "contacts"
          },
          {
                    heading: "8. Lessons learned",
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
