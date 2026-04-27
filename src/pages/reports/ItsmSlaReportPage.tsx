import SimpleReportPage from "./SimpleReportPage";

export default function ItsmSlaReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "itsm_sla_report",
        titlePt: "ITSM — Relatório Mensal de SLA / SLM",
        titleEn: "ITSM — Monthly SLA / SLM Report",
        legalNotice: "ISO/IEC 20000-1:2018 §8.3.3 · ITIL 5 — Service Level Management",
        pdfSubtitle: "Service Level Management Monthly Report",
        accent: [16, 185, 129],
        orgKey: "organization", authorKey: "author",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Ex: Acme Lda." },
          { key: "author", labelPt: "Service Level Manager", labelEn: "Service Level Manager", placeholder: "Nome, função, contacto" },
          { key: "period", labelPt: "Período", labelEn: "Period", placeholder: "Ex: 2026-04 (01/04 a 30/04)" },
          { key: "reportDate", labelPt: "Data do relatório", labelEn: "Report date", type: "date" },
          { key: "executiveSummary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4, placeholder: "Estado geral dos SLAs no período (verde/amarelo/vermelho), incidentes-chave, decisões para o mês seguinte." },
          { key: "breachAnalysis", labelPt: "Análise de breaches", labelEn: "Breach analysis", type: "textarea", full: true, rows: 4, placeholder: "Para cada SLA falhado: causa-raiz, ações corretivas, créditos contratuais aplicáveis (se aplicável)." },
          { key: "improvements", labelPt: "Melhorias propostas (CSI)", labelEn: "Proposed improvements (CSI)", type: "textarea", full: true, rows: 3, placeholder: "Ações de Continual Service Improvement: novos KPIs, automação, formação." },
          { key: "nextReview", labelPt: "Próxima revisão", labelEn: "Next review", type: "date" },
        ],
        tables: [
          {
            key: "slas", labelPt: "Métricas SLA", labelEn: "SLA metrics",
            addLabelPt: "Adicionar SLA", addLabelEn: "Add SLA",
            columns: [
              { key: "service", labelPt: "Serviço", labelEn: "Service", placeholder: "Ex: Portal de clientes" },
              { key: "metric", labelPt: "Métrica", labelEn: "Metric", placeholder: "Ex: Disponibilidade mensal" },
              { key: "target", labelPt: "Alvo", labelEn: "Target", width: "90px", placeholder: "Ex: 99.5%" },
              { key: "actual", labelPt: "Real", labelEn: "Actual", width: "90px", placeholder: "Ex: 99.72%" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "90px", placeholder: "OK/Breach" },
            ],
            pdfWidths: [1.2, 1.2, 0.5, 0.5, 0.5],
          },
          {
            key: "incidentsKpi", labelPt: "KPIs de Incidentes", labelEn: "Incident KPIs",
            addLabelPt: "Adicionar KPI", addLabelEn: "Add KPI",
            columns: [
              { key: "kpi", labelPt: "KPI", labelEn: "KPI", placeholder: "Ex: MTTR P1, % FCR, Backlog > 7 dias" },
              { key: "target", labelPt: "Alvo", labelEn: "Target", width: "100px" },
              { key: "actual", labelPt: "Real", labelEn: "Actual", width: "100px" },
              { key: "trend", labelPt: "Tendência", labelEn: "Trend", width: "100px", placeholder: "↑ / ↓ / =" },
            ],
            pdfWidths: [1.6, 0.5, 0.5, 0.5],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "author", "period", "reportDate"] },
          { heading: "2. Executive summary", bodyKey: "executiveSummary" },
          { heading: "3. SLA metrics", tableKey: "slas" },
          { heading: "4. Incident KPIs", tableKey: "incidentsKpi" },
          { heading: "5. Breach analysis", bodyKey: "breachAnalysis" },
          { heading: "6. Continual Service Improvement", bodyKey: "improvements" },
          { heading: "7. Next review", fieldKeys: ["nextReview"] },
        ],
      }}
    />
  );
}
