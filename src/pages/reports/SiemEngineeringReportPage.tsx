import SimpleReportPage from "./SimpleReportPage";

export default function SiemEngineeringReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "siem_engineering",
        titlePt: "SIEM Engineering — Implementação de Use Cases",
        titleEn: "SIEM Engineering — Use Case Implementation",
        legalNotice: "MITRE ATT&CK · Sigma Project · NIST SP 800-92",
        pdfSubtitle: "SIEM Engineering · Use Case Catalogue",
        accent: [37, 99, 235],
        orgKey: "organization", authorKey: "engineer",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "engineer", labelPt: "Engenheiro SIEM", labelEn: "SIEM engineer" },
          { key: "platform", labelPt: "Plataforma SIEM", labelEn: "SIEM platform", placeholder: "Splunk, Sentinel, QRadar, Elastic, Wazuh..." },
          { key: "reportDate", labelPt: "Data", labelEn: "Date", type: "date" },
          { key: "architecture", labelPt: "Arquitetura (sources, EPS, retenção)", labelEn: "Architecture (sources, EPS, retention)", type: "textarea", full: true, rows: 3 },
          { key: "coverage", labelPt: "Cobertura ATT&CK (resumo)", labelEn: "ATT&CK coverage (summary)", type: "textarea", full: true, rows: 3 },
          { key: "slas", labelPt: "SLAs operacionais (alert triage, MTTD)", labelEn: "Operational SLAs (alert triage, MTTD)", type: "textarea", full: true },
        ],
        tables: [
          {
            key: "sources",
            labelPt: "Fontes de dados",
            labelEn: "Data sources",
            addLabelPt: "Adicionar fonte",
            addLabelEn: "Add source",
            columns: [
              { key: "source", labelPt: "Fonte", labelEn: "Source", placeholder: "Windows Event, Firewall, EDR..." },
              { key: "method", labelPt: "Método", labelEn: "Method", width: "120px", placeholder: "Syslog/Agent/API" },
              { key: "parser", labelPt: "Parser", labelEn: "Parser", width: "140px" },
              { key: "eps", labelPt: "EPS", labelEn: "EPS", width: "80px" },
              { key: "retention", labelPt: "Retenção", labelEn: "Retention", width: "100px" },
            ],
            pdfWidths: [1.6, 0.7, 0.9, 0.4, 0.6],
          },
          {
            key: "rules",
            labelPt: "Regras / Use Cases",
            labelEn: "Rules / Use Cases",
            addLabelPt: "Adicionar regra",
            addLabelEn: "Add rule",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "80px", placeholder: "UC-001" },
              { key: "name", labelPt: "Nome", labelEn: "Name" },
              { key: "attack", labelPt: "ATT&CK", labelEn: "ATT&CK", width: "110px", placeholder: "T1059" },
              { key: "severity", labelPt: "Severidade", labelEn: "Severity", width: "100px" },
              { key: "fpRate", labelPt: "Taxa FP", labelEn: "FP rate", width: "90px" },
              { key: "owner", labelPt: "Owner", labelEn: "Owner", width: "120px" },
            ],
            pdfWidths: [0.5, 1.5, 0.7, 0.6, 0.5, 0.9],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "engineer", "platform", "reportDate"] },
          { heading: "2. Architecture", bodyKey: "architecture" },
          { heading: "3. Data sources", tableKey: "sources" },
          { heading: "4. Use cases / rules", tableKey: "rules" },
          { heading: "5. ATT&CK coverage", bodyKey: "coverage" },
          { heading: "6. SLAs", bodyKey: "slas" },
        ],
      }}
    />
  );
}
