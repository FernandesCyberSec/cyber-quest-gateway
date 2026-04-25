import SimpleReportPage from "./SimpleReportPage";

export default function BcpTestReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "bcp_test_report",
        titlePt: "BCP — Relatório de Teste de Continuidade",
        titleEn: "BCP — Continuity Test Report",
        legalNotice: "ISO 22301:2019 §8.5 · NIST SP 800-84 · BCI Good Practice Guidelines",
        pdfSubtitle: "Business Continuity Test Report",
        accent: [13, 148, 136],
        orgKey: "organization", authorKey: "testManager",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Nome legal" },
          { key: "testManager", labelPt: "Test manager", labelEn: "Test manager", placeholder: "Nome e papel (ex: BCM Lead)" },
          { key: "testDate", labelPt: "Data do teste", labelEn: "Test date", type: "date" },
          { key: "testType", labelPt: "Tipo de teste", labelEn: "Test type", placeholder: "Tabletop / Walkthrough / Simulation / Parallel / Full interruption" },
          { key: "scenario", labelPt: "Cenário testado", labelEn: "Tested scenario", type: "textarea", full: true, placeholder: "Ex: ransomware no datacenter primário com perda do ERP por 8h." },
          { key: "scope", labelPt: "Âmbito (processos, sites, sistemas)", labelEn: "Scope (processes, sites, systems)", type: "textarea", full: true, placeholder: "Indica processos críticos e dependências testadas." },
          { key: "objectives", labelPt: "Objetivos do teste", labelEn: "Test objectives", type: "textarea", full: true, placeholder: "Ex: validar RTO de 4h do ERP, capacidade do site DR, comunicação interna em 30min." },
          { key: "participants", labelPt: "Participantes (equipas/papéis)", labelEn: "Participants (teams/roles)", type: "textarea", full: true, placeholder: "Crisis Management Team, IT, Comms, RH, Operações. Indica observadores externos se aplicável." },
          { key: "rtoTarget", labelPt: "RTO alvo", labelEn: "Target RTO", placeholder: "Ex: 4h" },
          { key: "rtoActual", labelPt: "RTO real obtido", labelEn: "Actual RTO achieved", placeholder: "Ex: 5h20" },
          { key: "rpoTarget", labelPt: "RPO alvo", labelEn: "Target RPO", placeholder: "Ex: 1h" },
          { key: "rpoActual", labelPt: "RPO real obtido", labelEn: "Actual RPO achieved", placeholder: "Ex: 45min" },
          { key: "successes", labelPt: "Sucessos observados", labelEn: "Observed successes", type: "textarea", full: true, placeholder: "O que correu bem (procedimentos seguidos, comms eficazes, automação)." },
          { key: "issues", labelPt: "Falhas e gaps detetados", labelEn: "Failures and gaps detected", type: "textarea", full: true, placeholder: "Ex: backup mais antigo do que o esperado; lista de contactos desatualizada; fornecedor crítico não respondeu." },
          { key: "lessonsLearned", labelPt: "Lições aprendidas", labelEn: "Lessons learned", type: "textarea", full: true, placeholder: "Conclusões acionáveis para os próximos ciclos." },
          { key: "actionPlan", labelPt: "Plano de ações pós-teste", labelEn: "Post-test action plan", type: "textarea", full: true, placeholder: "Ação | Owner | Prazo (uma linha por ação)." },
          { key: "nextTest", labelPt: "Próximo teste agendado", labelEn: "Next scheduled test", type: "date" },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "testManager", "testDate", "testType", "nextTest"] },
          { heading: "2. Scenario, scope and objectives", fieldKeys: ["scenario", "scope", "objectives", "participants"] },
          { heading: "3. Recovery metrics", fieldKeys: ["rtoTarget", "rtoActual", "rpoTarget", "rpoActual"] },
          { heading: "4. Results", fieldKeys: ["successes", "issues", "lessonsLearned"] },
          { heading: "5. Action plan", fieldKeys: ["actionPlan"] },
        ],
      }}
    />
  );
}
