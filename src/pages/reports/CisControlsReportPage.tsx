import SimpleReportPage from "./SimpleReportPage";

export default function CisControlsReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "cis_controls_assessment",
        titlePt: "CIS Controls v8.1 — Avaliação por IG",
        titleEn: "CIS Controls v8.1 — IG Assessment",
        legalNotice: "CIS Controls v8.1 (2024) · CIS-CAT Pro · NIST CSF mapping",
        pdfSubtitle: "CIS Controls v8.1 Assessment per Implementation Group",
        accent: [16, 185, 129],
        orgKey: "organization", authorKey: "assessor",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "assessor", labelPt: "Avaliador", labelEn: "Assessor" },
          { key: "assessmentDate", labelPt: "Data da avaliação", labelEn: "Assessment date", type: "date" },
          { key: "ig", labelPt: "Implementation Group alvo (IG1/IG2/IG3)", labelEn: "Target Implementation Group (IG1/IG2/IG3)" },
          { key: "scope", labelPt: "Âmbito (sistemas, sites, BUs)", labelEn: "Scope (systems, sites, BUs)", type: "textarea", full: true },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4 },
          { key: "roadmap", labelPt: "Roadmap (12-24 meses)", labelEn: "Roadmap (12-24 months)", type: "textarea", full: true, rows: 4 },
        ],
        tables: [
          {
            key: "controls",
            labelPt: "Avaliação dos 18 CIS Controls",
            labelEn: "18 CIS Controls assessment",
            addLabelPt: "Adicionar controlo",
            addLabelEn: "Add control",
            columns: [
              { key: "id", labelPt: "#", labelEn: "#", width: "60px", placeholder: "01" },
              { key: "name", labelPt: "Controlo", labelEn: "Control", placeholder: "Inventory of Enterprise Assets" },
              { key: "ig", labelPt: "IG", labelEn: "IG", width: "80px", placeholder: "IG1" },
              { key: "safeguards", labelPt: "Safeguards (n/total)", labelEn: "Safeguards (n/total)", width: "120px" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "120px", placeholder: "Implemented/Partial/N-A" },
              { key: "evidence", labelPt: "Evidência", labelEn: "Evidence" },
            ],
            pdfWidths: [0.4, 1.6, 0.4, 0.8, 0.9, 1.6],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "assessor", "assessmentDate", "ig"] },
          { heading: "2. Scope", bodyKey: "scope" },
          { heading: "3. Executive summary", bodyKey: "summary" },
          { heading: "4. Controls assessment", tableKey: "controls" },
          { heading: "5. Roadmap", bodyKey: "roadmap" },
        ],
      }}
    />
  );
}
