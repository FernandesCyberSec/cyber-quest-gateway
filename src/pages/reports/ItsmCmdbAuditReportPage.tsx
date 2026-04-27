import SimpleReportPage from "./SimpleReportPage";

export default function ItsmCmdbAuditReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "itsm_cmdb_audit",
        titlePt: "ITSM — Auditoria à CMDB / Configuration Management",
        titleEn: "ITSM — CMDB / Configuration Management Audit",
        legalNotice: "ISO/IEC 20000-1:2018 §8.2.6 · ITIL 5 — Service Configuration Management",
        pdfSubtitle: "CMDB Audit & Data Quality Report",
        accent: [220, 38, 38],
        orgKey: "organization", authorKey: "author",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Ex: Acme Lda." },
          { key: "author", labelPt: "Configuration Manager", labelEn: "Configuration manager", placeholder: "Nome, equipa, contacto" },
          { key: "period", labelPt: "Período auditado", labelEn: "Audit period", placeholder: "Ex: 2026-Q1" },
          { key: "reportDate", labelPt: "Data do relatório", labelEn: "Report date", type: "date" },
          { key: "scope", labelPt: "Âmbito (classes de CI)", labelEn: "Scope (CI classes)", type: "textarea", full: true, rows: 3, placeholder: "Servidores físicos/virtuais, redes, aplicações, BD, contratos, dispositivos, cloud, etc." },
          { key: "method", labelPt: "Método de verificação", labelEn: "Verification method", type: "textarea", full: true, rows: 3, placeholder: "Discovery automática (ex: Insight, ServiceNow Discovery), reconciliação com SCCM/AD/Cloud, amostra manual." },
          { key: "qualityFindings", labelPt: "Achados de qualidade de dados", labelEn: "Data-quality findings", type: "textarea", full: true, rows: 4, placeholder: "% CIs sem owner, sem class, com dados desatualizados, órfãos, duplicados, sem relações." },
          { key: "compliance", labelPt: "Conformidade com baseline/políticas", labelEn: "Baseline / policy compliance", type: "textarea", full: true, rows: 3, placeholder: "% CIs com hardening aplicado, EOL/EOS, licensing, patches em SLA." },
          { key: "actions", labelPt: "Plano de ação", labelEn: "Action plan", type: "textarea", full: true, rows: 4, placeholder: "Ações por achado, owner, prazo, KPI alvo." },
          { key: "nextReview", labelPt: "Próxima auditoria", labelEn: "Next audit", type: "date" },
        ],
        tables: [
          {
            key: "metrics", labelPt: "Métricas CMDB", labelEn: "CMDB metrics",
            addLabelPt: "Adicionar métrica", addLabelEn: "Add metric",
            columns: [
              { key: "metric", labelPt: "Métrica", labelEn: "Metric", placeholder: "Ex: % CIs com owner, % com classificação, % atualizados < 30d" },
              { key: "target", labelPt: "Alvo", labelEn: "Target", width: "100px", placeholder: "Ex: ≥ 95%" },
              { key: "actual", labelPt: "Real", labelEn: "Actual", width: "100px", placeholder: "Ex: 87%" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "90px", placeholder: "OK/Gap" },
            ],
            pdfWidths: [1.6, 0.5, 0.5, 0.4],
          },
          {
            key: "findings", labelPt: "Achados detalhados", labelEn: "Detailed findings",
            addLabelPt: "Adicionar achado", addLabelEn: "Add finding",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "70px", placeholder: "F-001" },
              { key: "ciClass", labelPt: "Classe CI", labelEn: "CI class", width: "120px" },
              { key: "issue", labelPt: "Problema", labelEn: "Issue", placeholder: "Ex: 42 servidores sem owner registado" },
              { key: "severity", labelPt: "Severidade", labelEn: "Severity", width: "100px", placeholder: "Alta/Média/Baixa" },
              { key: "action", labelPt: "Ação", labelEn: "Action" },
              { key: "owner", labelPt: "Owner", labelEn: "Owner", width: "120px" },
              { key: "due", labelPt: "Prazo", labelEn: "Due", width: "100px" },
            ],
            pdfWidths: [0.4, 0.7, 1.2, 0.6, 1.2, 0.7, 0.6],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "author", "period", "reportDate"] },
          { heading: "2. Scope (CI classes)", bodyKey: "scope" },
          { heading: "3. Verification method", bodyKey: "method" },
          { heading: "4. CMDB metrics", tableKey: "metrics" },
          { heading: "5. Data-quality findings", bodyKey: "qualityFindings" },
          { heading: "6. Baseline & policy compliance", bodyKey: "compliance" },
          { heading: "7. Detailed findings", tableKey: "findings" },
          { heading: "8. Action plan", bodyKey: "actions" },
          { heading: "9. Next audit", fieldKeys: ["nextReview"] },
        ],
      }}
    />
  );
}
