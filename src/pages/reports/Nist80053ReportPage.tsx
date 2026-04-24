import SimpleReportPage from "./SimpleReportPage";

export default function Nist80053ReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nist_800_53_assessment",
        titlePt: "NIST SP 800-53 Rev. 5 — Avaliação de Controlos",
        titleEn: "NIST SP 800-53 Rev. 5 — Control Assessment",
        legalNotice: "NIST SP 800-53 Rev. 5 · NIST SP 800-53A Rev. 5",
        pdfSubtitle: "NIST SP 800-53 Rev. 5 Control Assessment",
        accent: [37, 99, 235],
        orgKey: "organization", authorKey: "assessor",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "assessor", labelPt: "Avaliador", labelEn: "Assessor" },
          { key: "system", labelPt: "Sistema (FIPS 199)", labelEn: "System (FIPS 199)", placeholder: "Low/Moderate/High" },
          { key: "assessmentDate", labelPt: "Data", labelEn: "Date", type: "date" },
          { key: "scope", labelPt: "Âmbito e baseline", labelEn: "Scope and baseline", type: "textarea", full: true },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4 },
          { key: "poam", labelPt: "POA&M (Plan of Action & Milestones)", labelEn: "POA&M (Plan of Action & Milestones)", type: "textarea", full: true, rows: 4 },
        ],
        tables: [
          {
            key: "controls",
            labelPt: "Controlos avaliados (por família)",
            labelEn: "Assessed controls (per family)",
            addLabelPt: "Adicionar controlo",
            addLabelEn: "Add control",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "90px", placeholder: "AC-2" },
              { key: "family", labelPt: "Família", labelEn: "Family", width: "80px", placeholder: "AC" },
              { key: "title", labelPt: "Título", labelEn: "Title" },
              { key: "method", labelPt: "Método", labelEn: "Method", width: "120px", placeholder: "Examine/Interview/Test" },
              { key: "result", labelPt: "Resultado", labelEn: "Result", width: "120px", placeholder: "Satisfied/Other than satisfied" },
              { key: "evidence", labelPt: "Evidência", labelEn: "Evidence" },
            ],
            pdfWidths: [0.5, 0.4, 1.3, 0.7, 0.9, 1.6],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "system", "assessor", "assessmentDate"] },
          { heading: "2. Scope and baseline", bodyKey: "scope" },
          { heading: "3. Executive summary", bodyKey: "summary" },
          { heading: "4. Control assessment", tableKey: "controls" },
          { heading: "5. POA&M", bodyKey: "poam" },
        ],
      }}
    />
  );
}
