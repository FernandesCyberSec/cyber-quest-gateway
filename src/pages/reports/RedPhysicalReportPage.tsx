import SimpleReportPage from "./SimpleReportPage";

export default function RedPhysicalReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "redteam_physical_social",
        titlePt: "Red Team — Física e Social (Engenharia Social)",
        titleEn: "Red Team — Physical & Social Engineering",
        legalNotice: "Lei 109/2009 · Cód. Penal art. 190 (devassa) · GDPR · TIBER-EU",
        pdfSubtitle: "Physical & Social Engineering Red Team",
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
                    labelPt: "Red Team Lead",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "client",
                    labelPt: "Cliente",
                    labelEn: "Client"
          },
          {
                    key: "engagementId",
                    labelPt: "ID engagement",
                    labelEn: "Engagement ID"
          },
          {
                    key: "authorizationRef",
                    labelPt: "Ref. autorização escrita (board + segurança física)",
                    labelEn: "Written authorization ref (board + physical security)",
                    full: true,
                    placeholder: "Cartão de autorização físico assinado, contactos 24/7 do white team"
          },
          {
                    key: "scope",
                    labelPt: "Localizações abrangidas",
                    labelEn: "Locations in scope",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "rules",
                    labelPt: "Regras de engagement",
                    labelEn: "Rules of engagement",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Janela horária, áreas off-limits (servidores live, ICS), ações proibidas (forçar, dano físico)."
          },
          {
                    key: "techniques",
                    labelPt: "Técnicas usadas",
                    labelEn: "Techniques used",
                    type: "textarea",
                    full: true,
                    rows: 4
          },
          {
                    key: "results",
                    labelPt: "Resultados",
                    labelEn: "Results",
                    type: "textarea",
                    full: true,
                    rows: 5,
                    placeholder: "Acessos obtidos (zonas, sistemas), badges clonados, USB inseridos e telemetria recebida."
          },
          {
                    key: "conclusions",
                    labelPt: "Hardening físico e formação anti-eng. social",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          }
],
        tables: [],
        pdfSections: [
          {
                    heading: "1. Engagement",
                    fieldKeys: [
                              "organization",
                              "author",
                              "client",
                              "engagementId",
                              "authorizationRef"
                    ]
          },
          {
                    heading: "2. Scope",
                    bodyKey: "scope"
          },
          {
                    heading: "3. Rules of engagement",
                    bodyKey: "rules"
          },
          {
                    heading: "4. Techniques",
                    bodyKey: "techniques"
          },
          {
                    heading: "5. Results",
                    bodyKey: "results"
          },
          {
                    heading: "6. Recommendations",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
