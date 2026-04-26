import SimpleReportPage from "./SimpleReportPage";

export default function RedExecutiveReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "redteam_full_chain_executive",
        titlePt: "Red Team — Relatório Executivo (Full Kill Chain)",
        titleEn: "Red Team — Executive Report (Full Kill Chain)",
        legalNotice: "MITRE ATT&CK · TIBER-EU · Lei 109/2009",
        pdfSubtitle: "Red Team Executive Report",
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
                    labelPt: "Red Team Lead",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "client",
                    labelPt: "Cliente",
                    labelEn: "Client"
          },
          {
                    key: "engagementId",
                    labelPt: "ID engagement",
                    labelEn: "Engagement ID"
          },
          {
                    key: "duration",
                    labelPt: "Duração",
                    labelEn: "Duration"
          },
          {
                    key: "authorizationRef",
                    labelPt: "Ref. autorização escrita (board)",
                    labelEn: "Written authorization ref (board)",
                    full: true
          },
          {
                    key: "execSummary",
                    labelPt: "Sumário executivo (1-2 páginas)",
                    labelEn: "Executive summary (1-2 pages)",
                    type: "textarea",
                    full: true,
                    rows: 6,
                    placeholder: "Contexto, ameaça emulada, principais vitórias do Red, gaps críticos do Blue, decisão recomendada (investir em X)."
          },
          {
                    key: "businessImpact",
                    labelPt: "Impacto de negócio simulado",
                    labelEn: "Simulated business impact",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Em € se possível: paragem operacional, fuga de dados, fraude, dano reputacional."
          },
          {
                    key: "blueResponse",
                    labelPt: "Resposta do Blue Team",
                    labelEn: "Blue Team response",
                    type: "textarea",
                    full: true,
                    rows: 4
          },
          {
                    key: "topRisks",
                    labelPt: "Top 5 riscos identificados",
                    labelEn: "Top 5 identified risks",
                    type: "textarea",
                    full: true,
                    rows: 4
          },
          {
                    key: "roadmap",
                    labelPt: "Roadmap recomendado (90/180/365 dias)",
                    labelEn: "Recommended roadmap (90/180/365 days)",
                    type: "textarea",
                    full: true,
                    rows: 5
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
                    key: "killchain",
                    labelPt: "Resumo da kill chain",
                    labelEn: "Kill chain summary",
                    addLabelPt: "Adicionar fase",
                    addLabelEn: "Add phase",
                    columns: [
                              {
                                        key: "phase",
                                        labelPt: "Fase",
                                        labelEn: "Phase",
                                        width: "150px",
                                        placeholder: "Recon/Initial Access/...Impact"
                              },
                              {
                                        key: "tactic",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "100px"
                              },
                              {
                                        key: "summary",
                                        labelPt: "Resumo",
                                        labelEn: "Summary"
                              },
                              {
                                        key: "detected",
                                        labelPt: "Detetado?",
                                        labelEn: "Detected?",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              1,
                              0.6,
                              2.7,
                              0.5
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Engagement",
                    fieldKeys: [
                              "organization",
                              "author",
                              "client",
                              "engagementId",
                              "duration",
                              "authorizationRef"
                    ]
          },
          {
                    heading: "2. Executive summary",
                    bodyKey: "execSummary"
          },
          {
                    heading: "3. Business impact",
                    bodyKey: "businessImpact"
          },
          {
                    heading: "4. Kill chain summary",
                    tableKey: "killchain"
          },
          {
                    heading: "5. Blue Team response",
                    bodyKey: "blueResponse"
          },
          {
                    heading: "6. Top 5 risks",
                    bodyKey: "topRisks"
          },
          {
                    heading: "7. Roadmap (90/180/365 days)",
                    bodyKey: "roadmap"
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
