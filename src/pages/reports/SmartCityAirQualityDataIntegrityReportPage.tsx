import SimpleReportPage from "./SimpleReportPage";

export default function SmartCityAirQualityDataIntegrityReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "smartcity_air_quality_data_integrity",
        titlePt: "Smart City — Integridade de Dados de Sensores Ambientais",
        titleEn: "Smart City — Environmental Sensor Data Integrity",
        legalNotice: "ETSI ISG CIM NGSI-LD · ISO 8000 (Data Quality) · ENISA",
        pdfSubtitle: "Environmental sensor data quality and integrity",
        accent: [16, 185, 129],
        orgKey: "organization", authorKey: "owner",
        fields: [
          { key: "organization", labelPt: "Entidade", labelEn: "Entity" },
          { key: "owner", labelPt: "Data steward", labelEn: "Data steward" },
          { key: "platform", labelPt: "Plataforma", labelEn: "Platform", placeholder: "FIWARE Orion-LD / Kafka" },
          { key: "sensors", labelPt: "Tipos de sensores", labelEn: "Sensor types", placeholder: "PM2.5, NO2, ruído, temperatura" },
          { key: "calibration", labelPt: "Calibração e drift", labelEn: "Calibration and drift", type: "textarea", full: true },
          { key: "signing", labelPt: "Assinatura / hash de payload", labelEn: "Payload signing / hashing", type: "textarea", full: true },
          { key: "dedup", labelPt: "Deduplicação e timestamping", labelEn: "Deduplication and timestamping", type: "textarea", full: true },
          { key: "ngsi", labelPt: "Conformidade NGSI-LD", labelEn: "NGSI-LD compliance", type: "textarea", full: true },
          { key: "findings", labelPt: "Conclusões", labelEn: "Findings", type: "textarea", full: true, rows: 4 },
          { key: "actions", labelPt: "Plano de ação", labelEn: "Action plan", type: "textarea", full: true },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "owner", "platform", "sensors"] },
          { heading: "2. Calibration", fieldKeys: ["calibration"] },
          { heading: "3. Signing", fieldKeys: ["signing"] },
          { heading: "4. Deduplication", fieldKeys: ["dedup"] },
          { heading: "5. NGSI-LD", fieldKeys: ["ngsi"] },
          { heading: "6. Findings", fieldKeys: ["findings"] },
          { heading: "7. Action plan", fieldKeys: ["actions"] },
        ],
      }}
    />
  );
}
