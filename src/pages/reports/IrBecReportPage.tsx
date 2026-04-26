import SimpleReportPage from "./SimpleReportPage";

export default function IrBecReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "ir_business_email_compromise",
        titlePt: "Resposta a Incidente — Business Email Compromise (BEC)",
        titleEn: "Incident Response — Business Email Compromise (BEC)",
        legalNotice: "NIST SP 800-61r2 · FBI IC3 BEC Guidance · Lei 109/2009",
        pdfSubtitle: "BEC / CEO Fraud Incident Response",
        accent: [220, 38, 38],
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
                    labelPt: "IR Lead / Fraud Officer",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "incidentId",
                    labelPt: "ID incidente",
                    labelEn: "Incident ID"
          },
          {
                    key: "victim",
                    labelPt: "Conta(s) comprometida(s)",
                    labelEn: "Compromised account(s)",
                    placeholder: "Email, função, departamento"
          },
          {
                    key: "vector",
                    labelPt: "Vetor inicial",
                    labelEn: "Initial vector",
                    placeholder: "Ex: phishing com kit Evilginx para roubo de cookies MFA"
          },
          {
                    key: "scheme",
                    labelPt: "Tipo de fraude",
                    labelEn: "Fraud scheme",
                    placeholder: "CEO fraud, falsa fatura, redirecionamento de salário, M&A insider"
          },
          {
                    key: "financialImpact",
                    labelPt: "Impacto financeiro",
                    labelEn: "Financial impact",
                    placeholder: "Valor transferido, recuperado, em risco"
          },
          {
                    key: "timeline",
                    labelPt: "Cronologia resumida",
                    labelEn: "Timeline summary",
                    type: "textarea",
                    full: true,
                    rows: 4
          },
          {
                    key: "rules",
                    labelPt: "Regras de inbox manipuladas",
                    labelEn: "Manipulated inbox rules",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Regras criadas pelo atacante para esconder respostas (ex: mover para 'Notas')."
          },
          {
                    key: "containment",
                    labelPt: "Contenção",
                    labelEn: "Containment",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Reset password, revogar sessões/tokens, MFA reset, delete inbox rules, audit forwards."
          },
          {
                    key: "bankActions",
                    labelPt: "Ações bancárias",
                    labelEn: "Banking actions",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Notificação ao banco emissor/recetor, swift recall, polícia, OFAC se aplicável."
          },
          {
                    key: "comms",
                    labelPt: "Notificações (clientes/parceiros/seguros)",
                    labelEn: "Notifications (clients/partners/insurance)",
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
          }
],
        tables: [],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "incidentId",
                              "victim",
                              "vector",
                              "scheme",
                              "financialImpact"
                    ]
          },
          {
                    heading: "2. Timeline",
                    bodyKey: "timeline"
          },
          {
                    heading: "3. Inbox rules manipulation",
                    bodyKey: "rules"
          },
          {
                    heading: "4. Containment",
                    bodyKey: "containment"
          },
          {
                    heading: "5. Banking actions",
                    bodyKey: "bankActions"
          },
          {
                    heading: "6. Notifications",
                    bodyKey: "comms"
          },
          {
                    heading: "7. Lessons learned",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
