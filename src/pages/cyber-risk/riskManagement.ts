import { makeQuiz } from "./riskAssessment";
export const managementCycle = [
  ["Identificar", "Definir os cenários que ameaçam objetivos, ativos e dependências. Consultar equipas operacionais, fornecedores e donos dos processos."],
  ["Analisar", "Investigar causas, controlos, probabilidade, impacto e incerteza. Usar evidências de avaliações e incidentes."],
  ["Avaliar", "Comparar resultados com critérios, apetite e obrigações legais; decidir o que exige tratamento e com que prioridade."],
  ["Tratar", "Escolher estratégias, controlos, dono, recursos e prazo. Validar a eficácia e reavaliar o risco residual."],
  ["Monitorizar e rever", "Acompanhar indicadores, testar controlos e rever após incidentes, alterações relevantes ou nas datas planeadas."],
  ["Comunicar e consultar", "Partilhar decisões e consultar partes interessadas ao longo de todas as fases, não apenas no final. Registar evidências e reportar à gestão."],
];
export const strategies = [
  ["Mitigar / Reduzir", "Modificar a probabilidade ou as consequências com controlos técnicos, organizacionais ou físicos.", "MFA, segmentação, formação e backups testados contra ransomware.", "Quando o benefício do tratamento justifica o custo e o risco pode ser reduzido."],
  ["Transferir / Partilhar", "Partilhar determinadas consequências com terceiros, sem eliminar a responsabilidade da organização.", "Ciberseguro com exclusões verificadas e contratos de serviço com SLA.", "Quando a exposição financeira pode ser partilhada; avaliar riscos e solvência do terceiro."],
  ["Evitar", "Não iniciar ou descontinuar a atividade que origina o risco.", "Retirar da Internet um serviço obsoleto sem suporte.", "Quando o risco é inaceitável e não existe tratamento proporcional eficaz."],
  ["Aceitar", "Reter o risco por decisão informada, documentada e aprovada pelo dono competente.", "Aceitar um risco baixo de um sistema isolado, com revisão trimestral.", "Dentro do apetite e das obrigações legais; nunca por omissão ou sem aprovação."],
];
export const controls = [
  ["Função", "Preventivos", "MFA, gestão de patches e segmentação dificultam a ocorrência."],
  ["Função", "Detetivos", "SIEM / Wazuh e monitorização detetam comportamentos e desvios."],
  ["Função", "Corretivos", "Restauro de backups e reconfiguração após incidente limitam consequências."],
  ["Função", "Dissuasores", "Avisos de monitorização e sanções previstas desencorajam ações indevidas."],
  ["Função", "Compensatórios", "Segmentação e monitorização reforçada enquanto não é possível corrigir um sistema legado."],
  ["Natureza", "Técnicos", "Cifragem, MFA, EDR e filtros de rede."],
  ["Natureza", "Administrativos", "Políticas, formação, revisão de acessos e gestão de fornecedores."],
  ["Natureza", "Físicos", "Controlo de entradas, fechaduras e proteção elétrica."],
];
export const governance = [
  ["Três Linhas (IIA)", "1. Gestão operacional presta serviços e gere os riscos. 2. Gestão de risco/compliance presta apoio, monitoriza e questiona. 3. Auditoria interna fornece garantia independente. O órgão de governação supervisiona; as linhas são papéis, não necessariamente três departamentos."],
  ["Órgão de administração", "Aprova apetite, prioridades e recursos; acompanha a eficácia das medidas e assume a responsabilização de gestão prevista na NIS2."],
  ["CISO", "Coordena a estratégia e os controlos de segurança, traduz exposição técnica em decisões de negócio e reporta à gestão."],
  ["Dono do risco (Risk Owner)", "Tem autoridade e responsabilização para gerir o cenário, aprovar decisões dentro do mandato e acompanhar o risco residual."],
  ["DPO", "Aconselha e monitoriza o cumprimento da proteção de dados com independência. Não é automaticamente o dono de todos os riscos de cibersegurança."],
  ["SOC", "Monitoriza, investiga e responde a alertas; fornece evidências sobre ameaças, vulnerabilidades e eficácia da deteção."],
  ["NIST CSF 2.0 — GOVERN", "GOVERN estabelece estratégia, expectativas e política de gestão do risco. Orienta as restantes funções: IDENTIFY, PROTECT, DETECT, RESPOND e RECOVER. Não é apenas mais uma atividade técnica do SOC."],
];
export const legalCards = [
  ["NIS2 — Diretiva (UE) 2022/2555", "Artigo 21.º: medidas técnicas, operacionais e organizacionais proporcionais, incluindo incidentes, continuidade, cadeia de fornecimento, vulnerabilidades, formação e MFA. Artigo 20.º: aprovação e supervisão pelos órgãos de gestão.", "https://eur-lex.europa.eu/eli/dir/2022/2555/oj"],
  ["Portugal — Decreto-Lei n.º 125/2025, de 4 de dezembro", "Transpõe a NIS2 e aprova o Regime Jurídico da Cibersegurança. O DL 65/2021 não é a transposição da NIS2. Consultar o diploma, eventuais alterações e regulamentação aplicável para âmbito e obrigações da entidade; este resumo não substitui análise jurídica.", "https://files.diariodarepublica.pt/1s/2025/12/23400/0000400068.pdf"],
  ["RGPD — artigos 32.º e 35.º", "Artigo 32.º: segurança do tratamento adequada ao risco. Artigo 35.º: avaliação de impacto sobre a proteção de dados (AIPD/DPIA) quando o tratamento é suscetível de resultar em elevado risco; não se confunde com toda a avaliação de risco técnico.", "https://eur-lex.europa.eu/eli/reg/2016/679/oj"],
  ["DORA — Regulamento (UE) 2022/2554", "Para entidades financeiras abrangidas: quadro de gestão de risco TIC, incidentes, testes de resiliência e risco de terceiros TIC. Avaliar dependências, concentração e estratégias de saída.", "https://eur-lex.europa.eu/eli/reg/2022/2554/oj"],
  ["ISO/IEC 27001:2022 e ISO/IEC 27002", "27001: 6.1.2 avaliação de risco, 6.1.3 tratamento e Declaração de Aplicabilidade (SoA), 8.2 execução das avaliações e 8.3 execução do tratamento. 27002 fornece orientações sobre controlos; a SoA documenta controlos necessários, justificação e implementação.", "https://www.iso.org/standard/27001"],
  ["ISO 31000", "Princípios, estrutura e processo para gerir qualquer tipo de risco. Integrar na governação, adaptar ao contexto, consultar partes interessadas e melhorar continuamente.", "https://www.iso.org/iso-31000-risk-management.html"],
  ["CNCS — QNRCS", "Quadro Nacional de Referência para a Cibersegurança: referencial português para identificar, proteger, detetar, responder e recuperar, apoiando a gestão e a melhoria da segurança.", "https://www.cncs.gov.pt/pt/quadro-nacional/"],
];
export const metrics = [
  ["KRI — patches em atraso", "% de sistemas com patches críticos fora do prazo acordado. Mede exposição; tendência crescente pode exigir tratamento adicional."],
  ["KPI — MTTD", "Tempo médio de deteção, medido entre início do incidente e deteção. Avalia desempenho; definir eventos e unidades de forma consistente."],
  ["KPI — MTTR", "Tempo médio de resposta, com início e fim definidos (por exemplo, deteção até contenção). Não confundir com tempo médio de reparação ou recuperação."],
  ["KPI — formação em phishing", "% de colaboradores que concluíram formação. Complementar com sinais de exposição, como reincidência em simulações; conclusão não prova eficácia."],
  ["SIEM / Wazuh", "Correlacionar alertas, dashboards, inventário de vulnerabilidades e evidências de PCI DSS, GDPR e NIST 800-53. Um painel de conformidade não certifica por si só o cumprimento."],
  ["Terceiros e cadeia de fornecimento", "Avaliar criticidade, acessos, subcontratação, concentração, continuidade, requisitos contratuais, notificação de incidentes e plano de saída. Rever antes da contratação e durante a relação."],
];
export type RiskRow = {id:string; risk:string; asset:string; p:number; i:number; strategy:string; control:string; owner:string; residualP:number; residualI:number; status:string};
export const exampleRows: RiskRow[] = [
  {id:"R-01",risk:"Ransomware",asset:"Servidor de encomendas",p:3,i:5,strategy:"Mitigar / Reduzir",control:"EDR, patches e backups imutáveis testados",owner:"Operações TI",residualP:2,residualI:3,status:"Em tratamento"},
  {id:"R-02",risk:"Phishing",asset:"E-mail corporativo",p:4,i:4,strategy:"Mitigar / Reduzir",control:"MFA resistente a phishing e formação",owner:"Segurança",residualP:2,residualI:4,status:"Em tratamento"},
  {id:"R-03",risk:"Fuga de dados por terceiro",asset:"Base de dados de clientes",p:4,i:5,strategy:"Transferir / Partilhar",control:"Minimização, revisão de acessos e cláusulas contratuais",owner:"Gestão de fornecedores",residualP:2,residualI:5,status:"Em análise"},
  {id:"R-04",risk:"Indisponibilidade cloud",asset:"Plataforma cloud / checkout",p:3,i:4,strategy:"Mitigar / Reduzir",control:"Plano de recuperação testado e alternativa de serviço",owner:"Operações TI",residualP:2,residualI:3,status:"Monitorização"},
];
export const treatmentCase = [
  ["Base de dados de clientes", "Reduzir e partilhar", "Privilégio mínimo, cifragem, revisão de fornecedores e contratos", "4×5 = 20 → 2×5 = 10 (alto)", "Revisão mensal de acessos; escalar residual alto para novo tratamento."],
  ["E-mail corporativo", "Reduzir", "MFA resistente a phishing e simulações com formação", "4×4 = 16 → 2×4 = 8 (médio)", "Rever contas sem MFA e incidentes mensalmente."],
  ["Servidor de encomendas", "Reduzir", "Patches, EDR e backups imutáveis com testes de restauro", "3×5 = 15 → 2×3 = 6 (médio)", "Verificar patches semanalmente e testar restauro trimestralmente."],
  ["Cloud / checkout", "Reduzir e partilhar", "Recuperação, alternativa e SLA com o fornecedor", "3×4 = 12 → 2×3 = 6 (médio)", "Medir indisponibilidade e testar recuperação trimestralmente."],
  ["Portáteis", "Reduzir", "Cifragem integral, gestão remota e política de transporte", "2×4 = 8 → 1×3 = 3 (baixo)", "Verificar cobertura de cifragem mensalmente e aceitar formalmente o residual."],
];
export const managementQuiz = makeQuiz([
  ["Quais são as quatro estratégias de tratamento?", ["Identificar, analisar, avaliar e rever", "Detetar, responder, recuperar e auditar", "Reduzir, partilhar, evitar e aceitar", "Cifrar, apagar, copiar e bloquear"],2,"As estratégias modificam o risco ou a decisão de o assumir; os controlos concretizam o tratamento."],
  ["Qual é o melhor exemplo de KRI?", ["% de sistemas com patches críticos em atraso", "Número de reuniões realizadas", "Horas de férias", "Número de slides de formação"],0,"Patches críticos em atraso indicam exposição a risco, enquanto uma contagem de atividades pode não medir exposição."],
  ["Qual é a função nova no NIST CSF 2.0?", ["PATCH", "AUDIT", "COMPLY", "GOVERN"],3,"GOVERN define a estratégia, as expectativas e a política e orienta as cinco restantes funções."],
  ["Que artigo da NIS2 trata das medidas de gestão de riscos de cibersegurança?", ["Artigo 35.º", "Artigo 21.º", "Artigo 32.º", "Artigo 5.º"],1,"O artigo 21.º estabelece medidas; o artigo 20.º trata da governação e responsabilidades dos órgãos de gestão."],
  ["Qual é o papel da terceira linha no modelo do IIA?", ["Operar o SOC", "Gerir todos os fornecedores", "Prestar garantia independente através da auditoria interna", "Aprovar cada patch"],2,"A auditoria interna é independente dos papéis de gestão da primeira e segunda linhas."],
  ["Quando pode ser aceite um risco?", ["Quando está dentro do apetite, cumpre obrigações legais e tem aprovação formal", "Sempre que o orçamento acaba", "Se ninguém o documentar", "Quando o CVSS é desconhecido"],0,"A aceitação deve ser informada, autorizada, documentada e sujeita a revisão."],
  ["O ciberseguro elimina a responsabilidade da organização?", ["Sim, em todos os casos", "Sim, se houver SLA", "Sim, substitui os controlos", "Não, partilha determinadas consequências e pode ter exclusões"],3,"Transferir consequências financeiras não elimina deveres legais, impactos reputacionais nem riscos de terceiros."],
  ["Um SIEM é principalmente que tipo de controlo por função?", ["Físico", "Detetivo", "Exclusivamente preventivo", "Sempre dissuasor"],1,"O SIEM correlaciona eventos e alerta sobre atividade suspeita; integrações podem suportar resposta."],
  ["O que documenta a Declaração de Aplicabilidade (SoA)?", ["Só o preço dos controlos", "Só incidentes anuais", "Controlos necessários, justificação de inclusão/exclusão e implementação", "A lista de colaboradores"],2,"A SoA liga o tratamento de riscos aos controlos necessários e às decisões de aplicabilidade."],
  ["Qual é a relação entre assessment e management?", ["Assessment integra o ciclo contínuo de management", "São processos independentes", "Management termina quando a matriz está preenchida", "Assessment dispensa revisões"],0,"A avaliação fornece uma fotografia de risco; a gestão inclui avaliação, tratamento, monitorização e comunicação contínua."],
]);
