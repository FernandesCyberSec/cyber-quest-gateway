import SimpleReportPage from "./SimpleReportPage";

export default function ForensicsCloudReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "forensics_cloud",
        titlePt: "Forense — Cloud (AWS/Azure/GCP)",
        titleEn: "Forensics — Cloud (AWS/Azure/GCP)",
        legalNotice: "NIST SP 800-86 · CSA Cloud Forensics · ISO/IEC 27050",
        pdfSubtitle: "Cloud Forensics Investigation",
        accent: [124, 58, 237],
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
                    labelPt: "Cloud forensic analyst",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "caseId",
                    labelPt: "Nº caso",
                    labelEn: "Case #"
          },
          {
                    key: "csp",
                    labelPt: "Cloud provider",
                    labelEn: "Cloud provider",
                    placeholder: "AWS / Azure / GCP — região"
          },
          {
                    key: "account",
                    labelPt: "Conta/Subscription/Project",
                    labelEn: "Account/Subscription/Project"
          },
          {
                    key: "scope",
                    labelPt: "Âmbito (recursos)",
                    labelEn: "Scope (resources)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "VMs, buckets, containers, IAM users, KMS keys investigados."
          },
          {
                    key: "logs",
                    labelPt: "Logs analisados",
                    labelEn: "Logs analyzed",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "CloudTrail/Activity Log/Audit Log; CloudWatch/Log Analytics; VPC Flow Logs; GuardDuty/Defender/Chronicle."
          },
          {
                    key: "snapshot",
                    labelPt: "Snapshots forenses",
                    labelEn: "Forensic snapshots",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Snapshots EBS/Disk com hashes, conta forense isolada, política IAM mínima."
          },
          {
                    key: "findings",
                    labelPt: "Achados",
                    labelEn: "Findings",
                    type: "textarea",
                    full: true,
                    rows: 5
          },
          {
                    key: "conclusions",
                    labelPt: "Conclusões e recomendações",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          }
],
        tables: [],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "caseId",
                              "csp",
                              "account"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Logs analyzed",
                    bodyKey: "logs"
          },
          {
                    heading: "4. Forensic snapshots",
                    bodyKey: "snapshot"
          },
          {
                    heading: "5. Findings",
                    bodyKey: "findings"
          },
          {
                    heading: "6. Conclusions",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
