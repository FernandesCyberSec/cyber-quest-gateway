import SimpleReportPage from "./SimpleReportPage";

export default function BcmTabletopReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "bcm_tabletop_exercise",
        titlePt: "Exercício Tabletop — BCP/IR",
        titleEn: "Tabletop Exercise — BCP/IR",
        legalNotice: "ISO 22398:2013 · CISA Tabletop Exercise Packages · NIST SP 800-84",
        pdfSubtitle: "BCP/IR Tabletop Exercise Report",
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
                    labelPt: "Exercise facilitator",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "reference",
                    labelPt: "Referência interna",
                    labelEn: "Internal reference",
                    placeholder: "Ex: REL-2026-001 — código único de rastreabilidade"
          },
          {
                    key: "reportDate",
                    labelPt: "Data do relatório",
                    labelEn: "Report date",
                    type: "date"
          },
          {
                    key: "scenario",
                    labelPt: "Cenário",
                    labelEn: "Scenario",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Descrição realista: tipo de incidente, sistemas afetados, hora, gravidade. Ex: 'Ransomware bloqueia ERP às 09:00 de segunda; pedido 4 BTC'."
          },
          {
                    key: "objectives",
                    labelPt: "Objetivos do exercício",
                    labelEn: "Exercise objectives",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Validar IR plan, comunicação de crise, decisão de invocação DR."
          },
          {
                    key: "duration",
                    labelPt: "Duração",
                    labelEn: "Duration",
                    placeholder: "Ex: 3 horas"
          },
          {
                    key: "facilitation",
                    labelPt: "Facilitação e observação",
                    labelEn: "Facilitation & observation",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Quem conduziu, regras, observadores designados."
          },
          {
                    key: "conclusions",
                    labelPt: "AAR — After Action Report",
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
                    key: "participants",
                    labelPt: "Participantes",
                    labelEn: "Participants",
                    addLabelPt: "Adicionar participante",
                    addLabelEn: "Add participant",
                    columns: [
                              {
                                        key: "name",
                                        labelPt: "Nome",
                                        labelEn: "Name"
                              },
                              {
                                        key: "role",
                                        labelPt: "Papel exercício",
                                        labelEn: "Exercise role",
                                        width: "180px",
                                        placeholder: "IR Lead/Comms/Legal/IT/Observer"
                              },
                              {
                                        key: "function",
                                        labelPt: "Função real",
                                        labelEn: "Real function"
                              }
                    ],
                    pdfWidths: [
                              1.5,
                              1.3,
                              1.7
                    ]
          },
          {
                    key: "injects",
                    labelPt: "Injects e respostas",
                    labelEn: "Injects & responses",
                    addLabelPt: "Adicionar inject",
                    addLabelEn: "Add inject",
                    columns: [
                              {
                                        key: "time",
                                        labelPt: "T+",
                                        labelEn: "T+",
                                        width: "70px",
                                        placeholder: "Ex: T+15m"
                              },
                              {
                                        key: "inject",
                                        labelPt: "Inject",
                                        labelEn: "Inject"
                              },
                              {
                                        key: "expected",
                                        labelPt: "Resposta esperada",
                                        labelEn: "Expected response"
                              },
                              {
                                        key: "actual",
                                        labelPt: "Resposta observada",
                                        labelEn: "Observed response"
                              },
                              {
                                        key: "rating",
                                        labelPt: "Nota",
                                        labelEn: "Rating",
                                        width: "100px",
                                        placeholder: "OK/Parcial/Falhou"
                              }
                    ],
                    pdfWidths: [
                              0.5,
                              1.5,
                              1.4,
                              1.4,
                              0.6
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "reference",
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Scenario",
                    bodyKey: "scenario"
          },
          {
                    heading: "3. Objectives",
                    bodyKey: "objectives"
          },
          {
                    heading: "4. Participants",
                    tableKey: "participants"
          },
          {
                    heading: "5. Injects & responses",
                    tableKey: "injects"
          },
          {
                    heading: "6. Facilitation",
                    bodyKey: "facilitation"
          },
          {
                    heading: "7. After Action Report",
                    bodyKey: "conclusions"
          },
          {
                    heading: "8. Next exercise",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
