import SimpleReportPage from "./SimpleReportPage";

export default function SmartCityEvChargingAuditReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "smartcity_ev_charging_audit",
        titlePt: "Smart City — Auditoria a Postos de Carregamento EV (OCPP)",
        titleEn: "Smart City — EV Charging Audit (OCPP)",
        legalNotice: "OCPP 2.0.1 Security · ISO 15118-2/-20 · ENISA EV Charging",
        pdfSubtitle: "EV charging infrastructure security audit",
        accent: [34, 197, 94],
        orgKey: "operator", authorKey: "auditor",
        fields: [
          { key: "operator", labelPt: "Operador (CPO)", labelEn: "Operator (CPO)" },
          { key: "auditor", labelPt: "Auditor", labelEn: "Auditor" },
          { key: "csms", labelPt: "CSMS", labelEn: "CSMS", placeholder: "Versão e fornecedor" },
          { key: "ocpp", labelPt: "Versão OCPP", labelEn: "OCPP version", placeholder: "1.6 / 2.0.1" },
          { key: "iso15118", labelPt: "ISO 15118 Plug&Charge", labelEn: "ISO 15118 Plug&Charge", type: "textarea", full: true },
          { key: "tls", labelPt: "TLS / certificados", labelEn: "TLS / certificates", type: "textarea", full: true },
          { key: "hardening", labelPt: "Hardening físico e firmware", labelEn: "Physical and firmware hardening", type: "textarea", full: true },
          { key: "findings", labelPt: "Conclusões", labelEn: "Findings", type: "textarea", full: true, rows: 4 },
          { key: "actions", labelPt: "Plano de ação", labelEn: "Action plan", type: "textarea", full: true },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["operator", "auditor", "csms", "ocpp"] },
          { heading: "2. ISO 15118", fieldKeys: ["iso15118"] },
          { heading: "3. TLS / certificates", fieldKeys: ["tls"] },
          { heading: "4. Hardening", fieldKeys: ["hardening"] },
          { heading: "5. Findings", fieldKeys: ["findings"] },
          { heading: "6. Action plan", fieldKeys: ["actions"] },
        ],
      }}
    />
  );
}
