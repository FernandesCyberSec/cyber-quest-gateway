import SimpleReportPage from "./SimpleReportPage";

export default function AuditItgcReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "audit_it_general_controls",
        titlePt: "Auditoria ITGC — IT General Controls",
        titleEn: "ITGC Audit — IT General Controls",
        legalNotice: "COBIT 2019 · COSO 2013 · SOX 404 · PCAOB AS 5",
        pdfSubtitle: "IT General Controls (ITGC) Audit",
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
                    labelPt: "ITGC Auditor",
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
                    key: "system",
                    labelPt: "Sistemas em escopo",
                    labelEn: "Systems in scope",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "ERP, financeiros, infraestrutura crítica."
          },
          {
                    key: "period",
                    labelPt: "Período auditado",
                    labelEn: "Audit period"
          },
          {
                    key: "executiveSummary",
                    labelPt: "Sumário executivo",
                    labelEn: "Executive summary",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Resumo de 5-10 linhas legível por gestores: contexto, principais conclusões, decisão recomendada."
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
                    labelPt: "Controlos ITGC testados",
                    labelEn: "ITGC controls tested",
                    addLabelPt: "Adicionar controlo",
                    addLabelEn: "Add control",
                    columns: [
                              {
                                        key: "domain",
                                        labelPt: "Domínio",
                                        labelEn: "Domain",
                                        width: "180px",
                                        placeholder: "Access/Change/Ops/Backup"
                              },
                              {
                                        key: "control",
                                        labelPt: "Controlo",
                                        labelEn: "Control"
                              },
                              {
                                        key: "test",
                                        labelPt: "Teste",
                                        labelEn: "Test",
                                        placeholder: "Procedimento aplicado"
                              },
                              {
                                        key: "result",
                                        labelPt: "Resultado",
                                        labelEn: "Result",
                                        width: "120px",
                                        placeholder: "Effective/Deficient/Mat. weakness"
                              },
                              {
                                        key: "exception",
                                        labelPt: "Exceções",
                                        labelEn: "Exceptions"
                              }
                    ],
                    pdfWidths: [
                              1.1,
                              1.4,
                              1.5,
                              0.7,
                              1.4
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
                              "period"
                    ]
          },
          {
                    heading: "2. Systems in scope",
                    bodyKey: "system"
          },
          {
                    heading: "3. Executive summary",
                    bodyKey: "executiveSummary"
          },
          {
                    heading: "4. ITGC controls tested",
                    tableKey: "controls"
          },
          {
                    heading: "5. Conclusions",
                    bodyKey: "conclusions"
          },
          {
                    heading: "6. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
