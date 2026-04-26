import SimpleReportPage from "./SimpleReportPage";

export default function RedInitialAccessReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "redteam_initial_access_campaign",
        titlePt: "Red Team — Campanha de Initial Access",
        titleEn: "Red Team — Initial Access Campaign",
        legalNotice: "MITRE ATT&CK TA0001 · TIBER-EU · Lei 109/2009",
        pdfSubtitle: "Red Team Initial Access Campaign",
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
                    key: "authorizationRef",
                    labelPt: "Ref. autorização escrita (board)",
                    labelEn: "Written authorization ref (board)",
                    full: true
          },
          {
                    key: "vector",
                    labelPt: "Vetor",
                    labelEn: "Vector",
                    placeholder: "Spear-phishing/Watering hole/Supply chain/USB drop"
          },
          {
                    key: "pretext",
                    labelPt: "Pretexto / cenário",
                    labelEn: "Pretext / scenario",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Tema, persona usada, alinhamento com TI sobre campanhas legítimas."
          },
          {
                    key: "infrastructure",
                    labelPt: "Infraestrutura ofensiva",
                    labelEn: "Offensive infrastructure",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Domínios registados, redirectors, C2 framework (Cobalt Strike/Mythic/Sliver), katz."
          },
          {
                    key: "results",
                    labelPt: "Resultados",
                    labelEn: "Results",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Email entregue/aberto/clicado, payload executado, MFA bypass, sessões obtidas."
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
        tables: [
          {
                    key: "metrics",
                    labelPt: "Métricas da campanha",
                    labelEn: "Campaign metrics",
                    addLabelPt: "Adicionar métrica",
                    addLabelEn: "Add metric",
                    columns: [
                              {
                                        key: "stage",
                                        labelPt: "Fase",
                                        labelEn: "Stage",
                                        placeholder: "Delivered/Opened/Clicked/Submitted/Executed"
                              },
                              {
                                        key: "count",
                                        labelPt: "Contagem",
                                        labelEn: "Count",
                                        width: "100px"
                              },
                              {
                                        key: "rate",
                                        labelPt: "Taxa %",
                                        labelEn: "Rate %",
                                        width: "100px"
                              },
                              {
                                        key: "blockedBy",
                                        labelPt: "Bloqueado por",
                                        labelEn: "Blocked by"
                              }
                    ],
                    pdfWidths: [
                              1.5,
                              0.7,
                              0.7,
                              1.7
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
                              "authorizationRef",
                              "vector"
                    ]
          },
          {
                    heading: "2. Pretext",
                    bodyKey: "pretext"
          },
          {
                    heading: "3. Infrastructure",
                    bodyKey: "infrastructure"
          },
          {
                    heading: "4. Metrics",
                    tableKey: "metrics"
          },
          {
                    heading: "5. Results",
                    bodyKey: "results"
          },
          {
                    heading: "6. Conclusions",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
