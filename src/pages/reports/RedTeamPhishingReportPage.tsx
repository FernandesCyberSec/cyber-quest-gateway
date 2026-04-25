import SimpleReportPage from "./SimpleReportPage";

export default function RedTeamPhishingReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "red_team_phishing_campaign",
        titlePt: "Red Team — Campanha de Phishing Autorizada",
        titleEn: "Red Team — Authorized Phishing Campaign",
        legalNotice: "Lei 109/2009 (autorização escrita) · ENISA Phishing GP · NIST SP 800-50 · ISO 27001 A.6.3",
        pdfSubtitle: "Authorised Phishing Simulation Report",
        accent: [225, 29, 72],
        orgKey: "client", authorKey: "operator",
        fields: [
          { key: "client", labelPt: "Cliente / organização", labelEn: "Client / organization" },
          { key: "operator", labelPt: "Operador (Red Team)", labelEn: "Operator (Red Team)", placeholder: "Nome e equipa" },
          { key: "campaignWindow", labelPt: "Janela da campanha", labelEn: "Campaign window", placeholder: "Ex: 02-09 Maio 2026" },
          { key: "authorization", labelPt: "Autorização (RH+Legal+IT)", labelEn: "Authorization (HR+Legal+IT)", type: "textarea", full: true, placeholder: "Refª SoW assinado, aprovações de RH, Legal e IT (datas e responsáveis). Sem autorização escrita NÃO se pode executar." },
          { key: "ethicsNote", labelPt: "Notas éticas e de comunicação", labelEn: "Ethical and communication notes", type: "textarea", full: true, placeholder: "Sem nomeação pública, sem penalização, formação obrigatória pós-campanha, canal de denúncia anónimo." },
          { key: "pretext", labelPt: "Pretexto utilizado", labelEn: "Pretext used", type: "textarea", full: true, placeholder: "Ex: comunicação interna sobre subsídio de férias, requer login Microsoft." },
          { key: "channels", labelPt: "Canais", labelEn: "Channels", placeholder: "Email, SMS (smishing), voz (vishing), Teams/Slack" },
          { key: "infrastructure", labelPt: "Infraestrutura usada", labelEn: "Infrastructure used", placeholder: "Domínios, GoPhish/Modlishka, DKIM/SPF, certificados" },
          { key: "targets", labelPt: "Universo de alvos", labelEn: "Target population", placeholder: "Ex: 1240 colaboradores; segmentação por departamento" },
          { key: "metricSent", labelPt: "Mensagens enviadas", labelEn: "Messages sent", placeholder: "1240" },
          { key: "metricOpen", labelPt: "Aberturas (n.º e %)", labelEn: "Opens (count and %)", placeholder: "Ex: 612 (49%)" },
          { key: "metricClick", labelPt: "Cliques (CTR)", labelEn: "Clicks (CTR)", placeholder: "Ex: 318 (26%)" },
          { key: "metricSubmit", labelPt: "Submissões de credenciais", labelEn: "Credential submissions", placeholder: "Ex: 142 (11%)" },
          { key: "metricReport", labelPt: "Reportes ao SOC", labelEn: "Reports to SOC", placeholder: "Ex: 87 (7%)" },
          { key: "detectionTime", labelPt: "Tempo até primeira deteção", labelEn: "Time to first detection", placeholder: "Ex: 14min após envio" },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4, placeholder: "Comparação com baseline anterior, departamentos mais vulneráveis, eficácia das deteções, riscos." },
          { key: "trainingPlan", labelPt: "Plano de formação subsequente", labelEn: "Follow-up training plan", type: "textarea", full: true, placeholder: "Conteúdos, calendário, segmentação por risco, métricas de sucesso." },
          { key: "recommendations", labelPt: "Recomendações técnicas", labelEn: "Technical recommendations", type: "textarea", full: true, placeholder: "DMARC reject, anti-phishing M365, simulações trimestrais, MFA resistente a phishing (FIDO2)." },
        ],
        pdfSections: [
          { heading: "1. Engagement identification", fieldKeys: ["client", "operator", "campaignWindow"] },
          { heading: "2. Authorization and ethics", fieldKeys: ["authorization", "ethicsNote"] },
          { heading: "3. Campaign design", fieldKeys: ["pretext", "channels", "infrastructure", "targets"] },
          { heading: "4. Metrics", fieldKeys: ["metricSent", "metricOpen", "metricClick", "metricSubmit", "metricReport", "detectionTime"] },
          { heading: "5. Executive summary", fieldKeys: ["summary"] },
          { heading: "6. Follow-up training plan", fieldKeys: ["trainingPlan"] },
          { heading: "7. Technical recommendations", fieldKeys: ["recommendations"] },
        ],
      }}
    />
  );
}
