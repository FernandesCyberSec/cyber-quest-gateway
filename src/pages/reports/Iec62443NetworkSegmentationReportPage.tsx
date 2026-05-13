import SimpleReportPage from "./SimpleReportPage";

export default function Iec62443NetworkSegmentationReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "iec62443_segmentation",
        titlePt: "IEC 62443 — Segmentação de Rede e Conduits",
        titleEn: "IEC 62443 — Network Segmentation & Conduits",
        legalNotice: "IEC 62443-3-2 · ISA-95 / Purdue",
        pdfSubtitle: "IEC 62443 — Network Segmentation & Conduits",
        accent: [251, 191, 36],
        orgKey: "organization", authorKey: "author",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "author", labelPt: "Autor / Avaliador", labelEn: "Author / Assessor" },
          { key: "scope", labelPt: "Âmbito", labelEn: "Scope", type: "textarea", full: true, rows: 3 },
          { key: "assessmentDate", labelPt: "Data", labelEn: "Date", type: "date" },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4 },
          { key: "findings", labelPt: "Achados / Observações", labelEn: "Findings / Observations", type: "textarea", full: true, rows: 4 },
          { key: "actions", labelPt: "Plano de ação", labelEn: "Action plan", type: "textarea", full: true, rows: 4 },
        ],
        tables: [
          {
            key: "items", labelPt: "Itens avaliados", labelEn: "Assessed items",
            addLabelPt: "Adicionar item", addLabelEn: "Add item",
            columns: [
              { key: "ref", labelPt: "Ref.", labelEn: "Ref.", width: "100px" },
              { key: "desc", labelPt: "Descrição", labelEn: "Description" },
              { key: "sl", labelPt: "SL", labelEn: "SL", width: "70px" },
              { key: "status", labelPt: "Estado", labelEn: "Status", width: "100px" },
              { key: "owner", labelPt: "Responsável", labelEn: "Owner", width: "120px" },
            ],
            pdfWidths: [0.5, 2.0, 0.4, 0.5, 0.7],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "author", "scope", "assessmentDate"] },
          { heading: "2. Executive summary", bodyKey: "summary" },
          { heading: "3. Assessed items", tableKey: "items" },
          { heading: "4. Findings", bodyKey: "findings" },
          { heading: "5. Action plan", bodyKey: "actions" },
        ],
      }}
    />
  );
}
