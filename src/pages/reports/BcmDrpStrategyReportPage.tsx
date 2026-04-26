import SimpleReportPage from "./SimpleReportPage";

export default function BcmDrpStrategyReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "bcm_drp_strategy",
        titlePt: "DRP — Estratégia de Recuperação de Desastres",
        titleEn: "DRP — Disaster Recovery Strategy",
        legalNotice: "ISO 22301:2019 · ISO/IEC 27031:2011 · NIST SP 800-34",
        pdfSubtitle: "Disaster Recovery Strategy",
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
                    labelPt: "BCM Manager",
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
                    key: "drStrategy",
                    labelPt: "Estratégia DR (Hot/Warm/Cold/Pilot Light)",
                    labelEn: "DR Strategy (Hot/Warm/Cold/Pilot Light)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Justifica a estratégia para cada workload com base em RTO/RPO e custo."
          },
          {
                    key: "drSites",
                    labelPt: "Sites DR",
                    labelEn: "DR sites",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Localização, distância, capacidade, conectividade redundante."
          },
          {
                    key: "replication",
                    labelPt: "Replicação de dados",
                    labelEn: "Data replication",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Síncrona/assíncrona, frequência, tecnologia (SRDF, Veeam, AWS DRS, snapshots)."
          },
          {
                    key: "invocation",
                    labelPt: "Critérios e procedimento de invocação",
                    labelEn: "Invocation criteria & procedure",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Quem invoca? Em que condições? Cadeia de comando, comunicação interna/externa."
          },
          {
                    key: "conclusions",
                    labelPt: "Conclusões e recomendações",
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
                    key: "workloads",
                    labelPt: "Workloads e RTO/RPO",
                    labelEn: "Workloads with RTO/RPO",
                    addLabelPt: "Adicionar workload",
                    addLabelEn: "Add workload",
                    columns: [
                              {
                                        key: "workload",
                                        labelPt: "Workload",
                                        labelEn: "Workload",
                                        placeholder: "Ex: ERP, e-commerce, AD"
                              },
                              {
                                        key: "tier",
                                        labelPt: "Tier",
                                        labelEn: "Tier",
                                        width: "80px",
                                        placeholder: "T0/T1/T2/T3"
                              },
                              {
                                        key: "rto",
                                        labelPt: "RTO",
                                        labelEn: "RTO",
                                        width: "100px",
                                        placeholder: "Ex: 1h"
                              },
                              {
                                        key: "rpo",
                                        labelPt: "RPO",
                                        labelEn: "RPO",
                                        width: "100px",
                                        placeholder: "Ex: 15min"
                              },
                              {
                                        key: "method",
                                        labelPt: "Método",
                                        labelEn: "Method",
                                        placeholder: "Hot site / Warm / Cold"
                              },
                              {
                                        key: "tested",
                                        labelPt: "Última prova",
                                        labelEn: "Last test",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              1.4,
                              0.5,
                              0.5,
                              0.5,
                              1.6,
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
                    heading: "2. DR strategy",
                    bodyKey: "drStrategy"
          },
          {
                    heading: "3. DR sites",
                    bodyKey: "drSites"
          },
          {
                    heading: "4. Data replication",
                    bodyKey: "replication"
          },
          {
                    heading: "5. Workloads (RTO/RPO)",
                    tableKey: "workloads"
          },
          {
                    heading: "6. Invocation procedure",
                    bodyKey: "invocation"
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
