import SimpleReportPage from "./SimpleReportPage";

export default function RgpdDpiaLiteReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "rgpd_dpia_lite",
        titlePt: "DPIA Light — Triagem de Risco RGPD",
        titleEn: "DPIA Light — GDPR Risk Triage",
        legalNotice: "RGPD Art. 35 · CNIL PIA Methodology · EDPB Guidelines 4/2019 · Lei 58/2019",
        pdfSubtitle: "GDPR DPIA Triage (CNIL/EDPB)",
        accent: [37, 99, 235],
        orgKey: "controller", authorKey: "dpo",
        fields: [
          { key: "controller", labelPt: "Responsável pelo tratamento", labelEn: "Data controller", placeholder: "Ex: Acme Lda. — NIPC 500000000, Lisboa" },
          { key: "dpo", labelPt: "Encarregado de Proteção de Dados (DPO)", labelEn: "Data Protection Officer (DPO)", placeholder: "Nome, contacto e email do DPO" },
          { key: "processName", labelPt: "Nome do tratamento", labelEn: "Processing name", placeholder: "Ex: Recrutamento online via portal de candidaturas" },
          { key: "assessmentDate", labelPt: "Data da triagem", labelEn: "Triage date", type: "date" },
          { key: "purpose", labelPt: "Finalidade resumida (1 linha)", labelEn: "Brief purpose (1 line)", full: true, placeholder: "Ex: Avaliar candidatos a emprego e gerir base de talentos." },
          { key: "q1_evaluation", labelPt: "1. Avaliação/scoring de pessoas? (sim/não + descrição)", labelEn: "1. Evaluation/scoring of people? (yes/no + description)", type: "textarea", full: true, placeholder: "Indica se há perfilamento, scoring ou previsão de comportamento. Ex: scoring de crédito, ranking automático de candidatos." },
          { key: "q2_automated", labelPt: "2. Decisão automatizada com efeito jurídico/significativo? (Art. 22.º)", labelEn: "2. Automated decision with legal/significant effect? (Art. 22)", type: "textarea", full: true, placeholder: "Ex: rejeição automática de candidaturas sem revisão humana." },
          { key: "q3_monitoring", labelPt: "3. Monitorização sistemática (vídeo, geolocalização, web)?", labelEn: "3. Systematic monitoring (CCTV, geolocation, web)?", type: "textarea", full: true, placeholder: "Indica âmbito, dispositivos, frequência e quem é monitorizado." },
          { key: "q4_sensitive", labelPt: "4. Dados sensíveis (Art. 9.º) ou criminais (Art. 10.º)?", labelEn: "4. Sensitive (Art. 9) or criminal (Art. 10) data?", type: "textarea", full: true, placeholder: "Saúde, biometria, opinião política, condenações, etc." },
          { key: "q5_largeScale", labelPt: "5. Tratamento em larga escala?", labelEn: "5. Large-scale processing?", type: "textarea", full: true, placeholder: "Estima volumes (n.º titulares), área geográfica, duração e variedade de dados." },
          { key: "q6_matching", labelPt: "6. Cruzamento/combinação de datasets?", labelEn: "6. Dataset matching/combining?", type: "textarea", full: true, placeholder: "Datasets de origens diferentes ou para finalidades distintas das originais." },
          { key: "q7_vulnerable", labelPt: "7. Titulares vulneráveis (menores, idosos, pacientes, trabalhadores)?", labelEn: "7. Vulnerable subjects (minors, elderly, patients, employees)?", type: "textarea", full: true, placeholder: "Identifica grupos e desequilíbrio de poder." },
          { key: "q8_innovative", labelPt: "8. Tecnologia inovadora (IA, IoT, biometria)?", labelEn: "8. Innovative technology (AI, IoT, biometrics)?", type: "textarea", full: true, placeholder: "Descreve a tecnologia, o que é novo no contexto e os riscos emergentes." },
          { key: "q9_blocking", labelPt: "9. Pode impedir o exercício de direitos ou acesso a serviços?", labelEn: "9. Could block rights or service access?", type: "textarea", full: true, placeholder: "Ex: scoring que bloqueia abertura de conta, contratação ou benefícios." },
          { key: "outcome", labelPt: "Resultado da triagem", labelEn: "Triage outcome", placeholder: "Ex: ≥2 critérios → DPIA completa obrigatória" },
          { key: "nextSteps", labelPt: "Próximos passos", labelEn: "Next steps", type: "textarea", full: true, placeholder: "Ex: agendar DPIA completa em 30 dias, envolver DPO+IT+Negócio, listar stakeholders." },
        ],
        pdfSections: [
          { heading: "1. Identification", fieldKeys: ["controller", "dpo", "processName", "assessmentDate"] },
          { heading: "2. Brief purpose", fieldKeys: ["purpose"] },
          { heading: "3. Nine triage criteria (CNIL/EDPB)", fieldKeys: ["q1_evaluation", "q2_automated", "q3_monitoring", "q4_sensitive", "q5_largeScale", "q6_matching", "q7_vulnerable", "q8_innovative", "q9_blocking"] },
          { heading: "4. Outcome and next steps", fieldKeys: ["outcome", "nextSteps"] },
        ],
      }}
    />
  );
}
