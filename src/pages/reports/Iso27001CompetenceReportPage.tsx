import SimpleReportPage from "./SimpleReportPage";

export default function Iso27001CompetenceReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iso27001_competence_awareness",
        titlePt: "ISO 27001 — Competências e Sensibilização (cl. 7.2-7.3)",
        titleEn: "ISO 27001 — Competence & Awareness (cl. 7.2-7.3)",
        legalNotice: "ISO/IEC 27001:2022 §7.2-7.3 · ISO/IEC 27021:2017",
        pdfSubtitle: "Competence & Awareness Programme",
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
                    labelPt: "Responsável de formação",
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
                    labelPt: "Objetivos do programa",
                    labelEn: "Programme objectives",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Ex: 100% colaboradores formados em phishing/ano, 95% taxa de sucesso em simulações."
          },
          {
                    key: "communication",
                    labelPt: "Plano de comunicação",
                    labelEn: "Communication plan",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Canais: intranet, newsletter mensal, lunch & learn, posters, micro-learning. Frequência e públicos."
          },
          {
                    key: "metrics",
                    labelPt: "Métricas e KPIs",
                    labelEn: "Metrics & KPIs",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Ex: % conclusão, score quiz, taxa de cliques em phishing simulado, tempo médio de reporte."
          },
          {
                    key: "conclusions",
                    labelPt: "Conclusões e melhorias propostas",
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
                    key: "training",
                    labelPt: "Plano de formação por papel",
                    labelEn: "Training plan per role",
                    addLabelPt: "Adicionar formação",
                    addLabelEn: "Add training",
                    columns: [
                              {
                                        key: "role",
                                        labelPt: "Papel/grupo",
                                        labelEn: "Role/group",
                                        placeholder: "Ex: Devs, SOC, RH, todos"
                              },
                              {
                                        key: "topic",
                                        labelPt: "Tópico",
                                        labelEn: "Topic",
                                        placeholder: "Ex: OWASP Top 10, classificação de dados"
                              },
                              {
                                        key: "format",
                                        labelPt: "Formato",
                                        labelEn: "Format",
                                        width: "120px",
                                        placeholder: "e-learning/workshop/webinar"
                              },
                              {
                                        key: "duration",
                                        labelPt: "Duração",
                                        labelEn: "Duration",
                                        width: "100px",
                                        placeholder: "Ex: 2h, 1 dia"
                              },
                              {
                                        key: "frequency",
                                        labelPt: "Frequência",
                                        labelEn: "Frequency",
                                        width: "120px",
                                        placeholder: "Anual/semestral"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence",
                                        placeholder: "Ex: certificado, registo LMS"
                              }
                    ],
                    pdfWidths: [
                              1,
                              1.5,
                              0.8,
                              0.6,
                              0.7,
                              1.4
                    ]
          },
          {
                    key: "awareness",
                    labelPt: "Campanhas de sensibilização",
                    labelEn: "Awareness campaigns",
                    addLabelPt: "Adicionar campanha",
                    addLabelEn: "Add campaign",
                    columns: [
                              {
                                        key: "name",
                                        labelPt: "Campanha",
                                        labelEn: "Campaign",
                                        placeholder: "Ex: 'Phishing Outubro', 'Senha forte'"
                              },
                              {
                                        key: "channel",
                                        labelPt: "Canal",
                                        labelEn: "Channel",
                                        placeholder: "Email, intranet, posters"
                              },
                              {
                                        key: "audience",
                                        labelPt: "Audiência",
                                        labelEn: "Audience",
                                        placeholder: "Toda a organização / unidade X"
                              },
                              {
                                        key: "kpi",
                                        labelPt: "KPI",
                                        labelEn: "KPI",
                                        placeholder: "Ex: <5% click-rate"
                              },
                              {
                                        key: "result",
                                        labelPt: "Resultado",
                                        labelEn: "Result",
                                        placeholder: "Valor obtido vs. alvo"
                              }
                    ],
                    pdfWidths: [
                              1.2,
                              0.9,
                              1,
                              1,
                              1.2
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
                    heading: "2. Objectives (cl. 7.2)",
                    bodyKey: "objectives"
          },
          {
                    heading: "3. Training plan (cl. 7.2)",
                    tableKey: "training"
          },
          {
                    heading: "4. Awareness campaigns (cl. 7.3)",
                    tableKey: "awareness"
          },
          {
                    heading: "5. Communication plan (cl. 7.4)",
                    bodyKey: "communication"
          },
          {
                    heading: "6. Metrics & KPIs (cl. 9.1)",
                    bodyKey: "metrics"
          },
          {
                    heading: "7. Conclusions",
                    bodyKey: "conclusions"
          },
          {
                    heading: "8. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
