import SimpleReportPage from "./SimpleReportPage";

export default function VmExternalScanReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "vm_scan_report_external",
        titlePt: "Relatório de Scan Externo (ASM / Internet-facing)",
        titleEn: "External Scan Report (ASM / Internet-facing)",
        legalNotice: "OWASP ASM · NIST SP 800-115 · CIS Benchmark Network",
        pdfSubtitle: "External Attack Surface Scan",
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
                    labelPt: "VM Engineer",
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
                    key: "scanWindow",
                    labelPt: "Janela do scan",
                    labelEn: "Scan window",
                    placeholder: "Início/fim em UTC"
          },
          {
                    key: "scope",
                    labelPt: "Âmbito (CIDR, domínios, ASN)",
                    labelEn: "Scope (CIDR, domains, ASN)",
                    type: "textarea",
                    full: true,
                    rows: 3
          },
          {
                    key: "method",
                    labelPt: "Método",
                    labelEn: "Method",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Discovery (Shodan/Censys/Amass) + scanner (Nessus/Qualys) + análise SSL/TLS."
          },
          {
                    key: "summary",
                    labelPt: "Sumário",
                    labelEn: "Summary",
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
                    key: "exposed",
                    labelPt: "Serviços expostos",
                    labelEn: "Exposed services",
                    addLabelPt: "Adicionar serviço",
                    addLabelEn: "Add service",
                    columns: [
                              {
                                        key: "host",
                                        labelPt: "Host/IP",
                                        labelEn: "Host/IP"
                              },
                              {
                                        key: "port",
                                        labelPt: "Porta",
                                        labelEn: "Port",
                                        width: "70px"
                              },
                              {
                                        key: "service",
                                        labelPt: "Serviço",
                                        labelEn: "Service"
                              },
                              {
                                        key: "version",
                                        labelPt: "Versão",
                                        labelEn: "Version"
                              },
                              {
                                        key: "issue",
                                        labelPt: "Issue",
                                        labelEn: "Issue"
                              },
                              {
                                        key: "severity",
                                        labelPt: "Sev.",
                                        labelEn: "Sev.",
                                        width: "80px"
                              }
                    ],
                    pdfWidths: [
                              1.2,
                              0.4,
                              0.9,
                              0.9,
                              1.6,
                              0.4
                    ]
          },
          {
                    key: "tls",
                    labelPt: "Certificados/TLS",
                    labelEn: "Certificates/TLS",
                    addLabelPt: "Adicionar host",
                    addLabelEn: "Add host",
                    columns: [
                              {
                                        key: "host",
                                        labelPt: "Host",
                                        labelEn: "Host"
                              },
                              {
                                        key: "issuer",
                                        labelPt: "Emissor",
                                        labelEn: "Issuer"
                              },
                              {
                                        key: "expires",
                                        labelPt: "Expira",
                                        labelEn: "Expires",
                                        width: "120px"
                              },
                              {
                                        key: "grade",
                                        labelPt: "Grade SSLLabs",
                                        labelEn: "SSL Labs grade",
                                        width: "120px"
                              },
                              {
                                        key: "issues",
                                        labelPt: "Issues",
                                        labelEn: "Issues"
                              }
                    ],
                    pdfWidths: [
                              1.4,
                              1.2,
                              0.7,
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
                              "scanWindow"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Method",
                    bodyKey: "method"
          },
          {
                    heading: "4. Summary",
                    bodyKey: "summary"
          },
          {
                    heading: "5. Exposed services",
                    tableKey: "exposed"
          },
          {
                    heading: "6. Certificates/TLS",
                    tableKey: "tls"
          },
          {
                    heading: "7. Conclusions",
                    bodyKey: "conclusions"
          },
          {
                    heading: "8. Next review",
                    fieldKeys: [
                              "nextReview"
                    ]
          }
],
      }}
    />
  );
}
