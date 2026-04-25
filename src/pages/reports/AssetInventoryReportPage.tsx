import SimpleReportPage from "./SimpleReportPage";

export default function AssetInventoryReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "asset_inventory_report",
        titlePt: "Inventário de Ativos (Identify) — Relatório Trimestral",
        titleEn: "Asset Inventory (Identify) — Quarterly Report",
        legalNotice: "CIS Controls v8.1 #1+#2 · NIST CSF ID.AM · ISO 27001 A.5.9 / A.5.12",
        pdfSubtitle: "Quarterly Asset Inventory & Classification",
        accent: [22, 163, 74],
        orgKey: "organization", authorKey: "owner",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "owner", labelPt: "Responsável pelo inventário", labelEn: "Inventory owner", placeholder: "Ex: IT Asset Manager" },
          { key: "period", labelPt: "Trimestre", labelEn: "Quarter", placeholder: "Ex: Q1 2026" },
          { key: "discoveryTools", labelPt: "Ferramentas de descoberta usadas", labelEn: "Discovery tools used", placeholder: "Ex: Lansweeper, Nmap, Microsoft Defender, AWS Config, ServiceNow CMDB" },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4, placeholder: "Total de ativos, % com owner definido, ativos órfãos detetados, % cobertura EDR/SIEM, riscos." },
          { key: "classificationScheme", labelPt: "Esquema de classificação aplicado", labelEn: "Applied classification scheme", type: "textarea", full: true, placeholder: "Ex: 4 níveis (Público, Interno, Confidencial, Restrito) com regras de manuseamento e retenção." },
          { key: "gaps", labelPt: "Lacunas e ativos não-autorizados", labelEn: "Gaps and unauthorised assets", type: "textarea", full: true, placeholder: "Shadow IT, dispositivos pessoais, contas de serviço sem owner." },
          { key: "actions", labelPt: "Ações corretivas", labelEn: "Corrective actions", type: "textarea", full: true, placeholder: "Ação | Owner | Prazo." },
        ],
        tables: [
          {
            key: "hardware",
            labelPt: "Hardware (CIS 1)",
            labelEn: "Hardware (CIS 1)",
            addLabelPt: "Adicionar hardware",
            addLabelEn: "Add hardware",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "100px", placeholder: "HW-0001" },
              { key: "type", labelPt: "Tipo", labelEn: "Type", width: "120px", placeholder: "Servidor / PC / Mobile / IoT" },
              { key: "model", labelPt: "Modelo", labelEn: "Model", placeholder: "Dell R760" },
              { key: "owner", labelPt: "Owner", labelEn: "Owner", width: "120px", placeholder: "Pessoa/equipa" },
              { key: "criticality", labelPt: "Criticidade", labelEn: "Criticality", width: "100px", placeholder: "Alta/Média/Baixa" },
              { key: "location", labelPt: "Localização", labelEn: "Location", placeholder: "Datacenter LIS-DC1" },
            ],
            pdfWidths: [0.7, 0.8, 1.4, 0.8, 0.7, 1.2],
          },
          {
            key: "software",
            labelPt: "Software autorizado (CIS 2)",
            labelEn: "Authorised software (CIS 2)",
            addLabelPt: "Adicionar software",
            addLabelEn: "Add software",
            columns: [
              { key: "name", labelPt: "Nome", labelEn: "Name", placeholder: "Microsoft 365" },
              { key: "version", labelPt: "Versão", labelEn: "Version", width: "120px", placeholder: "2024 LTSC" },
              { key: "publisher", labelPt: "Editor", labelEn: "Publisher", placeholder: "Microsoft" },
              { key: "license", labelPt: "Licença", labelEn: "Licence", width: "120px", placeholder: "Volume / SaaS" },
              { key: "owner", labelPt: "Owner técnico", labelEn: "Technical owner", width: "120px", placeholder: "IT Apps Lead" },
              { key: "support", labelPt: "Estado de suporte", labelEn: "Support status", width: "120px", placeholder: "EOL / Mainstream / Extended" },
            ],
            pdfWidths: [1.4, 0.7, 1.0, 0.7, 0.8, 0.9],
          },
          {
            key: "data",
            labelPt: "Dados / repositórios (CIS 3)",
            labelEn: "Data / repositories (CIS 3)",
            addLabelPt: "Adicionar repositório",
            addLabelEn: "Add repository",
            columns: [
              { key: "system", labelPt: "Sistema/Repositório", labelEn: "System/Repository", placeholder: "ERP / CRM / Datalake" },
              { key: "classification", labelPt: "Classificação", labelEn: "Classification", width: "120px", placeholder: "Confidencial" },
              { key: "owner", labelPt: "Data owner", labelEn: "Data owner", width: "120px", placeholder: "Negócio" },
              { key: "regulation", labelPt: "Regulação aplicável", labelEn: "Applicable regulation", width: "150px", placeholder: "RGPD / NIS2 / PCI-DSS" },
              { key: "retention", labelPt: "Retenção", labelEn: "Retention", width: "120px", placeholder: "Ex: 5 anos após contrato" },
            ],
            pdfWidths: [1.6, 0.8, 0.8, 1.0, 0.8],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "owner", "period", "discoveryTools"] },
          { heading: "2. Executive summary", fieldKeys: ["summary"] },
          { heading: "3. Classification scheme", fieldKeys: ["classificationScheme"] },
          { heading: "4. Hardware inventory", tableKey: "hardware" },
          { heading: "5. Software inventory", tableKey: "software" },
          { heading: "6. Data repositories", tableKey: "data" },
          { heading: "7. Gaps and unauthorised assets", fieldKeys: ["gaps"] },
          { heading: "8. Corrective actions", fieldKeys: ["actions"] },
        ],
      }}
    />
  );
}
