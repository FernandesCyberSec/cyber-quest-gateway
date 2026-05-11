import SimpleReportPage from "./SimpleReportPage";

export default function SmartCityLorawanKeysReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "smartcity_lorawan_keys",
        titlePt: "Smart City — Revisão de Chaves LoRaWAN",
        titleEn: "Smart City — LoRaWAN Key Management Review",
        legalNotice: "LoRa Alliance TS001-1.1 · ENISA LPWAN Threat Landscape",
        pdfSubtitle: "LoRaWAN key lifecycle review",
        accent: [217, 119, 6],
        orgKey: "organization", authorKey: "reviewer",
        fields: [
          { key: "organization", labelPt: "Operador", labelEn: "Operator" },
          { key: "reviewer", labelPt: "Revisor", labelEn: "Reviewer" },
          { key: "ns", labelPt: "Network Server", labelEn: "Network Server", placeholder: "ChirpStack 4 / TTN" },
          { key: "joinMode", labelPt: "Modo de Join", labelEn: "Join mode", placeholder: "OTAA / ABP" },
          { key: "rotation", labelPt: "Política de rotação AppKey/NwkKey", labelEn: "AppKey/NwkKey rotation policy", type: "textarea", full: true },
          { key: "joinServer", labelPt: "Join Server", labelEn: "Join Server", type: "textarea", full: true },
          { key: "frameCounters", labelPt: "Validação de frame counters", labelEn: "Frame counter validation", type: "textarea", full: true },
          { key: "findings", labelPt: "Conclusões", labelEn: "Findings", type: "textarea", full: true, rows: 4 },
          { key: "actions", labelPt: "Plano de ação", labelEn: "Action plan", type: "textarea", full: true },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "reviewer", "ns", "joinMode"] },
          { heading: "2. Key rotation", fieldKeys: ["rotation"] },
          { heading: "3. Join Server", fieldKeys: ["joinServer"] },
          { heading: "4. Frame counters", fieldKeys: ["frameCounters"] },
          { heading: "5. Findings", fieldKeys: ["findings"] },
          { heading: "6. Action plan", fieldKeys: ["actions"] },
        ],
      }}
    />
  );
}
