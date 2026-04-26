import SimpleReportPage from "./SimpleReportPage";

export default function Nis2EarlyWarningReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nis2_24h_early_warning",
        titlePt: "NIS2 — Aviso Preliminar 24h (Art. 23.4.a)",
        titleEn: "NIS2 — 24h Early Warning (Art. 23.4.a)",
        legalNotice: "Diretiva (UE) 2022/2555 Art. 23.4(a) · CNCS (PT)",
        pdfSubtitle: "NIS2 Early Warning Notification (24h)",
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
                    labelPt: "Coordenador de incidente",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "incidentId",
                    labelPt: "ID do incidente",
                    labelEn: "Incident ID",
                    placeholder: "Ex: INC-2026-014"
          },
          {
                    key: "detectionTimestamp",
                    labelPt: "Timestamp da deteção (UTC)",
                    labelEn: "Detection timestamp (UTC)",
                    placeholder: "ISO 8601: 2026-04-26T08:14:00Z"
          },
          {
                    key: "warningSentAt",
                    labelPt: "Aviso enviado em (UTC)",
                    labelEn: "Warning sent at (UTC)",
                    placeholder: "Calcula tempo decorrido — máximo 24h"
          },
          {
                    key: "csirt",
                    labelPt: "Autoridade notificada (CSIRT/CNCS)",
                    labelEn: "Notified authority (CSIRT/CNCS)",
                    placeholder: "Ex: CNCS via portal CSIRT.PT"
          },
          {
                    key: "suspectedMalicious",
                    labelPt: "Suspeita de ato malicioso (Sim/Não)",
                    labelEn: "Suspected malicious (Yes/No)",
                    placeholder: "Sim/Não — explicar brevemente"
          },
          {
                    key: "crossBorder",
                    labelPt: "Impacto transfronteiriço (Sim/Não)",
                    labelEn: "Cross-border impact (Yes/No)",
                    placeholder: "Identifica EM afetados se aplicável"
          },
          {
                    key: "preliminaryDescription",
                    labelPt: "Descrição preliminar",
                    labelEn: "Preliminary description",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Resumo factual: o que foi observado, sistemas afetados, indicadores. Sem especulação."
          },
          {
                    key: "impactAssessment",
                    labelPt: "Avaliação preliminar do impacto",
                    labelEn: "Preliminary impact assessment",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Disrupção operacional, nº utilizadores afetados, perda financeira estimada, dados pessoais envolvidos."
          },
          {
                    key: "actions_initiated",
                    labelPt: "Ações já iniciadas",
                    labelEn: "Actions already taken",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Contenção em curso, acionamento de IR team, comunicação interna."
          },
          {
                    key: "next_steps",
                    labelPt: "Próximos passos e prazo do 72h update",
                    labelEn: "Next steps and 72h update timeline",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Quando será enviada a notificação de 72h, quem é o ponto de contacto."
          }
],
        tables: [],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "incidentId"
                    ]
          },
          {
                    heading: "2. Timing",
                    fieldKeys: [
                              "detectionTimestamp",
                              "warningSentAt"
                    ]
          },
          {
                    heading: "3. Authority",
                    fieldKeys: [
                              "csirt",
                              "suspectedMalicious",
                              "crossBorder"
                    ]
          },
          {
                    heading: "4. Preliminary description",
                    bodyKey: "preliminaryDescription"
          },
          {
                    heading: "5. Impact (preliminary)",
                    bodyKey: "impactAssessment"
          },
          {
                    heading: "6. Initial actions",
                    bodyKey: "actions_initiated"
          },
          {
                    heading: "7. Next steps",
                    bodyKey: "next_steps"
          }
],
      }}
    />
  );
}
