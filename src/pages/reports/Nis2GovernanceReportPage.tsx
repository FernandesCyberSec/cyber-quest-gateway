import SimpleReportPage from "./SimpleReportPage";

export default function Nis2GovernanceReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nis2_governance_accountability",
        titlePt: "NIS2 — Governança e Responsabilização do Órgão de Gestão (Art. 20)",
        titleEn: "NIS2 — Governance & Management Body Accountability (Art. 20)",
        legalNotice: "Diretiva (UE) 2022/2555 Art. 20 · DL 65/2021",
        pdfSubtitle: "NIS2 Governance & Board Accountability",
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
                    labelPt: "Secretário do Conselho/CISO",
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
                    key: "essentialOrImportant",
                    labelPt: "Classificação NIS2",
                    labelEn: "NIS2 classification",
                    placeholder: "Ex: Essencial / Importante (Anexos I/II)"
          },
          {
                    key: "supervisor",
                    labelPt: "Autoridade competente",
                    labelEn: "Competent authority",
                    placeholder: "Ex: CNCS (PT)"
          },
          {
                    key: "board_training",
                    labelPt: "Formação obrigatória dos membros do órgão de gestão (Art. 20.2)",
                    labelEn: "Mandatory training of management body (Art. 20.2)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Conteúdos, formador, data, duração, evidência (lista de presenças, certificados). Mínimo anual."
          },
          {
                    key: "decisions",
                    labelPt: "Decisões aprovadas pelo órgão de gestão",
                    labelEn: "Management body approved decisions",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Lista atas com decisões: aprovação de política, budget, plano de risco, escalações. Inclui datas e nº de ata."
          },
          {
                    key: "accountability",
                    labelPt: "Mecanismo de responsabilização",
                    labelEn: "Accountability mechanism",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Como falhas/violações são imputadas aos membros (Art. 20.1). Sanções pessoais possíveis. Procedimento de reporte."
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
                    key: "members",
                    labelPt: "Membros do órgão de gestão (formados)",
                    labelEn: "Management body members (trained)",
                    addLabelPt: "Adicionar membro",
                    addLabelEn: "Add member",
                    columns: [
                              {
                                        key: "name",
                                        labelPt: "Nome",
                                        labelEn: "Name"
                              },
                              {
                                        key: "role",
                                        labelPt: "Função",
                                        labelEn: "Role",
                                        placeholder: "CEO, CFO, Board member"
                              },
                              {
                                        key: "trainingDate",
                                        labelPt: "Data formação",
                                        labelEn: "Training date",
                                        width: "120px"
                              },
                              {
                                        key: "duration",
                                        labelPt: "Horas",
                                        labelEn: "Hours",
                                        width: "80px"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence",
                                        placeholder: "Ref. certificado/registo LMS"
                              }
                    ],
                    pdfWidths: [
                              1.3,
                              1,
                              0.9,
                              0.5,
                              1.3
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
                              "essentialOrImportant",
                              "supervisor"
                    ]
          },
          {
                    heading: "2. Board training (Art. 20.2)",
                    bodyKey: "board_training"
          },
          {
                    heading: "3. Trained members",
                    tableKey: "members"
          },
          {
                    heading: "4. Approved decisions",
                    bodyKey: "decisions"
          },
          {
                    heading: "5. Accountability mechanism (Art. 20.1)",
                    bodyKey: "accountability"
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
