import SimpleReportPage from "./SimpleReportPage";

export default function ItsmIncidentReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "itsm_incident_report",
        titlePt: "ITSM — Relatório de Incidente (ITIL/ISO 20000)",
        titleEn: "ITSM — Incident Report (ITIL/ISO 20000)",
        legalNotice: "ISO/IEC 20000-1:2018 §8.6.2 · ITIL 4 — Incident Management",
        pdfSubtitle: "ITIL/ISO 20000 Incident Report",
        accent: [37, 99, 235],
        orgKey: "organization", authorKey: "author",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Ex: Acme Lda. — NIPC 500000000, Lisboa" },
          { key: "author", labelPt: "Service Desk / Owner", labelEn: "Service desk / owner", placeholder: "Nome, função, equipa e contacto" },
          { key: "ticketId", labelPt: "ID do Ticket", labelEn: "Ticket ID", placeholder: "Ex: INC-2026-000123" },
          { key: "reportDate", labelPt: "Data do relatório", labelEn: "Report date", type: "date" },
          { key: "service", labelPt: "Serviço afetado", labelEn: "Affected service", placeholder: "Ex: Email corporativo (Microsoft 365)" },
          { key: "priority", labelPt: "Prioridade (P1-P4)", labelEn: "Priority (P1-P4)", placeholder: "Ex: P1 — Crítico (impacto alto, urgência alta)" },
          { key: "category", labelPt: "Categoria / subcategoria", labelEn: "Category / subcategory", placeholder: "Ex: Software › Email › Não envia" },
          { key: "detectionTime", labelPt: "Hora de deteção", labelEn: "Detection time", placeholder: "Ex: 2026-04-27 09:15 (UTC) — origem: alerta SIEM" },
          { key: "description", labelPt: "Descrição do incidente", labelEn: "Incident description", type: "textarea", full: true, rows: 4, placeholder: "Sintomas, sistemas envolvidos, utilizadores afetados, mensagens de erro, contexto relevante." },
          { key: "impact", labelPt: "Impacto no negócio", labelEn: "Business impact", type: "textarea", full: true, rows: 3, placeholder: "Nº de utilizadores afetados, processos parados, valor estimado, SLA breach (sim/não)." },
          { key: "containment", labelPt: "Ações de contenção", labelEn: "Containment actions", type: "textarea", full: true, rows: 3, placeholder: "Workaround aplicado, isolamento, rollback, comunicação a stakeholders." },
          { key: "resolution", labelPt: "Resolução final", labelEn: "Final resolution", type: "textarea", full: true, rows: 3, placeholder: "Causa imediata corrigida, validação, re-teste, encerramento com utilizador." },
          { key: "rootCauseHint", labelPt: "Suspeita de causa-raiz (abrir Problem?)", labelEn: "Suspected root cause (open Problem?)", type: "textarea", full: true, rows: 2, placeholder: "Se recorrente ou origem desconhecida → abrir registo de Problem (PRB-)." },
          { key: "lessons", labelPt: "Lições aprendidas", labelEn: "Lessons learned", type: "textarea", full: true, rows: 3, placeholder: "Melhorias em deteção, comunicação, runbook, formação de Service Desk." },
        ],
        tables: [
          {
            key: "timeline", labelPt: "Cronologia", labelEn: "Timeline",
            addLabelPt: "Adicionar evento", addLabelEn: "Add event",
            columns: [
              { key: "time", labelPt: "Hora (UTC)", labelEn: "Time (UTC)", width: "120px", placeholder: "2026-04-27 09:15" },
              { key: "actor", labelPt: "Quem", labelEn: "Who", width: "140px", placeholder: "Service Desk L1" },
              { key: "action", labelPt: "Ação", labelEn: "Action", placeholder: "Recebido alerta SIEM, abriu ticket, escalou para L2" },
            ],
            pdfWidths: [0.6, 0.6, 1.6],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "author", "ticketId", "reportDate", "service", "priority", "category", "detectionTime"] },
          { heading: "2. Description", bodyKey: "description" },
          { heading: "3. Business impact", bodyKey: "impact" },
          { heading: "4. Timeline", tableKey: "timeline" },
          { heading: "5. Containment", bodyKey: "containment" },
          { heading: "6. Resolution", bodyKey: "resolution" },
          { heading: "7. Root cause hint (Problem candidate)", bodyKey: "rootCauseHint" },
          { heading: "8. Lessons learned", bodyKey: "lessons" },
        ],
      }}
    />
  );
}
