import SimpleReportPage from "./SimpleReportPage";

export default function Iso27001ManagementReviewReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iso27001_management_review",
        titlePt: "ISO 27001 — Revisão pela Gestão (cláusula 9.3)",
        titleEn: "ISO 27001 — Management Review (clause 9.3)",
        legalNotice: "ISO/IEC 27001:2022 §9.3 · ISO/IEC 27003:2017 · ISO 9001:2015 §9.3",
        pdfSubtitle: "ISMS Management Review per ISO 27001 §9.3",
        accent: [99, 102, 241],
        orgKey: "organization", authorKey: "chair",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Nome legal e CAE/NACE" },
          { key: "chair", labelPt: "Presidente da reunião", labelEn: "Meeting chair", placeholder: "Ex: CISO ou CEO" },
          { key: "reviewDate", labelPt: "Data da revisão", labelEn: "Review date", type: "date" },
          { key: "previousActionsStatus", labelPt: "Estado das ações da revisão anterior", labelEn: "Status of previous review actions", type: "textarea", full: true, placeholder: "Lista cada ação anterior, owner, prazo e estado (concluída / em curso / atrasada / cancelada)." },
          { key: "internalExternalChanges", labelPt: "Alterações internas/externas relevantes ao ISMS", labelEn: "Internal/external changes relevant to ISMS", type: "textarea", full: true, placeholder: "Ex: novo regulamento NIS2, M&A, nova cloud, mudança de fornecedor crítico, novo CISO." },
          { key: "feedbackOnPerformance", labelPt: "Feedback sobre o desempenho da segurança", labelEn: "Feedback on security performance", type: "textarea", full: true, placeholder: "KPIs principais: incidentes, MTTR, cobertura de patch, formação concluída, auditorias internas." },
          { key: "ncAndCorrective", labelPt: "Não-conformidades e ações corretivas", labelEn: "Nonconformities and corrective actions", type: "textarea", full: true, placeholder: "Sumário de NCs maiores/menores em aberto e tendência (subindo/descendo)." },
          { key: "monitoringResults", labelPt: "Resultados de monitorização e medição", labelEn: "Monitoring and measurement results", type: "textarea", full: true, placeholder: "Indicadores definidos no §9.1 (ex: % vulnerabilidades remediadas no SLA)." },
          { key: "auditResults", labelPt: "Resultados de auditorias internas e externas", labelEn: "Internal and external audit results", type: "textarea", full: true, placeholder: "Resumo de findings críticos do último ciclo de auditorias." },
          { key: "fulfillmentObjectives", labelPt: "Cumprimento dos objetivos de segurança", labelEn: "Achievement of security objectives", type: "textarea", full: true, placeholder: "Para cada objetivo do §6.2: alvo vs. real, justificação se desvio." },
          { key: "interestedParties", labelPt: "Feedback de partes interessadas", labelEn: "Feedback from interested parties", type: "textarea", full: true, placeholder: "Clientes, reguladores, autoridades, fornecedores críticos, colaboradores." },
          { key: "riskAssessmentStatus", labelPt: "Estado da avaliação de risco e plano de tratamento", labelEn: "Risk assessment and treatment plan status", type: "textarea", full: true, placeholder: "Última atualização da matriz de risco; riscos novos/aceites/mitigados." },
          { key: "improvementOpportunities", labelPt: "Oportunidades de melhoria contínua", labelEn: "Continual improvement opportunities", type: "textarea", full: true, placeholder: "Sugestões do CISO/equipa para o próximo ciclo PDCA." },
          { key: "decisionsChanges", labelPt: "Decisões: alterações ao ISMS", labelEn: "Decisions: changes to the ISMS", type: "textarea", full: true, placeholder: "Ex: aprovar nova política de classificação, rever SoA, atualizar política de cripto." },
          { key: "decisionsResources", labelPt: "Decisões: necessidades de recursos", labelEn: "Decisions: resource needs", type: "textarea", full: true, placeholder: "Orçamento, contratações, ferramentas, formação aprovada." },
          { key: "actionPlan", labelPt: "Plano de ações resultante (resumo)", labelEn: "Resulting action plan (summary)", type: "textarea", full: true, placeholder: "Ação | Owner | Prazo | KPI de sucesso (uma linha por ação)." },
          { key: "nextReview", labelPt: "Próxima revisão", labelEn: "Next review", type: "date" },
        ],
        pdfSections: [
          { heading: "1. Meeting identification", fieldKeys: ["organization", "chair", "reviewDate", "nextReview"] },
          { heading: "2. Review inputs (ISO 27001 §9.3.2)", fieldKeys: ["previousActionsStatus", "internalExternalChanges", "feedbackOnPerformance", "ncAndCorrective", "monitoringResults", "auditResults", "fulfillmentObjectives", "interestedParties", "riskAssessmentStatus", "improvementOpportunities"] },
          { heading: "3. Review outputs / decisions (§9.3.3)", fieldKeys: ["decisionsChanges", "decisionsResources", "actionPlan"] },
        ],
      }}
    />
  );
}
