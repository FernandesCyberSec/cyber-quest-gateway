import SimpleReportPage from "./SimpleReportPage";

export default function VmProgramReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "vm_program_kpis",
        titlePt: "Programa de Gestão de Vulnerabilidades — KPIs",
        titleEn: "Vulnerability Management Program — KPIs",
        legalNotice: "NIST SP 800-40r4 · ISO 27001 A.8.8 · CIS Control 7",
        pdfSubtitle: "Vulnerability Management Program KPIs",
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
                    labelPt: "VM Lead",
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
                    labelPt: "Âmbito (assets cobertos)",
                    labelEn: "Scope (assets covered)",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "tools",
                    labelPt: "Ferramentas",
                    labelEn: "Tools",
                    placeholder: "Tenable Nessus / Qualys / Rapid7 / OpenVAS — versões e cadência"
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
                    key: "kpis",
                    labelPt: "KPIs do programa",
                    labelEn: "Program KPIs",
                    addLabelPt: "Adicionar KPI",
                    addLabelEn: "Add KPI",
                    columns: [
                              {
                                        key: "kpi",
                                        labelPt: "KPI",
                                        labelEn: "KPI",
                                        placeholder: "Cobertura scan, MTTR crítica, %SLA, backlog crítico"
                              },
                              {
                                        key: "target",
                                        labelPt: "Alvo",
                                        labelEn: "Target",
                                        width: "100px"
                              },
                              {
                                        key: "current",
                                        labelPt: "Atual",
                                        labelEn: "Current",
                                        width: "100px"
                              },
                              {
                                        key: "previous",
                                        labelPt: "Anterior",
                                        labelEn: "Previous",
                                        width: "100px"
                              },
                              {
                                        key: "trend",
                                        labelPt: "Tendência",
                                        labelEn: "Trend",
                                        width: "100px"
                              }
                    ],
                    pdfWidths: [
                              2.2,
                              0.8,
                              0.8,
                              0.8,
                              0.8
                    ]
          },
          {
                    key: "criticals",
                    labelPt: "Vulnerabilidades críticas (top 10)",
                    labelEn: "Critical vulnerabilities (top 10)",
                    addLabelPt: "Adicionar CVE",
                    addLabelEn: "Add CVE",
                    columns: [
                              {
                                        key: "cve",
                                        labelPt: "CVE",
                                        labelEn: "CVE",
                                        width: "150px"
                              },
                              {
                                        key: "cvss",
                                        labelPt: "CVSS",
                                        labelEn: "CVSS",
                                        width: "70px"
                              },
                              {
                                        key: "epss",
                                        labelPt: "EPSS",
                                        labelEn: "EPSS",
                                        width: "70px",
                                        placeholder: "0-1"
                              },
                              {
                                        key: "kev",
                                        labelPt: "KEV?",
                                        labelEn: "KEV?",
                                        width: "70px"
                              },
                              {
                                        key: "asset",
                                        labelPt: "Ativo",
                                        labelEn: "Asset"
                              },
                              {
                                        key: "ageDays",
                                        labelPt: "Idade (d)",
                                        labelEn: "Age (d)",
                                        width: "80px"
                              },
                              {
                                        key: "owner",
                                        labelPt: "Owner",
                                        labelEn: "Owner",
                                        width: "120px"
                              }
                    ],
                    pdfWidths: [
                              0.8,
                              0.4,
                              0.4,
                              0.4,
                              1.6,
                              0.5,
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
                              "reportDate"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Tools",
                    fieldKeys: [
                              "tools"
                    ]
          },
          {
                    heading: "4. KPIs",
                    tableKey: "kpis"
          },
          {
                    heading: "5. Critical vulnerabilities",
                    tableKey: "criticals"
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
