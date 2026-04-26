import SimpleReportPage from "./SimpleReportPage";

export default function AuditSupplierReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "audit_supplier_thirdparty",
        titlePt: "Auditoria a Fornecedor / Terceiro (TPRM)",
        titleEn: "Supplier / Third-Party Audit (TPRM)",
        legalNotice: "ISO 27036:2021 · NIST SP 800-161 Rev. 1 · SOC 2 Trust Services Criteria",
        pdfSubtitle: "Third-Party Risk Audit",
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
                    labelPt: "TPRM Lead / CISO",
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
                    key: "supplier",
                    labelPt: "Fornecedor avaliado",
                    labelEn: "Supplier under assessment",
                    placeholder: "Designação legal, NIPC/EIN, sede"
          },
          {
                    key: "service",
                    labelPt: "Serviço prestado",
                    labelEn: "Service provided",
                    placeholder: "Ex: SaaS, hosting, processamento dados pessoais"
          },
          {
                    key: "criticality",
                    labelPt: "Criticidade",
                    labelEn: "Criticality",
                    placeholder: "Crítico/Alto/Médio/Baixo (com base em BIA)"
          },
          {
                    key: "dataAccess",
                    labelPt: "Dados acedidos pelo fornecedor",
                    labelEn: "Data accessed by supplier",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Categorias de dados, volume, sensibilidade, transferências."
          },
          {
                    key: "attestation",
                    labelPt: "Certificações apresentadas",
                    labelEn: "Presented attestations",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Ex: SOC 2 Type II 2025, ISO 27001:2022 (AB BSI), PCI-DSS L1."
          },
          {
                    key: "contract",
                    labelPt: "Análise contratual (DPA, SLA, exit)",
                    labelEn: "Contractual review (DPA, SLA, exit)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Cláusulas de cibersegurança (NIS2 Art. 21(2)(d)), DPA RGPD Art. 28, SLA, plano de saída."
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
                    key: "controls",
                    labelPt: "Controlos avaliados (TPRM)",
                    labelEn: "Controls assessed (TPRM)",
                    addLabelPt: "Adicionar controlo",
                    addLabelEn: "Add control",
                    columns: [
                              {
                                        key: "domain",
                                        labelPt: "Domínio",
                                        labelEn: "Domain",
                                        width: "150px",
                                        placeholder: "IAM/Crypto/IR/BCP/Privacy"
                              },
                              {
                                        key: "control",
                                        labelPt: "Controlo",
                                        labelEn: "Control"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence"
                              },
                              {
                                        key: "result",
                                        labelPt: "Resultado",
                                        labelEn: "Result",
                                        width: "100px",
                                        placeholder: "OK/Gap/Critical"
                              },
                              {
                                        key: "remediation",
                                        labelPt: "Remediação requerida",
                                        labelEn: "Required remediation"
                              }
                    ],
                    pdfWidths: [
                              1,
                              1.6,
                              1.5,
                              0.6,
                              1.5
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
                              "supplier",
                              "service",
                              "criticality"
                    ]
          },
          {
                    heading: "2. Data access",
                    bodyKey: "dataAccess"
          },
          {
                    heading: "3. Attestations",
                    bodyKey: "attestation"
          },
          {
                    heading: "4. Contractual review",
                    bodyKey: "contract"
          },
          {
                    heading: "5. Controls assessed",
                    tableKey: "controls"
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
