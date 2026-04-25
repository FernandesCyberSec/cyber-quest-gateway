import SimpleReportPage from "./SimpleReportPage";

export default function DetectionCoverageReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "detection_coverage_report",
        titlePt: "Cobertura de Deteções — ATT&CK Navigator",
        titleEn: "Detection Coverage — ATT&CK Navigator",
        legalNotice: "MITRE ATT&CK Navigator · DeTT&CT · Sigma · ENISA Threat Landscape",
        pdfSubtitle: "ATT&CK Detection Coverage Report",
        accent: [14, 165, 233],
        orgKey: "organization", authorKey: "owner",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "owner", labelPt: "Responsável Detection Engineering", labelEn: "Detection Engineering owner", placeholder: "Nome e equipa" },
          { key: "period", labelPt: "Período", labelEn: "Period", placeholder: "Ex: T1 2026" },
          { key: "attackVersion", labelPt: "Versão ATT&CK utilizada", labelEn: "ATT&CK version used", placeholder: "Ex: v15.1 Enterprise" },
          { key: "logSources", labelPt: "Fontes de log inventariadas", labelEn: "Log sources inventoried", type: "textarea", full: true, placeholder: "EDR, AD, Proxy, Firewall, DNS, M365, Cloud, IDS, etc." },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4, placeholder: "% global de cobertura por tática, top-3 lacunas críticas, riscos para o negócio." },
          { key: "criticalGaps", labelPt: "Lacunas críticas", labelEn: "Critical gaps", type: "textarea", full: true, placeholder: "Técnicas não cobertas alinhadas com ameaças relevantes (ex: actor APT que visa o setor)." },
          { key: "newDetections", labelPt: "Plano de novas deteções", labelEn: "New detections plan", type: "textarea", full: true, placeholder: "Regras Sigma/EDR/SIEM a criar | Owner | Prazo." },
        ],
        tables: [
          {
            key: "tactics",
            labelPt: "Cobertura por tática ATT&CK",
            labelEn: "Coverage per ATT&CK tactic",
            addLabelPt: "Adicionar tática",
            addLabelEn: "Add tactic",
            columns: [
              { key: "tactic", labelPt: "Tática", labelEn: "Tactic", placeholder: "Initial Access" },
              { key: "techniques", labelPt: "Técnicas totais", labelEn: "Total techniques", width: "100px", placeholder: "10" },
              { key: "covered", labelPt: "Cobertas", labelEn: "Covered", width: "90px", placeholder: "7" },
              { key: "pct", labelPt: "%", labelEn: "%", width: "70px", placeholder: "70" },
              { key: "priority", labelPt: "Prioridade", labelEn: "Priority", width: "100px", placeholder: "Alta/Média/Baixa" },
              { key: "comments", labelPt: "Comentários", labelEn: "Comments", placeholder: "Maturidade e fontes em falta" },
            ],
            pdfWidths: [1.4, 0.6, 0.5, 0.4, 0.7, 1.8],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "owner", "period", "attackVersion"] },
          { heading: "2. Log sources", fieldKeys: ["logSources"] },
          { heading: "3. Executive summary", fieldKeys: ["summary"] },
          { heading: "4. Coverage per tactic", tableKey: "tactics" },
          { heading: "5. Critical gaps", fieldKeys: ["criticalGaps"] },
          { heading: "6. New detections plan", fieldKeys: ["newDetections"] },
        ],
      }}
    />
  );
}
