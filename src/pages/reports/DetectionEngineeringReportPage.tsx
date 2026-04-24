import SimpleReportPage from "./SimpleReportPage";

export default function DetectionEngineeringReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "detection_engineering",
        titlePt: "Detection Engineering — Catálogo Sigma/YARA",
        titleEn: "Detection Engineering — Sigma/YARA Catalogue",
        legalNotice: "Sigma Project · YARA · MITRE ATT&CK · DeTT&CT",
        pdfSubtitle: "Detection Engineering Lifecycle",
        accent: [16, 185, 129],
        orgKey: "organization", authorKey: "engineer",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "engineer", labelPt: "Engenheiro", labelEn: "Engineer" },
          { key: "reportDate", labelPt: "Data", labelEn: "Date", type: "date" },
          { key: "lifecycle", labelPt: "Ciclo de vida da regra (criar→testar→deploy→tuning→retiro)", labelEn: "Rule lifecycle (create→test→deploy→tune→retire)", type: "textarea", full: true, rows: 4 },
          { key: "kpi", labelPt: "KPIs (precision, FP rate, MTTD)", labelEn: "KPIs (precision, FP rate, MTTD)", type: "textarea", full: true, rows: 3 },
          { key: "gaps", labelPt: "Lacunas de cobertura ATT&CK", labelEn: "ATT&CK coverage gaps", type: "textarea", full: true, rows: 3 },
        ],
        tables: [
          {
            key: "rules",
            labelPt: "Catálogo de regras",
            labelEn: "Rule catalogue",
            addLabelPt: "Adicionar regra",
            addLabelEn: "Add rule",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "100px", placeholder: "DR-001" },
              { key: "type", labelPt: "Tipo", labelEn: "Type", width: "100px", placeholder: "Sigma/YARA/Lucene" },
              { key: "name", labelPt: "Nome", labelEn: "Name" },
              { key: "attack", labelPt: "ATT&CK", labelEn: "ATT&CK", width: "110px" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "120px", placeholder: "Draft/Testing/Prod/Retired" },
              { key: "owner", labelPt: "Owner", labelEn: "Owner", width: "120px" },
              { key: "lastTune", labelPt: "Último tuning", labelEn: "Last tuning", width: "110px" },
            ],
            pdfWidths: [0.4, 0.5, 1.3, 0.6, 0.6, 0.7, 0.6],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "engineer", "reportDate"] },
          { heading: "2. Rule lifecycle", bodyKey: "lifecycle" },
          { heading: "3. Rule catalogue", tableKey: "rules" },
          { heading: "4. KPIs", bodyKey: "kpi" },
          { heading: "5. Coverage gaps", bodyKey: "gaps" },
        ],
      }}
    />
  );
}
