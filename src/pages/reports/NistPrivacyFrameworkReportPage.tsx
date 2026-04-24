import SimpleReportPage from "./SimpleReportPage";

export default function NistPrivacyFrameworkReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nist_privacy_framework",
        titlePt: "NIST Privacy Framework 1.0 — Avaliação",
        titleEn: "NIST Privacy Framework 1.0 — Assessment",
        legalNotice: "NIST Privacy Framework 1.0 (Jan 2020) · alinhamento com RGPD",
        pdfSubtitle: "NIST Privacy Framework 1.0 Assessment",
        accent: [37, 99, 235],
        orgKey: "organization", authorKey: "assessor",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "assessor", labelPt: "Avaliador / DPO", labelEn: "Assessor / DPO" },
          { key: "assessmentDate", labelPt: "Data", labelEn: "Date", type: "date" },
          { key: "context", labelPt: "Contexto e ecosistema de privacidade", labelEn: "Privacy context and ecosystem", type: "textarea", full: true, rows: 4 },
          { key: "gdprAlignment", labelPt: "Alinhamento com RGPD", labelEn: "GDPR alignment", type: "textarea", full: true, rows: 3 },
          { key: "actions", labelPt: "Plano de ação", labelEn: "Action plan", type: "textarea", full: true, rows: 4 },
        ],
        tables: [
          {
            key: "functions",
            labelPt: "5 Funções de Privacidade",
            labelEn: "5 Privacy Functions",
            addLabelPt: "Adicionar categoria",
            addLabelEn: "Add category",
            columns: [
              { key: "fn", labelPt: "Função", labelEn: "Function", width: "110px", placeholder: "Identify-P / Govern-P / Control-P / Communicate-P / Protect-P" },
              { key: "category", labelPt: "Categoria", labelEn: "Category" },
              { key: "current", labelPt: "Tier atual", labelEn: "Current Tier", width: "100px", placeholder: "1-4" },
              { key: "target", labelPt: "Tier alvo", labelEn: "Target Tier", width: "100px" },
              { key: "gap", labelPt: "Lacuna", labelEn: "Gap" },
            ],
            pdfWidths: [0.7, 1.5, 0.5, 0.5, 1.8],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "assessor", "assessmentDate"] },
          { heading: "2. Privacy context", bodyKey: "context" },
          { heading: "3. Function maturity", tableKey: "functions" },
          { heading: "4. GDPR alignment", bodyKey: "gdprAlignment" },
          { heading: "5. Action plan", bodyKey: "actions" },
        ],
      }}
    />
  );
}
