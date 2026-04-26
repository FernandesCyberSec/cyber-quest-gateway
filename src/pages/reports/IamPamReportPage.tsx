import SimpleReportPage from "./SimpleReportPage";

export default function IamPamReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iam_privileged_access_review",
        titlePt: "IAM — Revisão de Acessos Privilegiados (PAM)",
        titleEn: "IAM — Privileged Access Review (PAM)",
        legalNotice: "ISO 27001 A.5.18 · NIST SP 800-53 AC-6 · CIS Control 5/6",
        pdfSubtitle: "Privileged Access Management Review",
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
                    labelPt: "IAM Lead",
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
                    key: "scope",
                    labelPt: "Âmbito (sistemas)",
                    labelEn: "Scope (systems)",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "pamSolution",
                    labelPt: "Solução PAM",
                    labelEn: "PAM solution",
                    placeholder: "CyberArk/Delinea/BeyondTrust/HashiCorp Vault"
          },
          {
                    key: "process",
                    labelPt: "Processo de revisão",
                    labelEn: "Review process",
                    type: "textarea",
                    full: true,
                    rows: 3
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
                    key: "accounts",
                    labelPt: "Contas privilegiadas",
                    labelEn: "Privileged accounts",
                    addLabelPt: "Adicionar conta",
                    addLabelEn: "Add account",
                    columns: [
                              {
                                        key: "account",
                                        labelPt: "Conta",
                                        labelEn: "Account"
                              },
                              {
                                        key: "system",
                                        labelPt: "Sistema",
                                        labelEn: "System"
                              },
                              {
                                        key: "owner",
                                        labelPt: "Owner",
                                        labelEn: "Owner"
                              },
                              {
                                        key: "type",
                                        labelPt: "Tipo",
                                        labelEn: "Type",
                                        width: "100px",
                                        placeholder: "Admin/Service/Break-glass"
                              },
                              {
                                        key: "lastUse",
                                        labelPt: "Último uso",
                                        labelEn: "Last use",
                                        width: "120px"
                              },
                              {
                                        key: "decision",
                                        labelPt: "Decisão",
                                        labelEn: "Decision",
                                        width: "120px",
                                        placeholder: "Manter/Reduzir/Remover"
                              }
                    ],
                    pdfWidths: [
                              1.2,
                              1,
                              1,
                              0.7,
                              0.8,
                              0.7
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
                              "reportDate",
                              "pamSolution"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Process",
                    bodyKey: "process"
          },
          {
                    heading: "4. Accounts",
                    tableKey: "accounts"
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
