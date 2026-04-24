import SimpleReportPage from "./SimpleReportPage";

export default function Nis2BusinessContinuityReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nis2_business_continuity",
        titlePt: "NIS2 — Continuidade de Negócio e Gestão de Crises",
        titleEn: "NIS2 — Business Continuity & Crisis Management",
        legalNotice: "Diretiva (UE) 2022/2555 Art. 21(2)(c) · ISO 22301:2019",
        pdfSubtitle: "NIS2 Business Continuity & Crisis Management",
        accent: [220, 38, 38],
        orgKey: "entity", authorKey: "owner",
        fields: [
          { key: "entity", labelPt: "Entidade", labelEn: "Entity" },
          { key: "owner", labelPt: "Responsável BCM", labelEn: "BCM owner" },
          { key: "lastTest", labelPt: "Último teste", labelEn: "Last test", type: "date" },
          { key: "backupStrategy", labelPt: "Estratégia de backup (3-2-1)", labelEn: "Backup strategy (3-2-1)", type: "textarea", full: true },
          { key: "drProcedure", labelPt: "Procedimento de DR", labelEn: "DR procedure", type: "textarea", full: true },
          { key: "crisisTeam", labelPt: "Equipa de gestão de crises", labelEn: "Crisis management team", type: "textarea", full: true },
          { key: "communication", labelPt: "Plano de comunicação (interno e regulador)", labelEn: "Communication plan (internal and regulator)", type: "textarea", full: true },
        ],
        tables: [
          {
            key: "processes",
            labelPt: "Processos críticos & objetivos",
            labelEn: "Critical processes & objectives",
            addLabelPt: "Adicionar processo",
            addLabelEn: "Add process",
            columns: [
              { key: "process", labelPt: "Processo", labelEn: "Process" },
              { key: "rto", labelPt: "RTO", labelEn: "RTO", width: "100px" },
              { key: "rpo", labelPt: "RPO", labelEn: "RPO", width: "100px" },
              { key: "mtpd", labelPt: "MTPD", labelEn: "MTPD", width: "100px" },
              { key: "alternative", labelPt: "Alternativa", labelEn: "Workaround" },
            ],
            pdfWidths: [1.5, 0.6, 0.6, 0.6, 1.7],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["entity", "owner", "lastTest"] },
          { heading: "2. Backup strategy", bodyKey: "backupStrategy" },
          { heading: "3. DR procedure", bodyKey: "drProcedure" },
          { heading: "4. Crisis team & communication", fieldKeys: ["crisisTeam", "communication"] },
          { heading: "5. Critical processes", tableKey: "processes" },
        ],
      }}
    />
  );
}
