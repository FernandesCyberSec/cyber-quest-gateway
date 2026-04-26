import SimpleReportPage from "./SimpleReportPage";

export default function ForensicsMobileReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "forensics_mobile",
        titlePt: "Forense — Análise Forense de Telemóvel",
        titleEn: "Forensics — Mobile Device Forensics",
        legalNotice: "NIST SP 800-101r1 · ISO/IEC 27037:2012",
        pdfSubtitle: "Mobile Device Forensics",
        accent: [124, 58, 237],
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
                    labelPt: "Mobile forensic examiner",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "caseId",
                    labelPt: "Nº caso",
                    labelEn: "Case #"
          },
          {
                    key: "device",
                    labelPt: "Dispositivo",
                    labelEn: "Device",
                    placeholder: "Marca, modelo, IMEI, OS+versão"
          },
          {
                    key: "owner",
                    labelPt: "Proprietário/utilizador",
                    labelEn: "Owner/user"
          },
          {
                    key: "consent",
                    labelPt: "Base legal/consentimento",
                    labelEn: "Legal basis/consent",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Mandado, consentimento escrito, autorização do TIC. PT: art. 187 CPP."
          },
          {
                    key: "acqMethod",
                    labelPt: "Método de aquisição",
                    labelEn: "Acquisition method",
                    placeholder: "Lógica/file system/física/JTAG/chip-off"
          },
          {
                    key: "tool",
                    labelPt: "Ferramenta",
                    labelEn: "Tool",
                    placeholder: "Cellebrite UFED/Magnet AXIOM/Oxygen"
          },
          {
                    key: "hash",
                    labelPt: "Hash da extração",
                    labelEn: "Extraction hash"
          },
          {
                    key: "findings",
                    labelPt: "Achados",
                    labelEn: "Findings",
                    type: "textarea",
                    full: true,
                    rows: 5,
                    placeholder: "SMS, contactos, chamadas, apps de mensagens (Signal/WhatsApp/Telegram), localização, fotos, navegação."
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
        tables: [],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "caseId",
                              "device",
                              "owner"
                    ]
          },
          {
                    heading: "2. Legal basis",
                    bodyKey: "consent"
          },
          {
                    heading: "3. Acquisition",
                    fieldKeys: [
                              "acqMethod",
                              "tool",
                              "hash"
                    ]
          },
          {
                    heading: "4. Findings",
                    bodyKey: "findings"
          },
          {
                    heading: "5. Conclusions",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
