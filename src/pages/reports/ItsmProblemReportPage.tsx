import SimpleReportPage from "./SimpleReportPage";

export default function ItsmProblemReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "itsm_problem_report",
        titlePt: "ITSM — Problem Management (RCA)",
        titleEn: "ITSM — Problem Management (RCA)",
        legalNotice: "ISO/IEC 20000-1:2018 §8.6.3 · ITIL 5 — Problem Management",
        pdfSubtitle: "ITIL/ISO 20000 Problem Record",
        accent: [124, 58, 237],
        orgKey: "organization", authorKey: "author",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization", placeholder: "Ex: Acme Lda." },
          { key: "author", labelPt: "Problem Manager", labelEn: "Problem manager", placeholder: "Nome, função e contacto" },
          { key: "problemId", labelPt: "ID do Problem", labelEn: "Problem ID", placeholder: "Ex: PRB-2026-000045" },
          { key: "reportDate", labelPt: "Data do registo", labelEn: "Report date", type: "date" },
          { key: "linkedIncidents", labelPt: "Incidentes associados", labelEn: "Linked incidents", placeholder: "Ex: INC-2026-000120, 000125, 000131 (3 ocorrências em 7 dias)" },
          { key: "service", labelPt: "Serviço/CI afetado", labelEn: "Affected service/CI", placeholder: "Ex: Portal de clientes — webserver-prod-02" },
          { key: "statement", labelPt: "Declaração do problema", labelEn: "Problem statement", type: "textarea", full: true, rows: 3, placeholder: "Frase clara: 'O Portal X fica inacessível 2-3 vezes por semana, durante 5-15 min, sem padrão claro.'" },
          { key: "rcaMethod", labelPt: "Método de RCA usado", labelEn: "RCA method", placeholder: "Ex: 5 Whys, Ishikawa (fishbone), Kepner-Tregoe, Fault Tree" },
          { key: "rcaAnalysis", labelPt: "Análise de causa-raiz", labelEn: "Root-cause analysis", type: "textarea", full: true, rows: 5, placeholder: "Aplica o método: factos observados, hipóteses testadas (e descartadas), evidências (logs, métricas), causa-raiz identificada e fatores contributivos." },
          { key: "workaround", labelPt: "Workaround / Known Error", labelEn: "Workaround / Known Error", type: "textarea", full: true, rows: 3, placeholder: "Solução temporária a aplicar enquanto a fix definitiva não está pronta. Documentar na KEDB." },
          { key: "permanentFix", labelPt: "Fix permanente proposta (RFC)", labelEn: "Proposed permanent fix (RFC)", type: "textarea", full: true, rows: 3, placeholder: "Alteração técnica/processual a submeter via Change. Estimativa de esforço, risco, janela." },
          { key: "preventive", labelPt: "Ações preventivas", labelEn: "Preventive actions", type: "textarea", full: true, rows: 3, placeholder: "Monitorização adicional, alertas, runbooks, formação, melhorias em design." },
          { key: "owner", labelPt: "Owner", labelEn: "Owner", placeholder: "Pessoa responsável pelo fecho do Problem" },
          { key: "targetClose", labelPt: "Data alvo de encerramento", labelEn: "Target close date", type: "date" },
        ],
        tables: [
          {
            key: "evidence", labelPt: "Evidências", labelEn: "Evidence",
            addLabelPt: "Adicionar evidência", addLabelEn: "Add evidence",
            columns: [
              { key: "source", labelPt: "Fonte", labelEn: "Source", placeholder: "Ex: Splunk dashboard, log /var/log/app.log" },
              { key: "obs", labelPt: "Observação", labelEn: "Observation", placeholder: "Pico de RAM 95% segundos antes da falha" },
            ],
            pdfWidths: [1, 2],
          },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["organization", "author", "problemId", "reportDate", "service", "linkedIncidents"] },
          { heading: "2. Problem statement", bodyKey: "statement" },
          { heading: "3. RCA", fieldKeys: ["rcaMethod"] },
          { heading: "4. RCA analysis", bodyKey: "rcaAnalysis" },
          { heading: "5. Evidence", tableKey: "evidence" },
          { heading: "6. Workaround / Known Error", bodyKey: "workaround" },
          { heading: "7. Permanent fix (RFC)", bodyKey: "permanentFix" },
          { heading: "8. Preventive actions", bodyKey: "preventive" },
          { heading: "9. Owner & target", fieldKeys: ["owner", "targetClose"] },
        ],
      }}
    />
  );
}
