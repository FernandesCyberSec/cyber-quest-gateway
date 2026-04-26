import SimpleReportPage from "./SimpleReportPage";

export default function ForensicsNetworkReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "forensics_network_pcap",
        titlePt: "Forense — Análise de Tráfego (PCAP)",
        titleEn: "Forensics — Network Traffic Analysis (PCAP)",
        legalNotice: "RFC 3227 · NIST SP 800-86 · Wireshark / Zeek / Suricata",
        pdfSubtitle: "Network Forensics (PCAP) Analysis",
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
                    labelPt: "Network forensic analyst",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "caseId",
                    labelPt: "Nº caso",
                    labelEn: "Case #"
          },
          {
                    key: "captureSource",
                    labelPt: "Fonte da captura",
                    labelEn: "Capture source",
                    placeholder: "Span port, tap, interface, sensor IDS"
          },
          {
                    key: "captureWindow",
                    labelPt: "Janela de captura",
                    labelEn: "Capture window",
                    placeholder: "Início-fim em UTC"
          },
          {
                    key: "captureSize",
                    labelPt: "Volume e formato",
                    labelEn: "Volume and format",
                    placeholder: "Ex: 12 GB pcap-ng, ~85M pacotes"
          },
          {
                    key: "tools",
                    labelPt: "Ferramentas",
                    labelEn: "Tools",
                    placeholder: "Wireshark/tshark/Zeek/Suricata/RITA"
          },
          {
                    key: "findings",
                    labelPt: "Achados principais",
                    labelEn: "Main findings",
                    type: "textarea",
                    full: true,
                    rows: 5,
                    placeholder: "Conexões C2, exfiltration patterns, protocolos atípicos, beaconing, DNS tunneling."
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
        tables: [
          {
                    key: "conversations",
                    labelPt: "Conversações suspeitas",
                    labelEn: "Suspicious conversations",
                    addLabelPt: "Adicionar conversação",
                    addLabelEn: "Add conversation",
                    columns: [
                              {
                                        key: "src",
                                        labelPt: "Source",
                                        labelEn: "Source"
                              },
                              {
                                        key: "dst",
                                        labelPt: "Destination",
                                        labelEn: "Destination"
                              },
                              {
                                        key: "proto",
                                        labelPt: "Proto",
                                        labelEn: "Proto",
                                        width: "80px"
                              },
                              {
                                        key: "bytes",
                                        labelPt: "Bytes",
                                        labelEn: "Bytes",
                                        width: "100px"
                              },
                              {
                                        key: "duration",
                                        labelPt: "Duração",
                                        labelEn: "Duration",
                                        width: "100px"
                              },
                              {
                                        key: "verdict",
                                        labelPt: "Veredicto",
                                        labelEn: "Verdict",
                                        width: "120px"
                              }
                    ],
                    pdfWidths: [
                              1.3,
                              1.3,
                              0.5,
                              0.7,
                              0.6,
                              0.7
                    ]
          },
          {
                    key: "iocs",
                    labelPt: "IOCs extraídos",
                    labelEn: "Extracted IOCs",
                    addLabelPt: "Adicionar IOC",
                    addLabelEn: "Add IOC",
                    columns: [
                              {
                                        key: "type",
                                        labelPt: "Tipo",
                                        labelEn: "Type",
                                        width: "100px"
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
                              }
                    ],
                    pdfWidths: [
                              0.6,
                              1.7,
                              2.4
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "caseId",
                              "captureSource",
                              "captureWindow",
                              "captureSize",
                              "tools"
                    ]
          },
          {
                    heading: "2. Findings",
                    bodyKey: "findings"
          },
          {
                    heading: "3. Suspicious conversations",
                    tableKey: "conversations"
          },
          {
                    heading: "4. Extracted IOCs",
                    tableKey: "iocs"
          },
          {
                    heading: "5. Conclusions",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
