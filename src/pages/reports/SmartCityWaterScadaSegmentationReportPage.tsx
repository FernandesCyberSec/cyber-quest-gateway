import SimpleReportPage from "./SimpleReportPage";

export default function SmartCityWaterScadaSegmentationReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "smartcity_water_scada_segmentation",
        titlePt: "Smart City — Segmentação SCADA / Águas (Purdue)",
        titleEn: "Smart City — Water/SCADA Segmentation (Purdue)",
        legalNotice: "ISA-95 / Purdue · IEC 62443-3-2 · NIS2 Setor Águas",
        pdfSubtitle: "Purdue zones and conduits review",
        accent: [37, 99, 235],
        orgKey: "operator", authorKey: "owner",
        fields: [
          { key: "operator", labelPt: "Entidade gestora", labelEn: "Water utility" },
          { key: "owner", labelPt: "Responsável OT", labelEn: "OT owner" },
          { key: "scope", labelPt: "Âmbito (ETAR/ETA, telegestão)", labelEn: "Scope (treatment, telemetry)", type: "textarea", full: true },
          { key: "zones", labelPt: "Zonas Purdue (0–5)", labelEn: "Purdue zones (0–5)", type: "textarea", full: true },
          { key: "conduits", labelPt: "Condutas autorizadas", labelEn: "Authorised conduits", type: "textarea", full: true },
          { key: "dmz", labelPt: "DMZ OT", labelEn: "OT DMZ", type: "textarea", full: true },
          { key: "firewall", labelPt: "Firewall industrial / data diode", labelEn: "Industrial firewall / data diode", type: "textarea", full: true },
          { key: "findings", labelPt: "Conclusões", labelEn: "Findings", type: "textarea", full: true, rows: 4 },
          { key: "actions", labelPt: "Plano de ação", labelEn: "Action plan", type: "textarea", full: true },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["operator", "owner"] },
          { heading: "2. Scope", fieldKeys: ["scope"] },
          { heading: "3. Purdue zones", fieldKeys: ["zones"] },
          { heading: "4. Conduits", fieldKeys: ["conduits"] },
          { heading: "5. OT DMZ", fieldKeys: ["dmz"] },
          { heading: "6. Industrial firewall / diode", fieldKeys: ["firewall"] },
          { heading: "7. Findings", fieldKeys: ["findings"] },
          { heading: "8. Action plan", fieldKeys: ["actions"] },
        ],
      }}
    />
  );
}
