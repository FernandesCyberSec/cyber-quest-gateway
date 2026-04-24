import SimpleReportPage from "./SimpleReportPage";

export default function IamAccessReviewReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iam_access_review",
        titlePt: "Revisão de Acessos (IAM)",
        titleEn: "Access Review (IAM)",
        legalNotice: "ISO 27001 A.5.18 / A.8.2 · NIST SP 800-53 AC-2 / AC-6 · SOX/ITGC",
        pdfSubtitle: "Periodic Access Review",
        accent: [16, 185, 129],
        orgKey: "organization", authorKey: "reviewer",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "reviewer", labelPt: "Revisor", labelEn: "Reviewer" },
          { key: "system", labelPt: "Sistema/aplicação", labelEn: "System/application" },
          { key: "period", labelPt: "Período", labelEn: "Period" },
          { key: "scope", labelPt: "Âmbito (utilizadores, papéis, dados)", labelEn: "Scope (users, roles, data)", type: "textarea", full: true },
          { key: "summary", labelPt: "Sumário e desvios detetados", labelEn: "Summary and deviations detected", type: "textarea", full: true, rows: 3 },
          { key: "remediation", labelPt: "Plano de remediação", labelEn: "Remediation plan", type: "textarea", full: true, rows: 3 },
        ],
        tables: [
          {
            key: "users",
            labelPt: "Utilizadores revistos",
            labelEn: "Reviewed users",
            addLabelPt: "Adicionar utilizador",
            addLabelEn: "Add user",
            columns: [
              { key: "user", labelPt: "Utilizador", labelEn: "User" },
              { key: "role", labelPt: "Papel", labelEn: "Role" },
              { key: "privileged", labelPt: "Privilegiado?", labelEn: "Privileged?", width: "110px", placeholder: "Sim/Não" },
              { key: "lastLogin", labelPt: "Último acesso", labelEn: "Last login", width: "120px" },
              { key: "decision", labelPt: "Decisão", labelEn: "Decision", width: "140px", placeholder: "Manter/Reduzir/Remover" },
              { key: "approver", labelPt: "Aprovador", labelEn: "Approver", width: "140px" },
            ],
            pdfWidths: [1.2, 1, 0.7, 0.8, 0.9, 1],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "system", "reviewer", "period"] },
          { heading: "2. Scope", bodyKey: "scope" },
          { heading: "3. Users reviewed", tableKey: "users" },
          { heading: "4. Summary", bodyKey: "summary" },
          { heading: "5. Remediation", bodyKey: "remediation" },
        ],
      }}
    />
  );
}
