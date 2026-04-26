import SimpleReportPage from "./SimpleReportPage";

export default function IrInsiderReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "ir_insider_threat",
        titlePt: "Resposta a Incidente — Insider Threat",
        titleEn: "Incident Response — Insider Threat",
        legalNotice: "CERT Insider Threat Guide (CMU) · NIST SP 800-53 PM-12 · CCT/CT (PT)",
        pdfSubtitle: "Insider Threat Investigation",
        accent: [220, 38, 38],
        orgKey: "organization",
        authorKey: "author",
        fields: [
          {
                    key: "organization",
                    labelPt: "Organização",
                    labelEn: "Organization",
                    placeholder: "Ex: Acme Lda. — NIPC 500000000, Lisboa"
          },
          {
                    key: "author",
                    labelPt: "IR + HR + Legal",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "incidentId",
                    labelPt: "ID incidente",
                    labelEn: "Incident ID"
          },
          {
                    key: "type",
                    labelPt: "Tipo",
                    labelEn: "Type",
                    placeholder: "Malicious / Negligent / Compromised"
          },
          {
                    key: "subjectRole",
                    labelPt: "Papel do indivíduo",
                    labelEn: "Subject role",
                    placeholder: "Função, antiguidade, acessos privilegiados"
          },
          {
                    key: "indicators",
                    labelPt: "Indicadores que despoletaram a investigação",
                    labelEn: "Triggering indicators",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Anomalia em UEBA, denúncia, auditoria, DLP alert, padrão de saída."
          },
          {
                    key: "scope",
                    labelPt: "Âmbito da investigação",
                    labelEn: "Investigation scope",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Sistemas/dados acedidos, período, métodos usados (USB, cloud upload, print)."
          },
          {
                    key: "evidenceProcedures",
                    labelPt: "Procedimentos de prova",
                    labelEn: "Evidence procedures",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Cadeia de custódia, hashes, peritagem informática, conformidade laboral PT (DL 53/2014, Cód. Trabalho)."
          },
          {
                    key: "legalCoordination",
                    labelPt: "Coordenação Legal/RH",
                    labelEn: "Legal/HR coordination",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Acompanhamento jurídico (privacidade do trabalhador, proporcionalidade), RH, comunicação, decisão disciplinar."
          },
          {
                    key: "containment",
                    labelPt: "Contenção",
                    labelEn: "Containment",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Suspensão de acessos, recolha de equipamento, monitorização adicional. Necessidade de ordem judicial?"
          },
          {
                    key: "conclusions",
                    labelPt: "Conclusões e recomendações",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          }
],
        tables: [
          {
                    key: "actions",
                    labelPt: "Ações observadas",
                    labelEn: "Observed actions",
                    addLabelPt: "Adicionar ação",
                    addLabelEn: "Add action",
                    columns: [
                              {
                                        key: "ts",
                                        labelPt: "Timestamp",
                                        labelEn: "Timestamp",
                                        width: "150px"
                              },
                              {
                                        key: "system",
                                        labelPt: "Sistema",
                                        labelEn: "System"
                              },
                              {
                                        key: "action",
                                        labelPt: "Ação",
                                        labelEn: "Action"
                              },
                              {
                                        key: "evidence",
                                        labelPt: "Evidência",
                                        labelEn: "Evidence"
                              }
                    ],
                    pdfWidths: [
                              1.2,
                              1,
                              2,
                              1.3
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "incidentId",
                              "type",
                              "subjectRole"
                    ]
          },
          {
                    heading: "2. Triggers",
                    bodyKey: "indicators"
          },
          {
                    heading: "3. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "4. Observed actions",
                    tableKey: "actions"
          },
          {
                    heading: "5. Evidence procedures",
                    bodyKey: "evidenceProcedures"
          },
          {
                    heading: "6. Legal/HR coordination",
                    bodyKey: "legalCoordination"
          },
          {
                    heading: "7. Containment",
                    bodyKey: "containment"
          },
          {
                    heading: "8. Conclusions",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
