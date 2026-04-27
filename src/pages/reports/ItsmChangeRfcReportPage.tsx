import SimpleReportPage from "./SimpleReportPage";

export default function ItsmChangeRfcReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "itsm_change_rfc",
        titlePt: "ITSM — Request for Change (RFC) / Change Record",
        titleEn: "ITSM — Request for Change (RFC) / Change Record",
        legalNotice: "ISO/IEC 20000-1:2018 §8.5.2 · ITIL 5 — Change Enablement",
        pdfSubtitle: "ITIL Change Record (CAB)",
        accent: [217, 119, 6],
        orgKey: "organization", authorKey: "requester",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Ex: Acme Lda." },
          { key: "requester", labelPt: "Requerente", labelEn: "Requester", placeholder: "Nome, equipa, contacto" },
          { key: "changeId", labelPt: "ID do Change", labelEn: "Change ID", placeholder: "Ex: CHG-2026-000412" },
          { key: "type", labelPt: "Tipo (Standard/Normal/Emergency)", labelEn: "Type (Standard/Normal/Emergency)", placeholder: "Ex: Normal — passa por CAB" },
          { key: "service", labelPt: "Serviço/CI afetado", labelEn: "Affected service/CI", placeholder: "Ex: API de pagamentos (api-prod-01, db-prod-02)" },
          { key: "description", labelPt: "Descrição da alteração", labelEn: "Change description", type: "textarea", full: true, rows: 4, placeholder: "O que vai ser alterado, porquê, qual a versão alvo, dependências." },
          { key: "businessJust", labelPt: "Justificação de negócio", labelEn: "Business justification", type: "textarea", full: true, rows: 3, placeholder: "Que problema resolve, que valor entrega, custo de não fazer." },
          { key: "riskAssessment", labelPt: "Avaliação de risco", labelEn: "Risk assessment", type: "textarea", full: true, rows: 3, placeholder: "Probabilidade × Impacto. Riscos técnicos, de negócio, de segurança e mitigação prevista." },
          { key: "impactAssessment", labelPt: "Análise de impacto (CMDB)", labelEn: "Impact analysis (CMDB)", type: "textarea", full: true, rows: 3, placeholder: "CIs afetados/dependentes, downtime esperado, utilizadores impactados, integração com outros sistemas." },
          { key: "implementationPlan", labelPt: "Plano de implementação", labelEn: "Implementation plan", type: "textarea", full: true, rows: 4, placeholder: "Passos sequenciais, scripts, owner por passo, ETA por etapa, validação." },
          { key: "rollbackPlan", labelPt: "Plano de rollback", labelEn: "Rollback plan", type: "textarea", full: true, rows: 3, placeholder: "Critério de abortar (ex: erro >5%), procedimento de reversão, RTO de rollback." },
          { key: "testPlan", labelPt: "Plano de teste", labelEn: "Test plan", type: "textarea", full: true, rows: 3, placeholder: "Testes funcionais, regressão, performance, smoke tests pós-deploy." },
          { key: "comms", labelPt: "Plano de comunicação", labelEn: "Communication plan", type: "textarea", full: true, rows: 2, placeholder: "Quem avisar, quando, canal (email, status page, Teams)." },
          { key: "window", labelPt: "Janela de mudança", labelEn: "Change window", placeholder: "Ex: 2026-05-03 22:00–23:30 (UTC) — Domingo" },
          { key: "cabDecision", labelPt: "Decisão CAB", labelEn: "CAB decision", placeholder: "Ex: Aprovado · Aprovado c/ condições · Adiado · Rejeitado" },
          { key: "cabDate", labelPt: "Data da reunião CAB", labelEn: "CAB meeting date", type: "date" },
          { key: "outcome", labelPt: "Resultado pós-implementação", labelEn: "Post-implementation outcome", type: "textarea", full: true, rows: 3, placeholder: "Sucesso/Falha, anomalias, métricas observadas, fecho." },
        ],
        tables: [
          {
            key: "approvers", labelPt: "Aprovadores", labelEn: "Approvers",
            addLabelPt: "Adicionar aprovador", addLabelEn: "Add approver",
            columns: [
              { key: "name", labelPt: "Nome", labelEn: "Name", placeholder: "Ex: Maria Santos" },
              { key: "role", labelPt: "Papel", labelEn: "Role", placeholder: "Ex: Service Owner / Security / CAB Chair" },
              { key: "decision", labelPt: "Decisão", labelEn: "Decision", width: "110px", placeholder: "Aprovado/Rejeitado" },
              { key: "date", labelPt: "Data", labelEn: "Date", width: "110px" },
            ],
            pdfWidths: [1, 1, 0.6, 0.6],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "requester", "changeId", "type", "service", "window"] },
          { heading: "2. Description", bodyKey: "description" },
          { heading: "3. Business justification", bodyKey: "businessJust" },
          { heading: "4. Risk assessment", bodyKey: "riskAssessment" },
          { heading: "5. Impact analysis (CMDB)", bodyKey: "impactAssessment" },
          { heading: "6. Implementation plan", bodyKey: "implementationPlan" },
          { heading: "7. Rollback plan", bodyKey: "rollbackPlan" },
          { heading: "8. Test plan", bodyKey: "testPlan" },
          { heading: "9. Communication plan", bodyKey: "comms" },
          { heading: "10. Approvers", tableKey: "approvers" },
          { heading: "11. CAB decision", fieldKeys: ["cabDecision", "cabDate"] },
          { heading: "12. Post-implementation outcome", bodyKey: "outcome" },
        ],
      }}
    />
  );
}
