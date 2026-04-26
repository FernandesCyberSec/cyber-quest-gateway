import SimpleReportPage from "./SimpleReportPage";

export default function SiemOnboardingReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "siem_log_source_onboarding",
        titlePt: "SIEM — Onboarding de Log Source",
        titleEn: "SIEM — Log Source Onboarding",
        legalNotice: "NIST SP 800-92 · MITRE ATT&CK Data Sources",
        pdfSubtitle: "SIEM Log Source Onboarding",
        accent: [245, 158, 11],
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
                    labelPt: "SIEM Engineer",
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
                    key: "source",
                    labelPt: "Fonte / produto",
                    labelEn: "Source / product",
                    placeholder: "Ex: Microsoft Defender for Endpoint, Cisco ASA, AWS CloudTrail"
          },
          {
                    key: "owner",
                    labelPt: "System owner",
                    labelEn: "System owner"
          },
          {
                    key: "transport",
                    labelPt: "Transporte",
                    labelEn: "Transport",
                    placeholder: "Syslog/HEC/HTTPS/Kafka/agent"
          },
          {
                    key: "format",
                    labelPt: "Formato",
                    labelEn: "Format",
                    placeholder: "JSON/CEF/LEEF/Syslog RFC5424"
          },
          {
                    key: "volume",
                    labelPt: "Volume estimado (EPS, GB/dia)",
                    labelEn: "Estimated volume (EPS, GB/day)"
          },
          {
                    key: "retention",
                    labelPt: "Retenção",
                    labelEn: "Retention",
                    placeholder: "Hot/warm/cold tiers — dias"
          },
          {
                    key: "parser",
                    labelPt: "Parser/normalização",
                    labelEn: "Parser/normalization",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Mapeamento para schema (ECS, CIM). Campos críticos extraídos."
          },
          {
                    key: "validation",
                    labelPt: "Validação",
                    labelEn: "Validation",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Testes: ingestão, parsing, deduplicação, timestamps, lag."
          },
          {
                    key: "conclusions",
                    labelPt: "Use cases ativados e roadmap",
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
                    key: "useCases",
                    labelPt: "Use cases ativados",
                    labelEn: "Activated use cases",
                    addLabelPt: "Adicionar use case",
                    addLabelEn: "Add use case",
                    columns: [
                              {
                                        key: "id",
                                        labelPt: "ID",
                                        labelEn: "ID",
                                        width: "80px"
                              },
                              {
                                        key: "name",
                                        labelPt: "Nome",
                                        labelEn: "Name"
                              },
                              {
                                        key: "attack",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "120px"
                              },
                              {
                                        key: "rule",
                                        labelPt: "Regra",
                                        labelEn: "Rule",
                                        placeholder: "Sigma/SPL/KQL ref"
                              },
                              {
                                        key: "status",
                                        labelPt: "Estado",
                                        labelEn: "Status",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              0.5,
                              1.5,
                              0.7,
                              1.8,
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
                              "reportDate",
                              "source",
                              "owner"
                    ]
          },
          {
                    heading: "2. Transport & format",
                    fieldKeys: [
                              "transport",
                              "format",
                              "volume",
                              "retention"
                    ]
          },
          {
                    heading: "3. Parser/normalization",
                    bodyKey: "parser"
          },
          {
                    heading: "4. Validation",
                    bodyKey: "validation"
          },
          {
                    heading: "5. Use cases",
                    tableKey: "useCases"
          },
          {
                    heading: "6. Roadmap",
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
