import SimpleReportPage from "./SimpleReportPage";

export default function CobitGovernanceReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "cobit_governance_assessment",
        titlePt: "COBIT 2019 — Avaliação de Governance",
        titleEn: "COBIT 2019 — Governance Assessment",
        legalNotice: "ISACA COBIT 2019 Framework · CMMI 2.0 Capability Levels · ISO/IEC 38500",
        pdfSubtitle: "COBIT 2019 Capability Assessment",
        accent: [217, 119, 6],
        orgKey: "organization", authorKey: "assessor",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Nome legal e CAE" },
          { key: "assessor", labelPt: "Avaliador (interno/externo)", labelEn: "Assessor (internal/external)", placeholder: "Nome e papel" },
          { key: "assessmentDate", labelPt: "Data da avaliação", labelEn: "Assessment date", type: "date" },
          { key: "designFactors", labelPt: "Design Factors aplicáveis", labelEn: "Applicable Design Factors", type: "textarea", full: true, placeholder: "Ex: estratégia, papel da TI, modelo sourcing, perfil de risco, dimensão. Influenciam a priorização dos 40 objetivos." },
          { key: "scope", labelPt: "Âmbito (BU, geografia, sistemas)", labelEn: "Scope (BU, geography, systems)", type: "textarea", full: true, placeholder: "Ex: TI corporativa Portugal+Espanha, exclui IoT industrial." },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4, placeholder: "Capacidade média atual vs. alvo, top-5 lacunas, prioridade de investimento." },
          { key: "roadmap", labelPt: "Roadmap (12-24 meses)", labelEn: "Roadmap (12-24 months)", type: "textarea", full: true, rows: 4, placeholder: "Ondas de transformação por domínio (EDM/APO/BAI/DSS/MEA), com investimento estimado e responsável." },
        ],
        tables: [
          {
            key: "objectives",
            labelPt: "Avaliação dos 40 objetivos COBIT",
            labelEn: "40 COBIT objectives assessment",
            addLabelPt: "Adicionar objetivo",
            addLabelEn: "Add objective",
            columns: [
              { key: "id", labelPt: "Cód.", labelEn: "Code", width: "90px", placeholder: "APO13" },
              { key: "name", labelPt: "Objetivo", labelEn: "Objective", placeholder: "Managed Security" },
              { key: "domain", labelPt: "Domínio", labelEn: "Domain", width: "80px", placeholder: "APO" },
              { key: "current", labelPt: "Capacidade atual (0-5)", labelEn: "Current capability (0-5)", width: "100px", placeholder: "2" },
              { key: "target", labelPt: "Alvo (0-5)", labelEn: "Target (0-5)", width: "80px", placeholder: "4" },
              { key: "gap", labelPt: "Ações para fechar lacuna", labelEn: "Gap-closing actions", placeholder: "O que vais fazer" },
            ],
            pdfWidths: [0.6, 1.6, 0.5, 0.7, 0.5, 1.8],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "assessor", "assessmentDate"] },
          { heading: "2. Design factors", fieldKeys: ["designFactors"] },
          { heading: "3. Scope", fieldKeys: ["scope"] },
          { heading: "4. Executive summary", fieldKeys: ["summary"] },
          { heading: "5. Capability assessment (40 objectives)", tableKey: "objectives" },
          { heading: "6. Roadmap", fieldKeys: ["roadmap"] },
        ],
      }}
    />
  );
}
