import SimpleReportPage from "./SimpleReportPage";

export default function Nist80061IrPlanReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nist_800_61_ir_plan",
        titlePt: "NIST SP 800-61 — Plano de Resposta a Incidentes",
        titleEn: "NIST SP 800-61 — Incident Response Plan",
        legalNotice: "NIST SP 800-61r2 · NIST SP 800-184 (Recovery)",
        pdfSubtitle: "Incident Response Plan (NIST SP 800-61r2)",
        accent: [234, 88, 12],
        orgKey: "organization", authorKey: "csirtLead",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "csirtLead", labelPt: "CSIRT Lead", labelEn: "CSIRT Lead" },
          { key: "approvedBy", labelPt: "Aprovado por (gestão de topo)", labelEn: "Approved by (top management)" },
          { key: "approvedDate", labelPt: "Data de aprovação", labelEn: "Approved date", type: "date" },
          { key: "mission", labelPt: "Missão e âmbito do CSIRT", labelEn: "CSIRT mission and scope", type: "textarea", full: true },
          { key: "preparation", labelPt: "Fase 1 — Preparation", labelEn: "Phase 1 — Preparation", type: "textarea", full: true, rows: 3 },
          { key: "detection", labelPt: "Fase 2 — Detection & Analysis", labelEn: "Phase 2 — Detection & Analysis", type: "textarea", full: true, rows: 3 },
          { key: "containment", labelPt: "Fase 3 — Containment, Eradication, Recovery", labelEn: "Phase 3 — Containment, Eradication, Recovery", type: "textarea", full: true, rows: 3 },
          { key: "postIncident", labelPt: "Fase 4 — Post-Incident", labelEn: "Phase 4 — Post-Incident", type: "textarea", full: true, rows: 3 },
          { key: "communication", labelPt: "Comunicação (interna, regulador, vítimas, media)", labelEn: "Communication (internal, regulator, victims, media)", type: "textarea", full: true, rows: 3 },
          { key: "metrics", labelPt: "Métricas (MTTD, MTTR, MTTC)", labelEn: "Metrics (MTTD, MTTR, MTTC)", type: "textarea", full: true },
        ],
        tables: [
          {
            key: "roles",
            labelPt: "Papéis e responsabilidades (RACI)",
            labelEn: "Roles and responsibilities (RACI)",
            addLabelPt: "Adicionar papel",
            addLabelEn: "Add role",
            columns: [
              { key: "role", labelPt: "Papel", labelEn: "Role" },
              { key: "person", labelPt: "Pessoa/Equipa", labelEn: "Person/Team" },
              { key: "responsibility", labelPt: "Responsabilidade", labelEn: "Responsibility" },
              { key: "contact", labelPt: "Contacto 24/7", labelEn: "24/7 contact", width: "150px" },
            ],
            pdfWidths: [1, 1.2, 2.2, 1],
          },
          {
            key: "playbooks",
            labelPt: "Playbooks por categoria",
            labelEn: "Playbooks by category",
            addLabelPt: "Adicionar playbook",
            addLabelEn: "Add playbook",
            columns: [
              { key: "category", labelPt: "Categoria", labelEn: "Category", placeholder: "Ransomware, DDoS, Phishing..." },
              { key: "trigger", labelPt: "Trigger", labelEn: "Trigger" },
              { key: "owner", labelPt: "Owner", labelEn: "Owner", width: "150px" },
              { key: "sla", labelPt: "SLA", labelEn: "SLA", width: "100px" },
            ],
            pdfWidths: [1.2, 2, 1, 0.6],
          },
        ],
        pdfSections: [
          { heading: "1. Identification & approval", fieldKeys: ["organization", "csirtLead", "approvedBy", "approvedDate"] },
          { heading: "2. CSIRT mission", bodyKey: "mission" },
          { heading: "3. Roles (RACI)", tableKey: "roles" },
          { heading: "4. Phase 1 — Preparation", bodyKey: "preparation" },
          { heading: "5. Phase 2 — Detection & Analysis", bodyKey: "detection" },
          { heading: "6. Phase 3 — Containment, Eradication, Recovery", bodyKey: "containment" },
          { heading: "7. Phase 4 — Post-Incident", bodyKey: "postIncident" },
          { heading: "8. Communication", bodyKey: "communication" },
          { heading: "9. Playbooks", tableKey: "playbooks" },
          { heading: "10. Metrics", bodyKey: "metrics" },
        ],
      }}
    />
  );
}
