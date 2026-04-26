import SimpleReportPage from "./SimpleReportPage";

export default function Nis2RegistrationReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "nis2_register_essential_entities",
        titlePt: "NIS2 — Registo da Entidade junto da Autoridade Competente",
        titleEn: "NIS2 — Entity Registration with Competent Authority",
        legalNotice: "Diretiva (UE) 2022/2555 Art. 27 · DL 65/2021 · CNCS",
        pdfSubtitle: "NIS2 Entity Registration Dossier",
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
                    labelPt: "Representante legal/CISO",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "legal_name",
                    labelPt: "Designação legal completa",
                    labelEn: "Full legal name",
                    placeholder: "Inclui sigla, NIPC, sede social"
          },
          {
                    key: "country",
                    labelPt: "Estado-Membro principal",
                    labelEn: "Main Member State",
                    placeholder: "Onde tem o estabelecimento principal"
          },
          {
                    key: "sector",
                    labelPt: "Setor (Anexo I/II)",
                    labelEn: "Sector (Annex I/II)",
                    placeholder: "Ex: Energia (eletricidade), Transportes (aéreo), Saúde"
          },
          {
                    key: "subSector",
                    labelPt: "Subsetor / atividade",
                    labelEn: "Sub-sector / activity",
                    placeholder: "Detalhe técnico"
          },
          {
                    key: "classification",
                    labelPt: "Classificação",
                    labelEn: "Classification",
                    placeholder: "Essencial / Importante"
          },
          {
                    key: "primaryContact",
                    labelPt: "Contacto principal (24/7)",
                    labelEn: "Primary 24/7 contact",
                    placeholder: "Nome, telefone, email"
          },
          {
                    key: "secondaryContact",
                    labelPt: "Contacto suplente (24/7)",
                    labelEn: "Backup 24/7 contact",
                    placeholder: "Nome, telefone, email"
          },
          {
                    key: "incidentNotificationContact",
                    labelPt: "Contacto para notificação de incidentes",
                    labelEn: "Incident notification contact"
          },
          {
                    key: "memberStates",
                    labelPt: "Outros EM onde fornece serviço",
                    labelEn: "Other MS where it provides service",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Lista de EM se aplicável (Art. 26)"
          },
          {
                    key: "ipRanges",
                    labelPt: "Intervalos de IP públicos",
                    labelEn: "Public IP ranges",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Ex: 198.51.100.0/24 (production), 203.0.113.0/24 (DR)"
          },
          {
                    key: "domains",
                    labelPt: "Domínios DNS principais",
                    labelEn: "Main DNS domains",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Ex: acme.pt, api.acme.pt"
          },
          {
                    key: "notes",
                    labelPt: "Notas adicionais",
                    labelEn: "Additional notes",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Quaisquer alterações relevantes (fusões, mudanças de scope)"
          }
],
        tables: [],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "legal_name",
                              "country",
                              "author"
                    ]
          },
          {
                    heading: "2. Sector classification",
                    fieldKeys: [
                              "sector",
                              "subSector",
                              "classification"
                    ]
          },
          {
                    heading: "3. Contacts (24/7)",
                    fieldKeys: [
                              "primaryContact",
                              "secondaryContact",
                              "incidentNotificationContact"
                    ]
          },
          {
                    heading: "4. Cross-border presence",
                    bodyKey: "memberStates"
          },
          {
                    heading: "5. Network identifiers",
                    fieldKeys: [
                              "ipRanges",
                              "domains"
                    ]
          },
          {
                    heading: "6. Additional notes",
                    bodyKey: "notes"
          }
],
      }}
    />
  );
}
