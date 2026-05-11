import SimpleReportPage from "./SimpleReportPage";

export default function SmartCityIotInventoryReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "smartcity_iot_inventory",
        titlePt: "Smart City — Inventário de Dispositivos IoT/OT",
        titleEn: "Smart City — IoT/OT Device Inventory",
        legalNotice: "IEC 62443-2-1 · ENISA Smart Cities · ISO 27001 A.5.9",
        pdfSubtitle: "Urban IoT/OT asset inventory and classification",
        accent: [14, 165, 233],
        orgKey: "organization", authorKey: "owner",
        fields: [
          { key: "organization", labelPt: "Município / Operador", labelEn: "Municipality / Operator" },
          { key: "owner", labelPt: "Responsável técnico", labelEn: "Technical owner" },
          { key: "period", labelPt: "Período", labelEn: "Period", placeholder: "Ex: T2 2026" },
          { key: "discoveryTools", labelPt: "Ferramentas de descoberta", labelEn: "Discovery tools", placeholder: "Shodan, Censys, Nmap NSE, Zeek" },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4 },
          { key: "gaps", labelPt: "Dispositivos não autorizados / shadow IoT", labelEn: "Unauthorised / shadow IoT devices", type: "textarea", full: true },
          { key: "actions", labelPt: "Ações corretivas", labelEn: "Corrective actions", type: "textarea", full: true },
        ],
        tables: [
          {
            key: "devices",
            labelPt: "Dispositivos", labelEn: "Devices",
            addLabelPt: "Adicionar dispositivo", addLabelEn: "Add device",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "100px" },
              { key: "type", labelPt: "Tipo", labelEn: "Type", width: "140px", placeholder: "PLC / Câmara / Sensor / Gateway" },
              { key: "vendor", labelPt: "Fabricante/Modelo", labelEn: "Vendor/Model" },
              { key: "protocol", labelPt: "Protocolo", labelEn: "Protocol", width: "120px", placeholder: "Modbus / MQTT / LoRaWAN" },
              { key: "location", labelPt: "Localização", labelEn: "Location" },
              { key: "criticality", labelPt: "Criticidade", labelEn: "Criticality", width: "100px" },
            ],
            pdfWidths: [0.6, 1.0, 1.4, 0.9, 1.2, 0.7],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "owner", "period", "discoveryTools"] },
          { heading: "2. Executive summary", fieldKeys: ["summary"] },
          { heading: "3. Devices", tableKey: "devices" },
          { heading: "4. Unauthorised / shadow IoT", fieldKeys: ["gaps"] },
          { heading: "5. Corrective actions", fieldKeys: ["actions"] },
        ],
      }}
    />
  );
}
