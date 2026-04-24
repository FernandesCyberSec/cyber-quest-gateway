import SimpleReportPage from "./SimpleReportPage";

export default function RedTeamReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "red_team_engagement",
        titlePt: "Red Team Engagement (TIBER-EU / CBEST)",
        titleEn: "Red Team Engagement (TIBER-EU / CBEST)",
        legalNotice: "TIBER-EU Framework (ECB) · CBEST (BoE) · MITRE ATT&CK · Lei 109/2009",
        pdfSubtitle: "Red Team Engagement Report",
        accent: [124, 58, 237],
        orgKey: "client", authorKey: "lead",
        fields: [
          { key: "client", labelPt: "Cliente", labelEn: "Client" },
          { key: "lead", labelPt: "Red Team lead", labelEn: "Red Team lead" },
          { key: "engagementId", labelPt: "ID engagement", labelEn: "Engagement ID" },
          { key: "duration", labelPt: "Duração", labelEn: "Duration" },
          { key: "authorizationRef", labelPt: "Ref. autorização escrita (board)", labelEn: "Written authorization ref (board)", full: true },
          { key: "ti", labelPt: "Threat intelligence (atores emulados)", labelEn: "Threat intelligence (emulated actors)", type: "textarea", full: true, rows: 3 },
          { key: "scenarios", labelPt: "Cenários executados", labelEn: "Scenarios executed", type: "textarea", full: true, rows: 4 },
          { key: "objectives", labelPt: "Objetivos críticos (flags) atingidos", labelEn: "Critical objectives (flags) achieved", type: "textarea", full: true, rows: 3 },
          { key: "blueResponse", labelPt: "Resposta do Blue Team observada", labelEn: "Observed Blue Team response", type: "textarea", full: true, rows: 4 },
          { key: "lessons", labelPt: "Lições aprendidas e roadmap", labelEn: "Lessons learned and roadmap", type: "textarea", full: true, rows: 4 },
        ],
        tables: [
          {
            key: "ttps",
            labelPt: "TTPs utilizadas (ATT&CK)",
            labelEn: "TTPs used (ATT&CK)",
            addLabelPt: "Adicionar TTP",
            addLabelEn: "Add TTP",
            columns: [
              { key: "id", labelPt: "ATT&CK", labelEn: "ATT&CK", width: "100px" },
              { key: "tactic", labelPt: "Tática", labelEn: "Tactic", width: "150px" },
              { key: "technique", labelPt: "Técnica", labelEn: "Technique" },
              { key: "outcome", labelPt: "Resultado", labelEn: "Outcome", width: "150px", placeholder: "Sucesso/Detetado/Bloqueado" },
              { key: "mttd", labelPt: "MTTD", labelEn: "MTTD", width: "100px" },
            ],
            pdfWidths: [0.6, 1, 1.7, 0.8, 0.5],
          },
        ],
        pdfSections: [
          { heading: "1. Engagement", fieldKeys: ["client", "lead", "engagementId", "duration", "authorizationRef"] },
          { heading: "2. Threat intelligence", bodyKey: "ti" },
          { heading: "3. Scenarios", bodyKey: "scenarios" },
          { heading: "4. TTPs (ATT&CK)", tableKey: "ttps" },
          { heading: "5. Objectives achieved", bodyKey: "objectives" },
          { heading: "6. Blue Team response", bodyKey: "blueResponse" },
          { heading: "7. Lessons learned & roadmap", bodyKey: "lessons" },
        ],
      }}
    />
  );
}
