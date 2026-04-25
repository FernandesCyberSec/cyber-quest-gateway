import SimpleReportPage from "./SimpleReportPage";

export default function MemoryForensicsReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "memory_forensics_report",
        titlePt: "Forense de Memória (Volatility/Velociraptor)",
        titleEn: "Memory Forensics (Volatility/Velociraptor)",
        legalNotice: "NIST SP 800-86 · ISO/IEC 27037 · RFC 3227 · SANS FOR508",
        pdfSubtitle: "Memory Forensics Investigation Report",
        accent: [220, 38, 38],
        orgKey: "organization", authorKey: "examiner",
        fields: [
          { key: "organization", labelPt: "Organização cliente", labelEn: "Client organization" },
          { key: "examiner", labelPt: "Examinador forense", labelEn: "Forensic examiner", placeholder: "Nome, certificações (GCFA, GREM, etc.)" },
          { key: "caseId", labelPt: "ID do caso", labelEn: "Case ID", placeholder: "Ex: IR-2026-042" },
          { key: "incidentSummary", labelPt: "Sumário do incidente", labelEn: "Incident summary", type: "textarea", full: true, rows: 3, placeholder: "Contexto: alerta inicial, sistema comprometido, hipótese de trabalho." },
          { key: "system", labelPt: "Sistema analisado", labelEn: "Analysed system", placeholder: "Hostname, OS, papel (workstation/servidor)" },
          { key: "acquisitionTool", labelPt: "Ferramenta de aquisição", labelEn: "Acquisition tool", placeholder: "Ex: Magnet RAM Capture, FTK Imager, WinPmem" },
          { key: "acquisitionDate", labelPt: "Data/hora da aquisição (UTC)", labelEn: "Acquisition date/time (UTC)", placeholder: "AAAA-MM-DD HH:MM UTC" },
          { key: "imageHash", labelPt: "Hash do dump (SHA-256)", labelEn: "Dump hash (SHA-256)", placeholder: "64 caracteres hex" },
          { key: "chainOfCustody", labelPt: "Cadeia de custódia (resumo)", labelEn: "Chain of custody (summary)", type: "textarea", full: true, placeholder: "Quem recolheu, transportou, armazenou. Selos, timestamps, assinaturas." },
          { key: "tooling", labelPt: "Ferramentas de análise", labelEn: "Analysis tooling", placeholder: "Ex: Volatility 3.2, Velociraptor 0.7.1, YARA 4.5" },
          { key: "keyArtifacts", labelPt: "Artefactos-chave encontrados", labelEn: "Key artefacts found", type: "textarea", full: true, rows: 4, placeholder: "Processos suspeitos, conexões de rede, módulos injetados, hooks de API, handles abertos." },
          { key: "iocs", labelPt: "IOCs identificados", labelEn: "Identified IOCs", type: "textarea", full: true, placeholder: "Hashes, IPs, domínios, mutex, paths, chaves de registo." },
          { key: "timeline", labelPt: "Linha temporal forense", labelEn: "Forensic timeline", type: "textarea", full: true, rows: 4, placeholder: "Eventos chave por timestamp UTC com fonte/plugin." },
          { key: "conclusions", labelPt: "Conclusões", labelEn: "Conclusions", type: "textarea", full: true, placeholder: "Resposta às hipóteses; nível de confiança." },
          { key: "recommendations", labelPt: "Recomendações", labelEn: "Recommendations", type: "textarea", full: true, placeholder: "Contenção, erradicação, hardening, deteções a criar." },
        ],
        tables: [
          {
            key: "plugins",
            labelPt: "Plugins Volatility executados",
            labelEn: "Volatility plugins executed",
            addLabelPt: "Adicionar plugin",
            addLabelEn: "Add plugin",
            columns: [
              { key: "plugin", labelPt: "Plugin", labelEn: "Plugin", placeholder: "windows.pslist" },
              { key: "purpose", labelPt: "Objetivo", labelEn: "Purpose", placeholder: "Listar processos ativos" },
              { key: "findings", labelPt: "Achados relevantes", labelEn: "Relevant findings", placeholder: "PID 4892 sem parent legítimo" },
            ],
            pdfWidths: [1.0, 1.4, 2.0],
          },
        ],
        pdfSections: [
          { heading: "1. Case identification", fieldKeys: ["organization", "examiner", "caseId", "system"] },
          { heading: "2. Incident summary", fieldKeys: ["incidentSummary"] },
          { heading: "3. Acquisition", fieldKeys: ["acquisitionTool", "acquisitionDate", "imageHash"] },
          { heading: "4. Chain of custody", fieldKeys: ["chainOfCustody"] },
          { heading: "5. Analysis tooling and plugins", fieldKeys: ["tooling"] },
          { heading: "6. Plugin results", tableKey: "plugins" },
          { heading: "7. Key artefacts", fieldKeys: ["keyArtifacts"] },
          { heading: "8. Indicators of compromise", fieldKeys: ["iocs"] },
          { heading: "9. Forensic timeline", fieldKeys: ["timeline"] },
          { heading: "10. Conclusions", fieldKeys: ["conclusions"] },
          { heading: "11. Recommendations", fieldKeys: ["recommendations"] },
        ],
      }}
    />
  );
}
