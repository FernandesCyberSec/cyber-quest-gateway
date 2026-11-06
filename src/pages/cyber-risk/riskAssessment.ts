import type { QuizQuestion } from "@/components/QuizCard";
export const glossary = [
  ["Ativo (Asset)", "Algo com valor para a organização, incluindo informação, pessoas e serviços.", "Servidor de e-mail e mensagens de clientes."],
  ["Ameaça (Threat)", "Causa potencial de um incidente que pode causar dano.", "Atacante envia uma campanha de phishing."],
  ["Vulnerabilidade (Vulnerability)", "Fraqueza que uma ameaça pode explorar.", "Conta de e-mail sem autenticação multifator (MFA)."],
  ["Probabilidade (Likelihood)", "Possibilidade de um cenário ocorrer num horizonte temporal definido, considerando exposição e controlos.", "Credenciais expostas e ataques frequentes justificam P = 4 em 12 meses."],
  ["Impacto (Impact)", "Consequências financeiras, operacionais, legais e reputacionais de um incidente.", "Interrupção da loja durante dois dias e perda de encomendas."],
  ["Risco = Probabilidade × Impacto", "Modelo semi-quantitativo para comparar cenários; não é uma previsão financeira nem uma fórmula universal.", "P = 4 e I = 5 → 20 pontos, risco crítico."],
  ["Risco inerente vs. residual", "Inerente: antes dos controlos. Residual: risco que permanece depois de aplicar e verificar os controlos.", "Phishing passa de 16 para 8 após MFA resistente a phishing e formação."],
  ["Controlo (Control)", "Medida que modifica o risco, reduzindo probabilidade, impacto ou ambos.", "MFA reduz acesso indevido; backups testados reduzem o impacto."],
  ["Apetite ao risco (Risk Appetite)", "Quantidade e tipo de risco que a organização está disposta a assumir para atingir os objetivos.", "A administração não admite exposição elevada de dados de pagamento."],
  ["Tolerância ao risco (Risk Tolerance)", "Limites de variação aceitável em torno dos objetivos e critérios de risco.", "Prazo máximo aprovado para resolver um risco alto ou limite de indisponibilidade."],
];
export const assessmentSteps = [
  ["Definir contexto e âmbito", "Descrever objetivos, processos, dependências, obrigações legais, horizonte temporal e critérios de aceitação. Exemplo: loja online e pagamentos durante os próximos 12 meses."],
  ["Inventariar e classificar ativos", "Identificar dono, localização e dependências; avaliar confidencialidade, integridade e disponibilidade (CIA). Uma base de dados de clientes tem elevada confidencialidade; o checkout exige disponibilidade."],
  ["Identificar ameaças", "Construir cenários de ransomware, phishing, erro humano e falhas de fornecedores. Usar MITRE ATT&CK para técnicas adversárias e ENISA Threat Landscape para tendências; não confundir um catálogo com uma avaliação específica."],
  ["Identificar vulnerabilidades", "Cruzar scans autorizados, CVE/CVSS, auditorias e pentests. Validar exploração, exposição e criticidade do ativo. O CVSS mede severidade técnica, não o risco de negócio. Usar o inventário de vulnerabilidades do Wazuh como evidência."],
  ["Analisar controlos existentes", "Verificar implementação e eficácia de MFA, segmentação, backups e deteção. Uma política sem evidência de execução não equivale a um controlo eficaz. Registar testes e limitações."],
  ["Determinar probabilidade e impacto", "Definir escalas de 1 a 5 com critérios consistentes e evidências. Considerar capacidade da ameaça, exposição, frequência e consequências CIA, financeiras, legais e reputacionais."],
  ["Calcular e priorizar o risco", "Multiplicar P × I nesta matriz, comparar com o apetite e ordenar prioridades. Documentar incerteza; dois riscos com igual pontuação podem exigir decisões diferentes por obrigação legal ou gravidade."],
  ["Documentar no Registo de Riscos", "Registar cenário, ativo, evidência, P, I, nível, dono e data de revisão. Separar risco inerente e residual. Entregar os resultados ao processo de tratamento e acompanhamento."],
];
export const approaches = [
  ["Qualitativa", "Categorias Baixo/Médio/Alto com critérios narrativos.", "Rápida, compreensível para a gestão.", "Subjetiva; comparações dependem da escala.", "Triagem inicial e organizações com poucos dados."],
  ["Semi-quantitativa", "Escalas ordinais 1–5 e matriz P × I.", "Priorização consistente e simples.", "Não representa euros; multiplicar escalas ordinais tem limitações.", "Registo de riscos e acompanhamento de uma PME."],
  ["Quantitativa", "Distribuições de perda e frequência (FAIR) ou estimativa ALE.", "Suporta decisões económicas e comparação de investimento.", "Exige dados, calibração e análise da incerteza.", "Investimentos relevantes e decisões com dados de perdas."],
];
export const frameworks = [
  ["ISO/IEC 27005", "Orientações para gerir riscos de segurança da informação em apoio à ISO/IEC 27001. Indicada para equipas de SGSI; a norma integral não é necessariamente gratuita.", "https://www.iso.org/standard/80585.html"],
  ["NIST SP 800-30 Rev. 1", "Guia público para preparar, conduzir e manter avaliações de risco. Indicado para avaliações estruturadas e rastreáveis.", "https://csrc.nist.gov/pubs/sp/800/30/r1/final"],
  ["FAIR", "Modelo quantitativo que decompõe frequência de eventos de perda e magnitude de perda. Indicado para comunicar exposição financeira; não se reduz apenas à fórmula ALE.", "https://www.fairinstitute.org/"],
  ["OCTAVE", "Avaliação centrada nos ativos de informação, processos e contexto organizacional. Indicada para workshops multidisciplinares.", "https://www.sei.cmu.edu/library/octave-allegro-improving-the-information-security-risk-assessment-process/"],
  ["EBIOS Risk Manager", "Método da ANSSI com workshops e cenários estratégicos e operacionais. Indicado para ameaças direcionadas e ecossistemas de parceiros.", "https://messervices.cyber.gouv.fr/guides/la-methode-ebios-risk-manager-le-guide"],
  ["MAGERIT", "Metodologia espanhola de análise e gestão de riscos de sistemas de informação. Indicada para inventário, dependências e avaliação estruturada.", "https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_Magerit.html"],
];
export const pmeRisks = [
  {asset:"Base de dados de clientes", threat:"Exfiltração", vulnerability:"Permissões excessivas e ausência de revisão", p:4, i:5},
  {asset:"E-mail corporativo", threat:"Phishing e roubo de conta", vulnerability:"Ausência de MFA", p:4, i:4},
  {asset:"Servidor de encomendas", threat:"Ransomware", vulnerability:"Patches em atraso e backups não testados", p:3, i:5},
  {asset:"Plataforma cloud / checkout", threat:"Indisponibilidade do fornecedor", vulnerability:"Sem alternativa nem teste de recuperação", p:3, i:4},
  {asset:"Portáteis da equipa", threat:"Perda ou furto", vulnerability:"Discos sem cifragem", p:2, i:4},
];
export function makeQuiz(rows: [string, string[], number, string][]): QuizQuestion[] {
  return rows.map(([question, options, correctIndex, explanation]) => ({questionPt:question, questionEn:question, options:options.map(pt=>({pt,en:pt})), correctIndex, explanationPt:explanation, explanationEn:explanation}));
}
export const assessmentQuiz = makeQuiz([
  ["Qual é a diferença entre ameaça e vulnerabilidade?", ["São sempre sinónimos", "A ameaça pode causar dano; a vulnerabilidade é uma fraqueza explorável", "A vulnerabilidade é o atacante", "A ameaça é apenas uma falha técnica"], 1, "Uma campanha de phishing é uma ameaça; a ausência de MFA é uma vulnerabilidade que facilita o comprometimento."],
  ["Um ativo vale 100 000 €, o fator de exposição é 40% e a ARO é 0,5. Qual é a ALE?", ["40 000 €", "50 000 €", "20 000 € por ano", "200 000 € por ano"], 2, "SLE = 100 000 × 0,40 = 40 000 €. ALE = 40 000 × 0,5 = 20 000 €/ano."],
  ["O que é risco residual?", ["O risco que permanece após aplicar controlos", "O risco antes de qualquer controlo", "Um risco sempre nulo", "A severidade CVSS"], 0, "Os controlos raramente eliminam todo o risco; o residual deve ser avaliado e aceite ou tratado."],
  ["Que norma orienta a gestão de riscos de segurança da informação?", ["ISO 9001", "ISO 14001", "ISO 20000-1", "ISO/IEC 27005"], 3, "A ISO/IEC 27005 apoia a avaliação e o tratamento de riscos de segurança da informação."],
  ["O que mede o CVSS?", ["O custo anual de um ataque", "A severidade técnica de uma vulnerabilidade", "O apetite ao risco", "A maturidade do SGSI"], 1, "CVSS não é uma avaliação completa do risco de negócio; é necessário considerar o ativo, a exposição e o contexto."],
  ["Na matriz 5×5, P = 3 e I = 4 correspondem a quê?", ["7, médio", "12, crítico", "12, alto", "25, crítico"], 2, "3 × 4 = 12. Nesta escala, 10–16 é alto."],
  ["CIA significa o quê na classificação de ativos?", ["Confidencialidade, Integridade, Disponibilidade", "Controlo, Identificação, Auditoria", "Custo, Impacto, Ameaça", "Cloud, Identidade, Acesso"], 0, "CIA ajuda a avaliar as consequências de divulgação, alteração ou indisponibilidade da informação."],
  ["Qual é uma limitação de uma matriz semi-quantitativa?", ["Só pode ter dois ativos", "Dispensa critérios", "Calcula euros com precisão", "As escalas ordinais não traduzem diretamente perdas financeiras"], 3, "As pontuações suportam priorização, não uma estimativa monetária exata."],
  ["Uma ARO de 0,25 representa o quê?", ["25 incidentes por ano", "Uma frequência média estimada de um evento em quatro anos", "Probabilidade diária de 25%", "Impacto de 25%"], 1, "ARO é a frequência anual estimada. 0,25 × 4 anos corresponde a um evento em média, não a um calendário garantido."],
  ["O que deve acompanhar uma pontuação no Registo de Riscos?", ["Apenas a cor", "A palavra urgente", "Cenário, evidências, dono e critérios de avaliação", "O nome do scanner"], 2, "A rastreabilidade permite rever pressupostos e justificar prioridades e decisões."],
]);
export const freeResources = [
  ["NIST SP 800-30 Rev. 1", "Guia gratuito para avaliação de risco.", "https://csrc.nist.gov/pubs/sp/800/30/r1/final"],
  ["NIST CSF 2.0", "Framework e recursos gratuitos de governação e cibersegurança.", "https://www.nist.gov/cyberframework"],
  ["ENISA Threat Landscape", "Relatório público de 2024 para fundamentar cenários; consultar também as edições posteriores na ENISA.", "https://www.enisa.europa.eu/publications/enisa-threat-landscape-2024"],
  ["CNCS — QNRCS", "Referencial português e orientações públicas.", "https://www.cncs.gov.pt/pt/quadro-nacional/"],
  ["FAIR Institute", "Artigos e recursos introdutórios públicos; algumas formações exigem inscrição ou pagamento.", "https://www.fairinstitute.org/"],
];
