import SimpleReportPage from "./SimpleReportPage";

export default function RedExfilReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "redteam_data_exfiltration",
        titlePt: "Red Team — Exfiltração de Dados (DLP Bypass)",
        titleEn: "Red Team — Data Exfiltration (DLP Bypass)",
        legalNotice: "MITRE ATT&CK TA0010 · Lei 109/2009",
        pdfSubtitle: "Data Exfiltration / DLP Bypass",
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
                    labelPt: "Red Team operator",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "client",
                    labelPt: "Cliente",
                    labelEn: "Client"
          },
          {
                    key: "engagementId",
                    labelPt: "ID engagement",
                    labelEn: "Engagement ID"
          },
          {
                    key: "authorizationRef",
                    labelPt: "Ref. autorização escrita",
                    labelEn: "Written authorization ref",
                    full: true
          },
          {
                    key: "dlp",
                    labelPt: "Solução DLP/Proxy",
                    labelEn: "DLP/Proxy solution",
                    placeholder: "Ex: Forcepoint, Symantec DLP, Zscaler"
          },
          {
                    key: "data",
                    labelPt: "Dado simulado de exfiltração",
                    labelEn: "Simulated exfil data",
                    placeholder: "Ficheiros marcados/canary tokens; nunca dados reais sensíveis"
          },
          {
                    key: "conclusions",
                    labelPt: "Hardening DLP recomendado",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          }
],
        tables: [
          {
                    key: "channels",
                    labelPt: "Canais testados",
                    labelEn: "Tested channels",
                    addLabelPt: "Adicionar canal",
                    addLabelEn: "Add channel",
                    columns: [
                              {
                                        key: "channel",
                                        labelPt: "Canal",
                                        labelEn: "Channel",
                                        placeholder: "DNS tunnel/HTTPS/Cloud SaaS/USB/Steganography"
                              },
                              {
                                        key: "protocol",
                                        labelPt: "Protocolo",
                                        labelEn: "Protocol",
                                        width: "120px"
                              },
                              {
                                        key: "size",
                                        labelPt: "Volume",
                                        labelEn: "Volume",
                                        width: "100px"
                              },
                              {
                                        key: "blocked",
                                        labelPt: "Bloqueado?",
                                        labelEn: "Blocked?",
                                        width: "100px"
                              },
                              {
                                        key: "detected",
                                        labelPt: "Detetado?",
                                        labelEn: "Detected?",
                                        width: "100px"
                              },
                              {
                                        key: "notes",
                                        labelPt: "Notas",
                                        labelEn: "Notes"
                              }
                    ],
                    pdfWidths: [
                              1.4,
                              0.7,
                              0.6,
                              0.6,
                              0.6,
                              1.5
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Engagement",
                    fieldKeys: [
                              "organization",
                              "author",
                              "client",
                              "engagementId",
                              "authorizationRef",
                              "dlp",
                              "data"
                    ]
          },
          {
                    heading: "2. Tested channels",
                    tableKey: "channels"
          },
          {
                    heading: "3. Recommendations",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
