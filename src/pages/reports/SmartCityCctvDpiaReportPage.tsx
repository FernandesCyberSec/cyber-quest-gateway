import SimpleReportPage from "./SimpleReportPage";

export default function SmartCityCctvDpiaReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "smartcity_cctv_dpia",
        titlePt: "Smart City — DPIA de Videovigilância Urbana",
        titleEn: "Smart City — Urban CCTV DPIA",
        legalNotice: "RGPD Art. 35 · CNPD Del. 1789/2022 · Lei 67/2013",
        pdfSubtitle: "DPIA for urban CCTV / LPR",
        accent: [220, 38, 38],
        orgKey: "organization", authorKey: "dpo",
        fields: [
          { key: "organization", labelPt: "Município", labelEn: "Municipality" },
          { key: "dpo", labelPt: "DPO / Encarregado", labelEn: "DPO" },
          { key: "purpose", labelPt: "Finalidade do tratamento", labelEn: "Processing purpose", type: "textarea", full: true },
          { key: "legalBasis", labelPt: "Fundamento legal", labelEn: "Legal basis", type: "textarea", full: true, placeholder: "Lei 67/2013 / interesse público" },
          { key: "scope", labelPt: "Câmaras / LPR / Analytics", labelEn: "Cameras / LPR / Analytics", type: "textarea", full: true },
          { key: "retention", labelPt: "Retenção de imagens", labelEn: "Footage retention" },
          { key: "rights", labelPt: "Direitos dos titulares", labelEn: "Data subject rights", type: "textarea", full: true },
          { key: "risks", labelPt: "Riscos identificados", labelEn: "Identified risks", type: "textarea", full: true, rows: 4 },
          { key: "measures", labelPt: "Medidas técnicas e organizativas", labelEn: "Technical and organisational measures", type: "textarea", full: true, rows: 4 },
          { key: "decision", labelPt: "Conclusão / parecer DPO", labelEn: "Conclusion / DPO opinion", type: "textarea", full: true },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "dpo"] },
          { heading: "2. Purpose and legal basis", fieldKeys: ["purpose", "legalBasis"] },
          { heading: "3. Scope", fieldKeys: ["scope", "retention"] },
          { heading: "4. Data subject rights", fieldKeys: ["rights"] },
          { heading: "5. Risks", fieldKeys: ["risks"] },
          { heading: "6. Measures", fieldKeys: ["measures"] },
          { heading: "7. DPO conclusion", fieldKeys: ["decision"] },
        ],
      }}
    />
  );
}
