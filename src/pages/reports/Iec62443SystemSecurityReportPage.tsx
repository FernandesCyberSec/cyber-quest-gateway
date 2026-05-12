import SimpleReportPage from "./SimpleReportPage";

export default function Iec62443SystemSecurityReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iec62443_system_security",
        titlePt: "IEC 62443-3-3 — Requisitos de Segurança do Sistema (SR)",
        titleEn: "IEC 62443-3-3 — System Security Requirements (SR)",
        legalNotice: "IEC 62443-3-3:2013 · 7 Foundational Requirements (FR1-FR7)",
        pdfSubtitle: "IACS System Security Requirements per SL-T",
        accent: [251, 191, 36],
        orgKey: "organization", authorKey: "author",
        fields: [
          { key: "organization", labelPt: "Organização / IACS", labelEn: "Organization / IACS" },
          { key: "author", labelPt: "Avaliador", labelEn: "Assessor" },
          { key: "scope", labelPt: "Âmbito do sistema", labelEn: "System scope", type: "textarea", full: true, rows: 3 },
          { key: "slt", labelPt: "SL-T alvo (por zona)", labelEn: "Target SL-T (per zone)", placeholder: "Ex: Z-01: SL-T 2 / Z-02: SL-T 3" },
          { key: "assessmentDate", labelPt: "Data", labelEn: "Date", type: "date" },
          { key: "summary", labelPt: "Sumário de conformidade", labelEn: "Compliance summary", type: "textarea", full: true, rows: 4 },
          { key: "gaps", labelPt: "Gaps e plano", labelEn: "Gaps & plan", type: "textarea", full: true, rows: 4 },
        ],
        tables: [
          {
            key: "frs", labelPt: "FRs e SR/RE avaliados", labelEn: "FRs and SR/RE assessed",
            addLabelPt: "Adicionar requisito", addLabelEn: "Add requirement",
            columns: [
              { key: "fr", labelPt: "FR", labelEn: "FR", width: "70px", placeholder: "FR1..FR7" },
              { key: "sr", labelPt: "SR/RE", labelEn: "SR/RE", width: "100px", placeholder: "SR 1.1, RE 1" },
              { key: "desc", labelPt: "Descrição", labelEn: "Description" },
              { key: "slt", labelPt: "SL-T", labelEn: "SL-T", width: "70px" },
              { key: "sla", labelPt: "SL-A", labelEn: "SL-A", width: "70px" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "90px", placeholder: "OK/Gap" },
            ],
            pdfWidths: [0.4, 0.6, 1.8, 0.4, 0.4, 0.5],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "author", "scope", "slt", "assessmentDate"] },
          { heading: "2. Compliance summary", bodyKey: "summary" },
          { heading: "3. FRs & SR/RE", tableKey: "frs" },
          { heading: "4. Gaps & plan", bodyKey: "gaps" },
        ],
      }}
    />
  );
}
