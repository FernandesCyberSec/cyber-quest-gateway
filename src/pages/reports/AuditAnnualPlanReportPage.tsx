import SimpleReportPage from "./SimpleReportPage";

export default function AuditAnnualPlanReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "audit_plan_annual",
        titlePt: "Plano Anual de Auditoria",
        titleEn: "Annual Audit Plan",
        legalNotice: "ISO 19011:2018 · IIA Standards 2010-2030",
        pdfSubtitle: "Annual Internal Audit Plan",
        accent: [16, 185, 129],
        orgKey: "organization",
        authorKey: "author",
        fields: [
          {
                    key: "organization",
                    labelPt: "Organização",
                    labelEn: "Organization",
                    placeholder: "Ex: Acme Lda. — NIPC 500000000, Lisboa"
          },
          {
                    key: "author",
                    labelPt: "CAE / Audit committee",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "period",
                    labelPt: "Período coberto",
                    labelEn: "Period covered",
                    placeholder: "Ex: 2026-Q1 (01/01 a 31/03)"
          },
          {
                    key: "reportDate",
                    labelPt: "Data do relatório",
                    labelEn: "Report date",
                    type: "date"
          },
          {
                    key: "objectives",
                    labelPt: "Objetivos do plano",
                    labelEn: "Plan objectives",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Aderência ao apetite ao risco, cobertura mínima, foco em áreas críticas."
          },
          {
                    key: "methodology",
                    labelPt: "Metodologia de priorização",
                    labelEn: "Prioritization methodology",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Risk-based audit (e.g. 'Risk x Impacto x Última auditoria > 24m → prioridade alta')."
          },
          {
                    key: "resources",
                    labelPt: "Recursos disponíveis",
                    labelEn: "Available resources",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Nº auditores internos/externos, budget, dias úteis estimados."
          },
          {
                    key: "conclusions",
                    labelPt: "Aprovação e alterações ao plano",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          },
          {
                    key: "nextReview",
                    labelPt: "Próxima revisão",
                    labelEn: "Next review",
                    type: "date"
          }
],
        tables: [
          {
                    key: "engagements",
                    labelPt: "Engagements planeados",
                    labelEn: "Planned engagements",
                    addLabelPt: "Adicionar engagement",
                    addLabelEn: "Add engagement",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "70px"
                              },
                              {
                                        key: "area",
                                        labelPt: "Área",
                                        labelEn: "Area",
                                        placeholder: "Ex: TI, RH, Cibersegurança"
                              },
                              {
                                        key: "objective",
                                        labelPt: "Objetivo",
                                        labelEn: "Objective"
                              },
                              {
                                        key: "scope",
                                        labelPt: "Âmbito",
                                        labelEn: "Scope"
                              },
                              {
                                        key: "risk",
                                        labelPt: "Risco",
                                        labelEn: "Risk",
                                        width: "90px",
                                        placeholder: "Alto/Médio/Baixo"
                              },
                              {
                                        key: "leadAuditor",
                                        labelPt: "Auditor",
                                        labelEn: "Lead auditor",
                                        width: "120px"
                              },
                              {
                                        key: "window",
                                        labelPt: "Janela",
                                        labelEn: "Window",
                                        width: "120px",
                                        placeholder: "Ex: 2026-Q2"
                              },
                              {
                                        key: "days",
                                        labelPt: "Dias",
                                        labelEn: "Days",
                                        width: "70px"
                              }
                    ],
                    pdfWidths: [
                              0.4,
                              1,
                              1.4,
                              1.4,
                              0.5,
                              0.7,
                              0.7,
                              0.4
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "period",
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Objectives",
                    bodyKey: "objectives"
          },
          {
                    heading: "3. Risk-based methodology",
                    bodyKey: "methodology"
          },
          {
                    heading: "4. Resources",
                    bodyKey: "resources"
          },
          {
                    heading: "5. Engagements",
                    tableKey: "engagements"
          },
          {
                    heading: "6. Conclusions",
                    bodyKey: "conclusions"
          },
          {
                    heading: "7. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
