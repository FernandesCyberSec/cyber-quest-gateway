import SimpleReportPage from "./SimpleReportPage";

export default function IrRansomwareReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "ir_ransomware_playbook",
        titlePt: "Resposta a Incidente — Ransomware",
        titleEn: "Incident Response — Ransomware",
        legalNotice: "NIST SP 800-61r2 · CISA #StopRansomware Guide · OFAC advisory",
        pdfSubtitle: "Ransomware Incident Response Report",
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
                    labelPt: "IR Lead / CISO",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "incidentId",
                    labelPt: "ID incidente",
                    labelEn: "Incident ID"
          },
          {
                    key: "ransomwareFamily",
                    labelPt: "Família de ransomware",
                    labelEn: "Ransomware family",
                    placeholder: "Ex: LockBit 3.0, BlackCat (ALPHV), Akira"
          },
          {
                    key: "initialVector",
                    labelPt: "Vetor inicial",
                    labelEn: "Initial vector",
                    placeholder: "Ex: phishing com macro, RDP exposto, exploit Fortinet CVE-2024-XXXX"
          },
          {
                    key: "detection",
                    labelPt: "Como foi detetado",
                    labelEn: "How detected",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "scope",
                    labelPt: "Âmbito da cifragem",
                    labelEn: "Encryption scope",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Sistemas, file shares, backups, snapshots afetados."
          },
          {
                    key: "containment",
                    labelPt: "Ações de contenção",
                    labelEn: "Containment actions",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Isolamento de rede, killswitch de AD, suspensão de contas comprometidas, revogação de tokens."
          },
          {
                    key: "exfiltration",
                    labelPt: "Exfiltração de dados (double extortion)",
                    labelEn: "Data exfiltration (double extortion)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Volume, tipo de dados, tráfego para C2, leak site da gang."
          },
          {
                    key: "ransomDemand",
                    labelPt: "Pedido de resgate",
                    labelEn: "Ransom demand",
                    placeholder: "Valor, criptomoeda, prazo, canal de comunicação"
          },
          {
                    key: "paymentDecision",
                    labelPt: "Decisão sobre pagamento",
                    labelEn: "Payment decision",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Análise legal (OFAC SDN list), ética, técnica. Decisão final + justificação."
          },
          {
                    key: "recovery",
                    labelPt: "Plano de recuperação",
                    labelEn: "Recovery plan",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Restauro de backups offline, validação de integridade, hardening antes de religar."
          },
          {
                    key: "notifications",
                    labelPt: "Notificações regulatórias",
                    labelEn: "Regulatory notifications",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "CNPD (RGPD 72h), CNCS (NIS2), seguros, polícia (PJ-UNC3T)."
          },
          {
                    key: "conclusions",
                    labelPt: "Lições e roadmap anti-ransomware",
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
                    key: "iocs",
                    labelPt: "IOCs identificados",
                    labelEn: "Identified IOCs",
                    addLabelPt: "Adicionar IOC",
                    addLabelEn: "Add IOC",
                    columns: [
                              {
                                        key: "type",
                                        labelPt: "Tipo",
                                        labelEn: "Type",
                                        width: "100px",
                                        placeholder: "IP/Domain/Hash/URL"
                              },
                              {
                                        key: "value",
                                        labelPt: "Valor",
                                        labelEn: "Value"
                              },
                              {
                                        key: "context",
                                        labelPt: "Contexto",
                                        labelEn: "Context"
                              },
                              {
                                        key: "source",
                                        labelPt: "Fonte",
                                        labelEn: "Source",
                                        width: "120px"
                              }
                    ],
                    pdfWidths: [
                              0.6,
                              1.8,
                              1.6,
                              0.8
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "incidentId",
                              "ransomwareFamily"
                    ]
          },
          {
                    heading: "2. Initial vector & detection",
                    fieldKeys: [
                              "initialVector"
                    ]
          },
          {
                    heading: "3. Detection",
                    bodyKey: "detection"
          },
          {
                    heading: "4. Encryption scope",
                    bodyKey: "scope"
          },
          {
                    heading: "5. Containment",
                    bodyKey: "containment"
          },
          {
                    heading: "6. Data exfiltration",
                    bodyKey: "exfiltration"
          },
          {
                    heading: "7. Ransom demand",
                    fieldKeys: [
                              "ransomDemand"
                    ]
          },
          {
                    heading: "8. Payment decision",
                    bodyKey: "paymentDecision"
          },
          {
                    heading: "9. Recovery",
                    bodyKey: "recovery"
          },
          {
                    heading: "10. IOCs",
                    tableKey: "iocs"
          },
          {
                    heading: "11. Notifications",
                    bodyKey: "notifications"
          },
          {
                    heading: "12. Lessons learned",
                    bodyKey: "conclusions"
          },
          {
                    heading: "13. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
