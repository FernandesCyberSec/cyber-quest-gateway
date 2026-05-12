import SimpleReportPage from "./SimpleReportPage";

export default function Iec62443RiskAssessmentReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iec62443_risk_assessment",
        titlePt: "IEC 62443-3-2 — Avaliação de Risco e Zonas/Conduits",
        titleEn: "IEC 62443-3-2 — Risk Assessment & Zones/Conduits",
        legalNotice: "IEC 62443-3-2:2020 · ISA-95/Purdue · CISA ICS Recommended Practices",
        pdfSubtitle: "OT/ICS Zone & Conduit Requirements (ZCR)",
        accent: [251, 191, 36],
        orgKey: "organization", authorKey: "author",
        fields: [
          { key: "organization", labelPt: "Organização / Site OT", labelEn: "Organization / OT site", placeholder: "Ex: ETAR de Lisboa Norte" },
          { key: "author", labelPt: "Avaliador (OT Security)", labelEn: "Assessor (OT Security)", placeholder: "Nome, função" },
          { key: "scope", labelPt: "Âmbito do IACS", labelEn: "IACS scope", type: "textarea", full: true, rows: 3, placeholder: "Sistema(s) avaliados, fronteiras, processos críticos, níveis Purdue 0-3." },
          { key: "tolerance", labelPt: "Tolerância ao risco", labelEn: "Risk tolerance", placeholder: "Ex: H/M/L · Matriz 5x5" },
          { key: "assessmentDate", labelPt: "Data da avaliação", labelEn: "Assessment date", type: "date" },
          { key: "narrative", labelPt: "Narrativa de risco", labelEn: "Risk narrative", type: "textarea", full: true, rows: 4, placeholder: "Cenários (HAZOP/PHA), consequências (safety, ambiente, produção), ameaças e vulnerabilidades." },
          { key: "treatment", labelPt: "Tratamento do risco", labelEn: "Risk treatment", type: "textarea", full: true, rows: 3, placeholder: "Mitigar/transferir/aceitar; SL-T por zona; segregação adicional; deteção." },
        ],
        tables: [
          {
            key: "assets", labelPt: "Inventário de ativos OT", labelEn: "OT asset inventory",
            addLabelPt: "Adicionar ativo", addLabelEn: "Add asset",
            columns: [
              { key: "tag", labelPt: "Tag", labelEn: "Tag", width: "100px", placeholder: "PLC-01" },
              { key: "type", labelPt: "Tipo", labelEn: "Type", placeholder: "PLC/HMI/RTU/Engineering WS" },
              { key: "vendor", labelPt: "Fabricante", labelEn: "Vendor" },
              { key: "purdue", labelPt: "Purdue", labelEn: "Purdue", width: "80px", placeholder: "0/1/2/3" },
              { key: "criticality", labelPt: "Criticidade", labelEn: "Criticality", width: "100px", placeholder: "H/M/L" },
            ],
            pdfWidths: [0.6, 1.2, 1.0, 0.4, 0.6],
          },
          {
            key: "zones", labelPt: "Zonas e Conduits", labelEn: "Zones & Conduits",
            addLabelPt: "Adicionar zona/conduit", addLabelEn: "Add zone/conduit",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "80px", placeholder: "Z-01 / C-01" },
              { key: "kind", labelPt: "Zona/Conduit", labelEn: "Zone/Conduit", width: "100px" },
              { key: "name", labelPt: "Designação", labelEn: "Name", placeholder: "Ex: Zona PLC Bombagem" },
              { key: "members", labelPt: "Membros", labelEn: "Members", placeholder: "PLC-01, HMI-02…" },
              { key: "slt", labelPt: "SL-T", labelEn: "SL-T", width: "70px", placeholder: "1/2/3/4" },
              { key: "rationale", labelPt: "Justificação", labelEn: "Rationale" },
            ],
            pdfWidths: [0.5, 0.6, 1.2, 1.4, 0.4, 1.2],
          },
          {
            key: "risks", labelPt: "Cenários de risco", labelEn: "Risk scenarios",
            addLabelPt: "Adicionar cenário", addLabelEn: "Add scenario",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "80px" },
              { key: "scenario", labelPt: "Cenário (ameaça → consequência)", labelEn: "Scenario (threat → consequence)" },
              { key: "likelihood", labelPt: "Prob.", labelEn: "Lik.", width: "60px" },
              { key: "impact", labelPt: "Impacto", labelEn: "Impact", width: "70px" },
              { key: "level", labelPt: "Risco", labelEn: "Risk", width: "70px" },
              { key: "treatment", labelPt: "Tratamento", labelEn: "Treatment" },
            ],
            pdfWidths: [0.5, 1.8, 0.4, 0.5, 0.5, 1.4],
          },
        ],
        pdfSections: [
          { heading: "1. Identification & scope", fieldKeys: ["organization", "author", "scope", "tolerance", "assessmentDate"] },
          { heading: "2. OT asset inventory", tableKey: "assets" },
          { heading: "3. Zones & Conduits", tableKey: "zones" },
          { heading: "4. Risk narrative", bodyKey: "narrative" },
          { heading: "5. Risk scenarios", tableKey: "risks" },
          { heading: "6. Risk treatment", bodyKey: "treatment" },
        ],
      }}
    />
  );
}
