import SimpleReportPage from "./SimpleReportPage";

export default function SoarPlaybookReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "soar_playbook_report",
        titlePt: "SOAR — Catálogo e Métricas de Playbooks",
        titleEn: "SOAR — Playbook Catalogue & Metrics",
        legalNotice: "MITRE D3FEND · NIST SP 800-61r2 · Gartner SOAR Magic Quadrant",
        pdfSubtitle: "SOAR Playbook Catalogue & KPI Report",
        accent: [56, 189, 248],
        orgKey: "organization", authorKey: "owner",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "owner", labelPt: "Responsável SOAR", labelEn: "SOAR owner", placeholder: "Ex: SOC Engineering Lead" },
          { key: "period", labelPt: "Período", labelEn: "Period", placeholder: "Ex: T1 2026" },
          { key: "platform", labelPt: "Plataforma SOAR", labelEn: "SOAR platform", placeholder: "Ex: Splunk SOAR, XSOAR, Tines, Shuffle" },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4, placeholder: "Nº playbooks ativos, taxa global de automação, MTTR médio, TOP-3 playbooks mais executados." },
          { key: "kpiAutomation", labelPt: "KPI — Taxa de automação (%)", labelEn: "KPI — Automation rate (%)", placeholder: "Ex: 64" },
          { key: "kpiMttr", labelPt: "KPI — MTTR médio", labelEn: "KPI — Average MTTR", placeholder: "Ex: 7min" },
          { key: "kpiAnalystHours", labelPt: "KPI — Horas-analista poupadas/mês", labelEn: "KPI — Analyst hours saved/month", placeholder: "Ex: 320h" },
          { key: "improvements", labelPt: "Melhorias planeadas", labelEn: "Planned improvements", type: "textarea", full: true, placeholder: "Novos playbooks no roadmap, integrações pendentes, refactor de playbooks legacy." },
        ],
        tables: [
          {
            key: "playbooks",
            labelPt: "Catálogo de playbooks",
            labelEn: "Playbook catalogue",
            addLabelPt: "Adicionar playbook",
            addLabelEn: "Add playbook",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "90px", placeholder: "PB-001" },
              { key: "name", labelPt: "Nome", labelEn: "Name", placeholder: "Phishing Triage" },
              { key: "trigger", labelPt: "Trigger", labelEn: "Trigger", placeholder: "Ex: Email reportado" },
              { key: "attack", labelPt: "Mapeamento ATT&CK", labelEn: "ATT&CK mapping", width: "140px", placeholder: "T1566.001" },
              { key: "actions", labelPt: "Ações automatizadas", labelEn: "Automated actions", placeholder: "Detonate URL, isolate, block hash" },
              { key: "humanStep", labelPt: "Passo humano?", labelEn: "Human step?", width: "100px", placeholder: "Sim/Não" },
              { key: "execMonth", labelPt: "Execuções/mês", labelEn: "Executions/month", width: "100px", placeholder: "120" },
              { key: "mttr", labelPt: "MTTR", labelEn: "MTTR", width: "90px", placeholder: "5min" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "100px", placeholder: "Prod / Beta / Retired" },
            ],
            pdfWidths: [0.5, 1.2, 1.2, 0.9, 1.4, 0.6, 0.7, 0.5, 0.7],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "owner", "period", "platform"] },
          { heading: "2. Executive summary", fieldKeys: ["summary"] },
          { heading: "3. KPIs", fieldKeys: ["kpiAutomation", "kpiMttr", "kpiAnalystHours"] },
          { heading: "4. Playbook catalogue", tableKey: "playbooks" },
          { heading: "5. Planned improvements", fieldKeys: ["improvements"] },
        ],
      }}
    />
  );
}
