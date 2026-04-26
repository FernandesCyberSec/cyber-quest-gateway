import SimpleReportPage from "./SimpleReportPage";

export default function IrDataBreachReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "ir_data_breach",
        titlePt: "Notificação de Violação de Dados Pessoais (RGPD Art. 33-34)",
        titleEn: "Personal Data Breach Notification (GDPR Art. 33-34)",
        legalNotice: "RGPD Art. 33-34 · Lei 58/2019 · CNPD Reg. 1/2018 · EDPB Guidelines 9/2022",
        pdfSubtitle: "Personal Data Breach Notification",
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
                    labelPt: "DPO",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "controller",
                    labelPt: "Responsável pelo tratamento",
                    labelEn: "Data controller"
          },
          {
                    key: "incidentId",
                    labelPt: "ID incidente",
                    labelEn: "Incident ID"
          },
          {
                    key: "discovery",
                    labelPt: "Data e hora de tomada de conhecimento (UTC)",
                    labelEn: "Awareness date/time (UTC)"
          },
          {
                    key: "notifyDeadline",
                    labelPt: "Prazo 72h termina em",
                    labelEn: "72h deadline ends at"
          },
          {
                    key: "natureOfBreach",
                    labelPt: "Natureza da violação",
                    labelEn: "Nature of breach",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Confidencialidade/integridade/disponibilidade. Causa: ataque externo, erro humano, falha técnica."
          },
          {
                    key: "categoriesData",
                    labelPt: "Categorias e nº aproximado de titulares",
                    labelEn: "Data categories and approx. number of subjects",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Categorias (nome, email, NIF, dados de saúde...) e estimativa de afetados."
          },
          {
                    key: "consequences",
                    labelPt: "Consequências prováveis",
                    labelEn: "Likely consequences",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Risco de fraude, roubo de identidade, dano reputacional, discriminação."
          },
          {
                    key: "measuresTaken",
                    labelPt: "Medidas adotadas/propostas",
                    labelEn: "Measures taken/proposed",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Contenção, mitigação, notificação. Como minimizou consequências."
          },
          {
                    key: "highRiskAssessment",
                    labelPt: "Risco elevado para os titulares (Art. 34)",
                    labelEn: "High risk to data subjects (Art. 34)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Avaliação: risco elevado → comunicação direta aos titulares (sem demora injustificada)."
          },
          {
                    key: "subjectComms",
                    labelPt: "Comunicação aos titulares",
                    labelEn: "Communication to data subjects",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Texto da comunicação (linguagem clara), canal, data, exceções aplicáveis (Art. 34.3)."
          },
          {
                    key: "dpoOpinion",
                    labelPt: "Parecer do DPO",
                    labelEn: "DPO opinion",
                    type: "textarea",
                    full: true,
                    rows: 3
          },
          {
                    key: "conclusions",
                    labelPt: "Conclusões e recomendações",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          }
],
        tables: [],
        pdfSections: [
          {
                    heading: "1. Controller & DPO",
                    fieldKeys: [
                              "organization",
                              "controller",
                              "author"
                    ]
          },
          {
                    heading: "2. Identification",
                    fieldKeys: [
                              "incidentId",
                              "discovery",
                              "notifyDeadline"
                    ]
          },
          {
                    heading: "3. Nature of breach",
                    bodyKey: "natureOfBreach"
          },
          {
                    heading: "4. Categories & subjects",
                    bodyKey: "categoriesData"
          },
          {
                    heading: "5. Likely consequences",
                    bodyKey: "consequences"
          },
          {
                    heading: "6. Measures taken",
                    bodyKey: "measuresTaken"
          },
          {
                    heading: "7. High risk assessment (Art. 34)",
                    bodyKey: "highRiskAssessment"
          },
          {
                    heading: "8. Communication to subjects",
                    bodyKey: "subjectComms"
          },
          {
                    heading: "9. DPO opinion",
                    bodyKey: "dpoOpinion"
          },
          {
                    heading: "10. Conclusions",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
