import SimpleReportPage from "./SimpleReportPage";

export default function PurpleTeamReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "purple_team_exercise",
        titlePt: "Purple Team — Exercício de Validação de Deteções",
        titleEn: "Purple Team — Detection Validation Exercise",
        legalNotice: "MITRE ATT&CK · Atomic Red Team · CALDERA · autorização escrita obrigatória",
        pdfSubtitle: "Purple Team Detection Validation",
        accent: [124, 58, 237],
        orgKey: "organization", authorKey: "lead",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "lead", labelPt: "Lead Purple Team", labelEn: "Purple Team lead" },
          { key: "redLead", labelPt: "Red Team lead", labelEn: "Red Team lead" },
          { key: "blueLead", labelPt: "Blue Team lead", labelEn: "Blue Team lead" },
          { key: "exerciseDate", labelPt: "Data do exercício", labelEn: "Exercise date", type: "date" },
          { key: "objective", labelPt: "Objetivos do exercício", labelEn: "Exercise objectives", type: "textarea", full: true, rows: 3 },
          { key: "scenario", labelPt: "Cenário e ator emulado", labelEn: "Scenario and emulated actor", type: "textarea", full: true, rows: 3 },
          { key: "improvements", labelPt: "Melhorias propostas", labelEn: "Proposed improvements", type: "textarea", full: true, rows: 4 },
        ],
        tables: [
          {
            key: "techniques",
            labelPt: "Técnicas testadas (ATT&CK)",
            labelEn: "Tested techniques (ATT&CK)",
            addLabelPt: "Adicionar técnica",
            addLabelEn: "Add technique",
            columns: [
              { key: "id", labelPt: "ATT&CK", labelEn: "ATT&CK", width: "100px", placeholder: "T1059.001" },
              { key: "name", labelPt: "Técnica", labelEn: "Technique" },
              { key: "tool", labelPt: "Ferramenta", labelEn: "Tool", width: "150px", placeholder: "Atomic, CALDERA..." },
              { key: "detected", labelPt: "Detetado?", labelEn: "Detected?", width: "100px", placeholder: "Sim/Parcial/Não" },
              { key: "alertSrc", labelPt: "Alerta/fonte", labelEn: "Alert/source" },
              { key: "gap", labelPt: "Lacuna", labelEn: "Gap" },
            ],
            pdfWidths: [0.6, 1.3, 0.8, 0.6, 1.2, 1.5],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "lead", "redLead", "blueLead", "exerciseDate"] },
          { heading: "2. Objectives", bodyKey: "objective" },
          { heading: "3. Scenario", bodyKey: "scenario" },
          { heading: "4. Tested techniques", tableKey: "techniques" },
          { heading: "5. Improvements", bodyKey: "improvements" },
        ],
      }}
    />
  );
}
