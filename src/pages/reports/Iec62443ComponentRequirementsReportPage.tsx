import SimpleReportPage from "./SimpleReportPage";

export default function Iec62443ComponentRequirementsReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iec62443_component_requirements",
        titlePt: "IEC 62443-4-2 — Requisitos por Componente (CR)",
        titleEn: "IEC 62443-4-2 — Component Requirements (CR)",
        legalNotice: "IEC 62443-4-2:2019 · IEC 62443-4-1 (Secure Development Lifecycle)",
        pdfSubtitle: "Component Security Requirements per SL-C",
        accent: [251, 191, 36],
        orgKey: "organization", authorKey: "author",
        fields: [
          { key: "organization", labelPt: "Fabricante / Integrador", labelEn: "Vendor / Integrator" },
          { key: "author", labelPt: "Avaliador", labelEn: "Assessor" },
          { key: "product", labelPt: "Produto / Componente", labelEn: "Product / Component", placeholder: "Ex: PLC modelo X v2.1" },
          { key: "ctype", labelPt: "Tipo de componente", labelEn: "Component type", placeholder: "embedded / host / network / software app" },
          { key: "slc", labelPt: "SL-C alvo", labelEn: "Target SL-C", placeholder: "1/2/3/4" },
          { key: "assessmentDate", labelPt: "Data", labelEn: "Date", type: "date" },
          { key: "summary", labelPt: "Sumário", labelEn: "Summary", type: "textarea", full: true, rows: 4 },
          { key: "gaps", labelPt: "Gaps e plano", labelEn: "Gaps & plan", type: "textarea", full: true, rows: 3 },
        ],
        tables: [
          {
            key: "crs", labelPt: "CR avaliados", labelEn: "CR assessed",
            addLabelPt: "Adicionar CR", addLabelEn: "Add CR",
            columns: [
              { key: "fr", labelPt: "FR", labelEn: "FR", width: "70px" },
              { key: "cr", labelPt: "CR/RE", labelEn: "CR/RE", width: "100px" },
              { key: "desc", labelPt: "Descrição", labelEn: "Description" },
              { key: "slc", labelPt: "SL-C", labelEn: "SL-C", width: "70px" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "90px" },
            ],
            pdfWidths: [0.4, 0.6, 2.0, 0.4, 0.5],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "author", "product", "ctype", "slc", "assessmentDate"] },
          { heading: "2. Summary", bodyKey: "summary" },
          { heading: "3. CR assessed", tableKey: "crs" },
          { heading: "4. Gaps & plan", bodyKey: "gaps" },
        ],
      }}
    />
  );
}
