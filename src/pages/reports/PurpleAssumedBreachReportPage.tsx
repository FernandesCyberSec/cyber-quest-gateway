import SimpleReportPage from "./SimpleReportPage";

export default function PurpleAssumedBreachReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "purple_assumed_breach",
        titlePt: "Purple Team — Assumed Breach",
        titleEn: "Purple Team — Assumed Breach",
        legalNotice: "MITRE ATT&CK · CALDERA · TIBER-EU",
        pdfSubtitle: "Assumed Breach Purple Team Exercise",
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
                    labelPt: "Purple Team Lead",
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
                    key: "startState",
                    labelPt: "Estado inicial assumido",
                    labelEn: "Assumed starting state",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Ex: 'Atacante tem credenciais de utilizador padrão obtidas via phishing, com sessão Office 365 ativa'."
          },
          {
                    key: "objectives",
                    labelPt: "Objetivos críticos (flags)",
                    labelEn: "Critical objectives (flags)",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Ex: domain admin, exfiltrate ERP DB, encrypt fileserver"
          },
          {
                    key: "rules",
                    labelPt: "Regras de engagement",
                    labelEn: "Rules of engagement",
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
                    key: "killchain",
                    labelPt: "Cadeia de ataque emulada",
                    labelEn: "Emulated attack chain",
                    addLabelPt: "Adicionar passo",
                    addLabelEn: "Add step",
                    columns: [
                              {
                                        key: "step",
                                        labelPt: "Passo",
                                        labelEn: "Step",
                                        width: "60px"
                              },
                              {
                                        key: "attack",
                                        labelPt: "ATT&CK",
                                        labelEn: "ATT&CK",
                                        width: "100px"
                              },
                              {
                                        key: "technique",
                                        labelPt: "Técnica",
                                        labelEn: "Technique"
                              },
                              {
                                        key: "detected",
                                        labelPt: "Detetado?",
                                        labelEn: "Detected?",
                                        width: "100px"
                              },
                              {
                                        key: "alertSrc",
                                        labelPt: "Alerta/fonte",
                                        labelEn: "Alert/source"
                              },
                              {
                                        key: "improvement",
                                        labelPt: "Melhoria",
                                        labelEn: "Improvement"
                              }
                    ],
                    pdfWidths: [
                              0.3,
                              0.6,
                              1.3,
                              0.6,
                              1.3,
                              1.3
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
                    heading: "2. Starting state",
                    bodyKey: "startState"
          },
          {
                    heading: "3. Objectives",
                    bodyKey: "objectives"
          },
          {
                    heading: "4. Rules of engagement",
                    bodyKey: "rules"
          },
          {
                    heading: "5. Attack chain",
                    tableKey: "killchain"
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
