import SimpleReportPage from "./SimpleReportPage";

export default function SocShiftHandoverReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "soc_shift_handover",
        titlePt: "SOC — Handover de Turno",
        titleEn: "SOC — Shift Handover Report",
        legalNotice: "ENISA SOC Reference Architecture · MITRE 11 Strategies of a World-Class SOC",
        pdfSubtitle: "SOC Shift Handover",
        accent: [234, 88, 12],
        orgKey: "soc", authorKey: "analyst",
        fields: [
          { key: "soc", labelPt: "SOC", labelEn: "SOC" },
          { key: "shift", labelPt: "Turno (data e janela)", labelEn: "Shift (date & window)" },
          { key: "analyst", labelPt: "Analista (saída)", labelEn: "Outgoing analyst" },
          { key: "incoming", labelPt: "Analista (entrada)", labelEn: "Incoming analyst" },
          { key: "summary", labelPt: "Sumário do turno", labelEn: "Shift summary", type: "textarea", full: true, rows: 3 },
          { key: "watchlist", labelPt: "Watchlist (IOCs/atores ativos)", labelEn: "Watchlist (active IOCs/actors)", type: "textarea", full: true, rows: 3 },
          { key: "pending", labelPt: "Ações pendentes para o próximo turno", labelEn: "Pending actions for next shift", type: "textarea", full: true, rows: 3 },
        ],
        tables: [
          {
            key: "alerts",
            labelPt: "Alertas em curso",
            labelEn: "Ongoing alerts",
            addLabelPt: "Adicionar alerta",
            addLabelEn: "Add alert",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "100px" },
              { key: "severity", labelPt: "Sev.", labelEn: "Sev.", width: "90px" },
              { key: "rule", labelPt: "Regra/Use case", labelEn: "Rule/Use case" },
              { key: "asset", labelPt: "Ativo", labelEn: "Asset" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "120px" },
              { key: "next", labelPt: "Próxima ação", labelEn: "Next action" },
            ],
            pdfWidths: [0.5, 0.4, 1.4, 1.2, 0.7, 1.5],
          },
          {
            key: "incidents",
            labelPt: "Incidentes abertos",
            labelEn: "Open incidents",
            addLabelPt: "Adicionar incidente",
            addLabelEn: "Add incident",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "100px" },
              { key: "title", labelPt: "Título", labelEn: "Title" },
              { key: "severity", labelPt: "Sev.", labelEn: "Sev.", width: "90px" },
              { key: "stage", labelPt: "Fase", labelEn: "Stage", width: "120px", placeholder: "Triage/Contain/Recover" },
              { key: "owner", labelPt: "Owner", labelEn: "Owner", width: "120px" },
            ],
            pdfWidths: [0.5, 2.4, 0.4, 0.8, 1],
          },
        ],
        pdfSections: [
          { heading: "1. Shift identification", fieldKeys: ["soc", "shift", "analyst", "incoming"] },
          { heading: "2. Summary", bodyKey: "summary" },
          { heading: "3. Ongoing alerts", tableKey: "alerts" },
          { heading: "4. Open incidents", tableKey: "incidents" },
          { heading: "5. Watchlist", bodyKey: "watchlist" },
          { heading: "6. Pending actions", bodyKey: "pending" },
        ],
      }}
    />
  );
}
