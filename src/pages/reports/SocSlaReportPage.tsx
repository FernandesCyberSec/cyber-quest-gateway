import SimpleReportPage from "./SimpleReportPage";

export default function SocSlaReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "soc_sla_report",
        titlePt: "SOC — Relatório de SLA & KPIs (Cyber)",
        titleEn: "SOC — SLA & KPI Report (Cyber)",
        legalNotice: "NIS2 (UE) 2022/2555 · NIST SP 800-61r2 · ISO/IEC 27035 · CIS-7",
        pdfSubtitle: "SOC SLA / KPI Monthly Report",
        accent: [34, 211, 238],
        orgKey: "organization", authorKey: "author",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Ex: Acme Lda." },
          { key: "author", labelPt: "SOC Manager / IR Lead", labelEn: "SOC Manager / IR Lead", placeholder: "Nome, função" },
          { key: "period", labelPt: "Período", labelEn: "Period", placeholder: "Ex: 2026-04 (01/04 a 30/04)" },
          { key: "reportDate", labelPt: "Data do relatório", labelEn: "Report date", type: "date" },
          { key: "scope", labelPt: "Âmbito (entidades, serviços, áreas)", labelEn: "Scope (entities, services, areas)", type: "textarea", full: true, rows: 2 },

          { key: "mttd", labelPt: "MTTD (min)", labelEn: "MTTD (min)", placeholder: "Ex: 38" },
          { key: "mttc", labelPt: "MTTC (min)", labelEn: "MTTC (min)", placeholder: "Ex: 95" },
          { key: "mttr", labelPt: "MTTR (min)", labelEn: "MTTR (min)", placeholder: "Ex: 182" },
          { key: "fpr", labelPt: "False Positive Rate (%)", labelEn: "False Positive Rate (%)", placeholder: "Ex: 18" },
          { key: "patchCrit", labelPt: "Patch crítico ≤7d (%)", labelEn: "Critical patch ≤7d (%)", placeholder: "Ex: 92" },
          { key: "patchHigh", labelPt: "Patch alto ≤30d (%)", labelEn: "High patch ≤30d (%)", placeholder: "Ex: 88" },
          { key: "nis2Early", labelPt: "Aviso NIS2 24h cumprido (%)", labelEn: "NIS2 24h early-warning met (%)", placeholder: "Ex: 100" },
          { key: "nis2Notif", labelPt: "Notificação NIS2 72h cumprida (%)", labelEn: "NIS2 72h notification met (%)", placeholder: "Ex: 100" },

          { key: "executiveSummary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4, placeholder: "Estado dos SLAs (verde/amarelo/vermelho), incidentes-chave, decisões." },
          { key: "breachAnalysis", labelPt: "Análise de breaches", labelEn: "Breach analysis", type: "textarea", full: true, rows: 4, placeholder: "Para cada SLA falhado: causa-raiz, ações corretivas, lições." },
          { key: "improvements", labelPt: "Melhorias propostas (CSI)", labelEn: "Proposed improvements (CSI)", type: "textarea", full: true, rows: 3, placeholder: "Novos use cases, automações SOAR, formação, hardening." },
          { key: "evidenceNotes", labelPt: "Bloco de evidências (anexos)", labelEn: "Evidence block (attachments)", type: "textarea", full: true, rows: 4, placeholder: "Lista de evidências a anexar — ex: SIEM exports, tickets, dumps, logs MISP, e-mails CSIRT." },
          { key: "nextReview", labelPt: "Próxima revisão", labelEn: "Next review", type: "date" },
        ],
        tables: [
          {
            key: "incidents", labelPt: "Incidentes do período", labelEn: "Incidents in scope",
            addLabelPt: "Adicionar incidente", addLabelEn: "Add incident",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "90px", placeholder: "INC-2026-001" },
              { key: "sev", labelPt: "Severidade", labelEn: "Severity", width: "100px", placeholder: "P1/P2/P3/P4" },
              { key: "type", labelPt: "Tipo", labelEn: "Type", placeholder: "ransomware, phishing, DoS…" },
              { key: "detected", labelPt: "Detetado", labelEn: "Detected", width: "120px", placeholder: "2026-04-12 09:14" },
              { key: "closed", labelPt: "Fechado", labelEn: "Closed", width: "120px", placeholder: "2026-04-12 13:02" },
              { key: "sla", labelPt: "SLA", labelEn: "SLA", width: "90px", placeholder: "OK/Breach" },
            ],
            pdfWidths: [0.7, 0.6, 1.4, 0.9, 0.9, 0.5],
          },
          {
            key: "slaTable", labelPt: "SLAs aplicáveis", labelEn: "Applicable SLAs",
            addLabelPt: "Adicionar SLA", addLabelEn: "Add SLA",
            columns: [
              { key: "name", labelPt: "SLA", labelEn: "SLA", placeholder: "Ex: Triagem P1 ≤15 min" },
              { key: "target", labelPt: "Alvo", labelEn: "Target", width: "100px" },
              { key: "actual", labelPt: "Real", labelEn: "Actual", width: "100px" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "90px", placeholder: "OK/Breach" },
            ],
            pdfWidths: [1.6, 0.6, 0.6, 0.5],
          },
          {
            key: "evidence", labelPt: "Evidências anexas", labelEn: "Attached evidence",
            addLabelPt: "Adicionar evidência", addLabelEn: "Add evidence",
            columns: [
              { key: "ref", labelPt: "Ref.", labelEn: "Ref.", width: "100px", placeholder: "EV-001" },
              { key: "type", labelPt: "Tipo", labelEn: "Type", placeholder: "Log/Ticket/E-mail/PCAP/Hash" },
              { key: "source", labelPt: "Origem", labelEn: "Source", placeholder: "SIEM/EDR/SOAR/CSIRT" },
              { key: "owner", labelPt: "Responsável", labelEn: "Owner" },
              { key: "ref_norm", labelPt: "Norma/SLA", labelEn: "Standard/SLA", placeholder: "NIS2 24h, NIST 800-61, …" },
            ],
            pdfWidths: [0.5, 1.0, 1.0, 0.8, 1.0],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "author", "period", "reportDate", "scope"] },
          { heading: "2. Executive summary", bodyKey: "executiveSummary" },
          { heading: "3. Calculated metrics", fieldKeys: ["mttd", "mttc", "mttr", "fpr", "patchCrit", "patchHigh", "nis2Early", "nis2Notif"] },
          { heading: "4. Incidents in scope", tableKey: "incidents" },
          { heading: "5. Applicable SLAs", tableKey: "slaTable" },
          { heading: "6. Breach analysis", bodyKey: "breachAnalysis" },
          { heading: "7. Continual improvement (CSI)", bodyKey: "improvements" },
          { heading: "8. Attached evidence", tableKey: "evidence" },
          { heading: "9. Evidence notes", bodyKey: "evidenceNotes" },
          { heading: "10. Next review", fieldKeys: ["nextReview"] },
        ],
      }}
    />
  );
}
