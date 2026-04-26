import SimpleReportPage from "./SimpleReportPage";

export default function IamMfaReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iam_mfa_coverage",
        titlePt: "IAM — Cobertura MFA / Phishing-Resistant Auth",
        titleEn: "IAM — MFA Coverage / Phishing-Resistant Auth",
        legalNotice: "NIST SP 800-63B AAL2/AAL3 · CISA Phishing-Resistant MFA",
        pdfSubtitle: "MFA Coverage Report",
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
                    labelPt: "IAM Engineer",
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
                    labelPt: "Âmbito",
                    labelEn: "Scope",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "policy",
                    labelPt: "Política MFA",
                    labelEn: "MFA policy",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Quem é obrigado a usar phishing-resistant (privileged, devs, finance)? Exceções?"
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
                    key: "apps",
                    labelPt: "Cobertura por aplicação",
                    labelEn: "Per-app coverage",
                    addLabelPt: "Adicionar aplicação",
                    addLabelEn: "Add app",
                    columns: [
                              {
                                        key: "app",
                                        labelPt: "Aplicação",
                                        labelEn: "Application"
                              },
                              {
                                        key: "users",
                                        labelPt: "Utilizadores",
                                        labelEn: "Users",
                                        width: "100px"
                              },
                              {
                                        key: "mfaEnrolled",
                                        labelPt: "MFA %",
                                        labelEn: "MFA %",
                                        width: "80px"
                              },
                              {
                                        key: "fido2",
                                        labelPt: "FIDO2 %",
                                        labelEn: "FIDO2 %",
                                        width: "90px"
                              },
                              {
                                        key: "smsOtp",
                                        labelPt: "SMS/OTP %",
                                        labelEn: "SMS/OTP %",
                                        width: "100px"
                              },
                              {
                                        key: "exempt",
                                        labelPt: "Isentos",
                                        labelEn: "Exempt",
                                        width: "90px"
                              }
                    ],
                    pdfWidths: [
                              1.7,
                              0.7,
                              0.5,
                              0.6,
                              0.7,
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
                              "period",
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Policy",
                    bodyKey: "policy"
          },
          {
                    heading: "4. Per-app coverage",
                    tableKey: "apps"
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
