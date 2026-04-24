import SimpleReportPage from "./SimpleReportPage";

export default function Nis2SupplyChainReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nis2_supply_chain",
        titlePt: "NIS2 — Segurança da Cadeia de Fornecimento",
        titleEn: "NIS2 — Supply Chain Security",
        legalNotice: "Diretiva (UE) 2022/2555 Art. 21(2)(d) · ENISA Supply Chain Guidelines",
        pdfSubtitle: "NIS2 Supply Chain Risk Management",
        accent: [220, 38, 38],
        orgKey: "entity", authorKey: "responsible",
        fields: [
          { key: "entity", labelPt: "Entidade", labelEn: "Entity" },
          { key: "responsible", labelPt: "Responsável (CISO/Compras)", labelEn: "Responsible (CISO/Procurement)" },
          { key: "reviewDate", labelPt: "Data de revisão", labelEn: "Review date", type: "date" },
          { key: "policy", labelPt: "Política de gestão de fornecedores", labelEn: "Supplier management policy", type: "textarea", full: true },
          { key: "ddProcess", labelPt: "Processo de due diligence", labelEn: "Due diligence process", type: "textarea", full: true },
          { key: "actions", labelPt: "Plano de ação", labelEn: "Action plan", type: "textarea", full: true, rows: 4 },
        ],
        tables: [
          {
            key: "suppliers",
            labelPt: "Inventário de fornecedores críticos",
            labelEn: "Critical supplier inventory",
            addLabelPt: "Adicionar fornecedor",
            addLabelEn: "Add supplier",
            columns: [
              { key: "name", labelPt: "Fornecedor", labelEn: "Supplier" },
              { key: "service", labelPt: "Serviço", labelEn: "Service" },
              { key: "criticality", labelPt: "Criticidade", labelEn: "Criticality", width: "110px", placeholder: "Alta/Média/Baixa" },
              { key: "data", labelPt: "Dados acedidos", labelEn: "Data accessed" },
              { key: "certs", labelPt: "Certificações", labelEn: "Certifications", placeholder: "ISO 27001, SOC 2" },
              { key: "review", labelPt: "Última revisão", labelEn: "Last review", width: "110px" },
            ],
            pdfWidths: [1.2, 1.2, 0.7, 1.2, 1.2, 0.7],
          },
        ],
        pdfSections: [
          { heading: "1. Entity & responsibility", fieldKeys: ["entity", "responsible", "reviewDate"] },
          { heading: "2. Supplier management policy", bodyKey: "policy" },
          { heading: "3. Due diligence process", bodyKey: "ddProcess" },
          { heading: "4. Critical supplier inventory", tableKey: "suppliers" },
          { heading: "5. Action plan", bodyKey: "actions" },
        ],
      }}
    />
  );
}
