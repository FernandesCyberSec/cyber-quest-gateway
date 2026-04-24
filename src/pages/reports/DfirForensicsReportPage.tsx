import SimpleReportPage from "./SimpleReportPage";

export default function DfirForensicsReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "dfir_forensics",
        titlePt: "DFIR — Relatório Forense (Cadeia de Custódia)",
        titleEn: "DFIR — Forensic Report (Chain of Custody)",
        legalNotice: "ISO/IEC 27037:2012 · NIST SP 800-86 · RFC 3227 · CPP",
        pdfSubtitle: "Digital Forensics & Incident Response",
        accent: [124, 58, 237],
        orgKey: "organization", authorKey: "examiner",
        fields: [
          { key: "organization", labelPt: "Organização / cliente", labelEn: "Organization / client" },
          { key: "caseId", labelPt: "ID do caso", labelEn: "Case ID" },
          { key: "examiner", labelPt: "Perito forense", labelEn: "Forensic examiner" },
          { key: "incidentDate", labelPt: "Data do incidente", labelEn: "Incident date", type: "date" },
          { key: "objective", labelPt: "Objetivo da análise", labelEn: "Analysis objective", type: "textarea", full: true },
          { key: "tools", labelPt: "Ferramentas utilizadas", labelEn: "Tools used", type: "textarea", full: true, placeholder: "FTK Imager, Autopsy, Volatility, Wireshark..." },
          { key: "findings", labelPt: "Achados forenses", labelEn: "Forensic findings", type: "textarea", full: true, rows: 4 },
          { key: "conclusions", labelPt: "Conclusões", labelEn: "Conclusions", type: "textarea", full: true, rows: 3 },
        ],
        tables: [
          {
            key: "evidence",
            labelPt: "Evidências adquiridas",
            labelEn: "Acquired evidence",
            addLabelPt: "Adicionar evidência",
            addLabelEn: "Add evidence",
            columns: [
              { key: "id", labelPt: "ID", labelEn: "ID", width: "80px", placeholder: "EV-001" },
              { key: "description", labelPt: "Descrição", labelEn: "Description" },
              { key: "type", labelPt: "Tipo", labelEn: "Type", width: "120px", placeholder: "Disco/Memória/Rede" },
              { key: "hashAlg", labelPt: "Algoritmo", labelEn: "Algorithm", width: "100px", placeholder: "SHA-256" },
              { key: "hash", labelPt: "Hash", labelEn: "Hash" },
            ],
            pdfWidths: [0.5, 1.5, 0.7, 0.6, 2.2],
          },
          {
            key: "chain",
            labelPt: "Cadeia de custódia",
            labelEn: "Chain of custody",
            addLabelPt: "Adicionar registo",
            addLabelEn: "Add record",
            columns: [
              { key: "ts", labelPt: "Data/hora", labelEn: "Timestamp", width: "150px" },
              { key: "from", labelPt: "De", labelEn: "From", width: "150px" },
              { key: "to", labelPt: "Para", labelEn: "To", width: "150px" },
              { key: "action", labelPt: "Ação", labelEn: "Action" },
              { key: "signature", labelPt: "Assinatura", labelEn: "Signature", width: "150px" },
            ],
            pdfWidths: [0.9, 1, 1, 1.7, 0.9],
          },
          {
            key: "timeline",
            labelPt: "Linha temporal",
            labelEn: "Timeline",
            addLabelPt: "Adicionar evento",
            addLabelEn: "Add event",
            columns: [
              { key: "ts", labelPt: "UTC", labelEn: "UTC", width: "150px" },
              { key: "event", labelPt: "Evento", labelEn: "Event" },
              { key: "source", labelPt: "Fonte", labelEn: "Source", width: "180px" },
            ],
            pdfWidths: [1, 3, 1.2],
          },
        ],
        pdfSections: [
          { heading: "1. Case identification", fieldKeys: ["organization", "caseId", "examiner", "incidentDate"] },
          { heading: "2. Objective", bodyKey: "objective" },
          { heading: "3. Tools", bodyKey: "tools" },
          { heading: "4. Acquired evidence", tableKey: "evidence" },
          { heading: "5. Chain of custody", tableKey: "chain" },
          { heading: "6. Timeline", tableKey: "timeline" },
          { heading: "7. Findings", bodyKey: "findings" },
          { heading: "8. Conclusions", bodyKey: "conclusions" },
        ],
      }}
    />
  );
}
