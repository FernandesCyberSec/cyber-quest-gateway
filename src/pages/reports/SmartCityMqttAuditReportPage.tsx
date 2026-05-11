import SimpleReportPage from "./SimpleReportPage";

export default function SmartCityMqttAuditReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "smartcity_mqtt_audit",
        titlePt: "Smart City — Auditoria de Broker MQTT",
        titleEn: "Smart City — MQTT Broker Audit",
        legalNotice: "OASIS MQTT v5 · ENISA Good Practices for IoT · ISO 27001 A.8.20",
        pdfSubtitle: "MQTT broker security audit report",
        accent: [16, 185, 129],
        orgKey: "organization", authorKey: "auditor",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "auditor", labelPt: "Auditor", labelEn: "Auditor" },
          { key: "broker", labelPt: "Broker / versão", labelEn: "Broker / version", placeholder: "Mosquitto 2.0.18 / EMQX 5" },
          { key: "scope", labelPt: "Âmbito", labelEn: "Scope", type: "textarea", full: true },
          { key: "tls", labelPt: "TLS / mTLS", labelEn: "TLS / mTLS", type: "textarea", full: true, placeholder: "Versão, ciphers, CA, validação de certificado cliente" },
          { key: "acl", labelPt: "ACLs por tópico", labelEn: "Per-topic ACLs", type: "textarea", full: true },
          { key: "auth", labelPt: "Autenticação", labelEn: "Authentication", type: "textarea", full: true, placeholder: "Cert / JWT / username+password" },
          { key: "findings", labelPt: "Conclusões", labelEn: "Findings", type: "textarea", full: true, rows: 4 },
          { key: "actions", labelPt: "Plano de ação", labelEn: "Action plan", type: "textarea", full: true },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "auditor", "broker"] },
          { heading: "2. Scope", fieldKeys: ["scope"] },
          { heading: "3. TLS / mTLS", fieldKeys: ["tls"] },
          { heading: "4. ACLs", fieldKeys: ["acl"] },
          { heading: "5. Authentication", fieldKeys: ["auth"] },
          { heading: "6. Findings", fieldKeys: ["findings"] },
          { heading: "7. Action plan", fieldKeys: ["actions"] },
        ],
      }}
    />
  );
}
