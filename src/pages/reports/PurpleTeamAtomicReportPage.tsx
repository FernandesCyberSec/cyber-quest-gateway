import SimpleReportPage from "./SimpleReportPage";

export default function PurpleTeamAtomicReportPage() {
  return (
    <SimpleReportPage
      config={{
        template: "purple_team_atomic_report",
        titlePt: "Purple Team — Sessão Atomic Red Team / CALDERA",
        titleEn: "Purple Team — Atomic Red Team / CALDERA Session",
        legalNotice: "Atomic Red Team · MITRE CALDERA · MITRE ATT&CK Evaluations",
        pdfSubtitle: "Purple Team Atomic Session Report",
        accent: [168, 85, 247],
        orgKey: "organization", authorKey: "leader",
        fields: [
          { key: "organization", labelPt: "Organização", labelEn: "Organization" },
          { key: "leader", labelPt: "Purple Team Lead", labelEn: "Purple Team Lead", placeholder: "Nome e papel" },
          { key: "sessionDate", labelPt: "Data da sessão", labelEn: "Session date", type: "date" },
          { key: "redTeam", labelPt: "Red team participantes", labelEn: "Red team participants", placeholder: "Nomes/equipas" },
          { key: "blueTeam", labelPt: "Blue team participantes", labelEn: "Blue team participants", placeholder: "SOC/Detection Eng" },
          { key: "scope", labelPt: "Âmbito (sistemas alvo)", labelEn: "Scope (target systems)", type: "textarea", full: true, placeholder: "Hosts, segmentos de rede, contas de teste autorizadas." },
          { key: "objectives", labelPt: "Objetivos da sessão", labelEn: "Session objectives", type: "textarea", full: true, placeholder: "Ex: validar deteções de Initial Access (T1566) e Execution (T1059)." },
          { key: "summary", labelPt: "Sumário executivo", labelEn: "Executive summary", type: "textarea", full: true, rows: 4, placeholder: "% testes detetados, % prevenidos, principais gaps, próximos passos." },
          { key: "lessonsLearned", labelPt: "Lições aprendidas", labelEn: "Lessons learned", type: "textarea", full: true, placeholder: "O que funcionou e o que precisa de melhoria (deteção, resposta, comms)." },
          { key: "actionPlan", labelPt: "Plano de ações", labelEn: "Action plan", type: "textarea", full: true, placeholder: "Nova regra Sigma | Owner | Prazo." },
        ],
        tables: [
          {
            key: "tests",
            labelPt: "Testes atómicos executados",
            labelEn: "Atomic tests executed",
            addLabelPt: "Adicionar teste",
            addLabelEn: "Add test",
            columns: [
              { key: "id", labelPt: "ID Atomic", labelEn: "Atomic ID", width: "120px", placeholder: "T1059.001-1" },
              { key: "technique", labelPt: "Técnica ATT&CK", labelEn: "ATT&CK technique", placeholder: "PowerShell" },
              { key: "tactic", labelPt: "Tática", labelEn: "Tactic", width: "120px", placeholder: "Execution" },
              { key: "expected", labelPt: "Comportamento esperado", labelEn: "Expected behaviour", placeholder: "Ex: 4104 PowerShell ScriptBlock" },
              { key: "detected", labelPt: "Detetado?", labelEn: "Detected?", width: "100px", placeholder: "Sim/Não/Parcial" },
              { key: "prevented", labelPt: "Prevenido?", labelEn: "Prevented?", width: "100px", placeholder: "Sim/Não" },
              { key: "alertSource", labelPt: "Fonte do alerta", labelEn: "Alert source", width: "140px", placeholder: "EDR / SIEM rule X" },
              { key: "remediation", labelPt: "Remediação proposta", labelEn: "Proposed remediation", placeholder: "Nova regra/política" },
            ],
            pdfWidths: [0.7, 1.0, 0.7, 1.4, 0.6, 0.6, 0.8, 1.4],
          },
        ],
        pdfSections: [
          { heading: "1. Session identification", fieldKeys: ["organization", "leader", "sessionDate", "redTeam", "blueTeam"] },
          { heading: "2. Scope and objectives", fieldKeys: ["scope", "objectives"] },
          { heading: "3. Executive summary", fieldKeys: ["summary"] },
          { heading: "4. Atomic tests", tableKey: "tests" },
          { heading: "5. Lessons learned", fieldKeys: ["lessonsLearned"] },
          { heading: "6. Action plan", fieldKeys: ["actionPlan"] },
        ],
      }}
    />
  );
}
