import SimpleReportPage from "./SimpleReportPage";

export default function ItsmServiceCatalogueReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "itsm_service_catalogue",
        titlePt: "ITSM — Catálogo de Serviços",
        titleEn: "ITSM — Service Catalogue",
        legalNotice: "ISO/IEC 20000-1:2018 §8.2.4 · ITIL 5 — Service Catalogue Management",
        pdfSubtitle: "Service Catalogue (Business + Technical)",
        accent: [6, 182, 212],
        orgKey: "organization", authorKey: "author",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Ex: Acme Lda." },
          { key: "author", labelPt: "Service Owner / Catalogue Manager", labelEn: "Service owner / Catalogue manager", placeholder: "Nome, função, contacto" },
          { key: "version", labelPt: "Versão do catálogo", labelEn: "Catalogue version", placeholder: "Ex: v3.2 — abr/2026" },
          { key: "reportDate", labelPt: "Data", labelEn: "Date", type: "date" },
          { key: "scope", labelPt: "Âmbito do catálogo", labelEn: "Catalogue scope", type: "textarea", full: true, rows: 3, placeholder: "Que serviços estão incluídos: business-facing (vistos pelo cliente) e technical/supporting (internos)." },
          { key: "governance", labelPt: "Governance & revisão", labelEn: "Governance & review", type: "textarea", full: true, rows: 3, placeholder: "Quem aprova alterações ao catálogo, periodicidade de revisão, integração com CMDB e SLAs." },
        ],
        tables: [
          {
            key: "services", labelPt: "Serviços", labelEn: "Services",
            addLabelPt: "Adicionar serviço", addLabelEn: "Add service",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "70px", placeholder: "Ex: SVC-001" },
              { key: "name", labelPt: "Nome", labelEn: "Name", placeholder: "Ex: Email corporativo" },
              { key: "type", labelPt: "Tipo", labelEn: "Type", width: "110px", placeholder: "Business/Technical" },
              { key: "owner", labelPt: "Owner", labelEn: "Owner", width: "120px" },
              { key: "criticality", labelPt: "Criticidade", labelEn: "Criticality", width: "100px", placeholder: "Crítico/Alto/Médio/Baixo" },
              { key: "hours", labelPt: "Horas suportadas", labelEn: "Support hours", width: "120px", placeholder: "Ex: 24x7 ou 8x5" },
              { key: "sla", labelPt: "SLA", labelEn: "SLA", width: "120px", placeholder: "Ex: 99.9% / RTO 4h" },
            ],
            pdfWidths: [0.4, 1.2, 0.6, 0.7, 0.6, 0.7, 0.7],
          },
          {
            key: "requests", labelPt: "Service Request Catalogue (pedidos)", labelEn: "Service Request Catalogue",
            addLabelPt: "Adicionar pedido", addLabelEn: "Add request",
            columns: [
              { key: "name", labelPt: "Pedido", labelEn: "Request", placeholder: "Ex: Reset de password, novo portátil" },
              { key: "approval", labelPt: "Aprovação", labelEn: "Approval", placeholder: "Manager, automática, etc." },
              { key: "fulfillment", labelPt: "Entrega (target)", labelEn: "Fulfillment target", placeholder: "Ex: 4h úteis, 3 dias" },
            ],
            pdfWidths: [1.6, 1, 1],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "author", "version", "reportDate"] },
          { heading: "2. Scope", bodyKey: "scope" },
          { heading: "3. Services", tableKey: "services" },
          { heading: "4. Service Request Catalogue", tableKey: "requests" },
          { heading: "5. Governance & review", bodyKey: "governance" },
        ],
      }}
    />
  );
}
