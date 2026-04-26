import SimpleReportPage from "./SimpleReportPage";

export default function ForensicsDiskReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "forensics_disk_image",
        titlePt: "Forense — Análise de Imagem de Disco",
        titleEn: "Forensics — Disk Image Analysis",
        legalNotice: "ISO/IEC 27037:2012 · NIST SP 800-86 · RFC 3227 · ACPO Guidelines",
        pdfSubtitle: "Disk Image Forensic Analysis",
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
                    labelPt: "Forensic examiner",
                    labelEn: "Author",
                    placeholder: "Nome, função e contacto do responsável pelo preenchimento"
          },
          {
                    key: "caseId",
                    labelPt: "Nº caso",
                    labelEn: "Case #"
          },
          {
                    key: "examinerLicense",
                    labelPt: "Licença/credenciais examinador",
                    labelEn: "Examiner license/credentials"
          },
          {
                    key: "evidenceId",
                    labelPt: "ID evidência",
                    labelEn: "Evidence ID"
          },
          {
                    key: "device",
                    labelPt: "Dispositivo",
                    labelEn: "Device",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Marca, modelo, S/N, capacidade, interface, sistema de ficheiros."
          },
          {
                    key: "acquisition",
                    labelPt: "Aquisição",
                    labelEn: "Acquisition",
                    type: "textarea",
                    full: true,
                    rows: 3,
                    placeholder: "Tool (FTK Imager/dd/Guymager), modo (live/dead), write-blocker usado, formato (E01/AFF4/raw)."
          },
          {
                    key: "hashAcquisition",
                    labelPt: "Hash aquisição (MD5/SHA-256)",
                    labelEn: "Acquisition hash (MD5/SHA-256)"
          },
          {
                    key: "hashVerification",
                    labelPt: "Hash verificação",
                    labelEn: "Verification hash"
          },
          {
                    key: "tools",
                    labelPt: "Ferramentas de análise",
                    labelEn: "Analysis tools",
                    type: "textarea",
                    full: true,
                    rows: 2,
                    placeholder: "Autopsy/X-Ways/EnCase/SleuthKit + plugins"
          },
          {
                    key: "findings",
                    labelPt: "Achados principais",
                    labelEn: "Main findings",
                    type: "textarea",
                    full: true,
                    rows: 5,
                    placeholder: "Artefactos relevantes: prefetch, registry, browser history, USB plug events, deleted files, MFT timeline."
          },
          {
                    key: "limitations",
                    labelPt: "Limitações da análise",
                    labelEn: "Analysis limitations",
                    type: "textarea",
                    full: true,
                    rows: 2
          },
          {
                    key: "conclusions",
                    labelPt: "Conclusões periciais",
                    labelEn: "Conclusions & recommendations",
                    type: "textarea",
                    full: true,
                    rows: 4,
                    placeholder: "Síntese das conclusões, prioridades e recomendações para a próxima iteração / próximo relatório."
          }
],
        tables: [
          {
                    key: "chain",
                    labelPt: "Cadeia de custódia",
                    labelEn: "Chain of custody",
                    addLabelPt: "Adicionar entrada",
                    addLabelEn: "Add entry",
                    columns: [
                              {
                                        key: "ts",
                                        labelPt: "Timestamp",
                                        labelEn: "Timestamp",
                                        width: "150px"
                              },
                              {
                                        key: "from",
                                        labelPt: "De",
                                        labelEn: "From"
                              },
                              {
                                        key: "to",
                                        labelPt: "Para",
                                        labelEn: "To"
                              },
                              {
                                        key: "purpose",
                                        labelPt: "Finalidade",
                                        labelEn: "Purpose"
                              },
                              {
                                        key: "signature",
                                        labelPt: "Assinatura",
                                        labelEn: "Signature"
                              }
                    ],
                    pdfWidths: [
                              1.1,
                              1,
                              1,
                              1.5,
                              0.9
                    ]
          },
          {
                    key: "artifacts",
                    labelPt: "Artefactos chave",
                    labelEn: "Key artifacts",
                    addLabelPt: "Adicionar artefacto",
                    addLabelEn: "Add artifact",
                    columns: [
                              {
                                        key: "type",
                                        labelPt: "Tipo",
                                        labelEn: "Type",
                                        width: "150px"
                              },
                              {
                                        key: "path",
                                        labelPt: "Caminho",
                                        labelEn: "Path"
                              },
                              {
                                        key: "ts",
                                        labelPt: "Timestamp",
                                        labelEn: "Timestamp",
                                        width: "150px"
                              },
                              {
                                        key: "interpretation",
                                        labelPt: "Interpretação",
                                        labelEn: "Interpretation"
                              }
                    ],
                    pdfWidths: [
                              1,
                              1.5,
                              1,
                              2
                    ]
          }
],
        pdfSections: [
          {
                    heading: "1. Identification",
                    fieldKeys: [
                              "organization",
                              "author",
                              "caseId",
                              "examinerLicense",
                              "evidenceId"
                    ]
          },
          {
                    heading: "2. Device",
                    bodyKey: "device"
          },
          {
                    heading: "3. Acquisition",
                    bodyKey: "acquisition"
          },
          {
                    heading: "4. Hashes",
                    fieldKeys: [
                              "hashAcquisition",
                              "hashVerification"
                    ]
          },
          {
                    heading: "5. Tools",
                    bodyKey: "tools"
          },
          {
                    heading: "6. Chain of custody",
                    tableKey: "chain"
          },
          {
                    heading: "7. Key artifacts",
                    tableKey: "artifacts"
          },
          {
                    heading: "8. Findings",
                    bodyKey: "findings"
          },
          {
                    heading: "9. Limitations",
                    bodyKey: "limitations"
          },
          {
                    heading: "10. Conclusions",
                    bodyKey: "conclusions"
          }
],
      }}
    />
  );
}
