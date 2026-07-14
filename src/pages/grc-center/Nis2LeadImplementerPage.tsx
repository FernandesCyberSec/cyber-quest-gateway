import { useCallback, useEffect, useMemo, useState } from "react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { QuizCard } from "@/components/QuizCard";
import { jsPDF } from "jspdf";
import { addPdfFooter } from "@/shared/lib/pdfFooter";
import {
  BookOpen, GraduationCap, ListChecks, Target, ClipboardCheck,
  FileText, Lightbulb, ScrollText, CheckCircle2, AlertTriangle, Clock, Award,
  Download, CalendarCheck, Layers, Brain, Gavel,
  ChevronRight, Search, X, ArrowLeft, ArrowRight,
  ExternalLink, Play, RotateCcw, Link2,
} from "lucide-react";
import { NIS2_ARTICLES } from "./data/nis2Articles";
import { getArticleRefs } from "./data/nis2ArticleRefs";

/* ───────────────────────── Article themes ───────────────────────── */
const ARTICLE_THEMES: { key: string; pt: string; en: string; nums: number[] }[] = [
  { key: "scope",       pt: "Âmbito & definições",               en: "Scope & definitions",         nums: [1, 2, 3, 4, 5, 6] },
  { key: "strategy",    pt: "Estratégia nacional & autoridades", en: "National strategy & authorities", nums: [7, 8, 9, 10, 11] },
  { key: "coop",        pt: "Cooperação UE (CyCLONe, ENISA)",    en: "EU cooperation (CyCLONe, ENISA)", nums: [12, 13, 14, 15, 16, 17, 18, 19] },
  { key: "governance",  pt: "Governance",                         en: "Governance",                  nums: [20, 41] },
  { key: "risk",        pt: "Gestão de risco & medidas",          en: "Risk management & measures",  nums: [21, 22] },
  { key: "incidents",   pt: "Incidentes & notificação",           en: "Incidents & reporting",       nums: [23, 24, 25, 29, 30] },
  { key: "jurisdiction",pt: "Jurisdição & registo",               en: "Jurisdiction & registry",     nums: [26, 27, 28] },
  { key: "supervision", pt: "Supervisão & sanções",               en: "Supervision & sanctions",     nums: [31, 32, 33, 34, 35, 36, 37] },
  { key: "final",       pt: "Disposições finais",                 en: "Final provisions",            nums: [38, 39, 40, 42, 43, 44, 45, 46] },
];

/* ───────────────────────── Data (bilingual) ───────────────────────── */

type BL = { pt: string; en: string };

const EXAM_META: { labelPt: string; labelEn: string; value: string }[] = [
  { labelPt: "Código do exame", labelEn: "Exam code", value: "PECB Certified NIS 2 Directive Lead Implementer" },
  { labelPt: "Duração", labelEn: "Duration", value: "3h (180 min)" },
  { labelPt: "Formato", labelEn: "Format", value: "12 essay/scenario questions · open book" },
  { labelPt: "Nota mínima", labelEn: "Passing score", value: "70%" },
  { labelPt: "Nível", labelEn: "Level", value: "Professional / Lead" },
  { labelPt: "Pré-requisitos", labelEn: "Prerequisites", value: "2+ anos GRC/InfoSec recomendado / recommended" },
  { labelPt: "Validade", labelEn: "Validity", value: "3 anos + CPD / 3 years + CPD" },
  { labelPt: "Idiomas", labelEn: "Languages", value: "EN · FR · ES (PT sob pedido)" },
];

const DOMAINS: { code: string; pt: string; en: string; weight: string }[] = [
  { code: "1", pt: "Princípios fundamentais e conceitos da NIS 2",         en: "Fundamental principles and concepts of NIS 2",              weight: "10%" },
  { code: "2", pt: "Iniciação da conformidade com a NIS 2",                 en: "Initiation of NIS 2 compliance",                             weight: "12%" },
  { code: "3", pt: "Planeamento da conformidade",                            en: "Planning the compliance",                                    weight: "18%" },
  { code: "4", pt: "Implementação de medidas de gestão de risco",           en: "Implementation of risk-management measures",                 weight: "22%" },
  { code: "5", pt: "Monitorização, medição e melhoria contínua",            en: "Monitoring, measurement and continuous improvement",         weight: "18%" },
  { code: "6", pt: "Preparação para auditoria e certificação",              en: "Preparation for audit and certification",                    weight: "10%" },
  { code: "7", pt: "Gestão de incidentes e reporte às autoridades",         en: "Incident handling and reporting to authorities",             weight: "10%" },
];

const CHAPTERS: {
  n: number; titlePt: string; titleEn: string; icon: typeof BookOpen;
  keyPointsPt: string[]; keyPointsEn: string[];
}[] = [
  {
    n: 1, titlePt: "Contexto legal e âmbito da NIS 2", titleEn: "Legal context and scope of NIS 2", icon: ScrollText,
    keyPointsPt: [
      "Diretiva (UE) 2022/2555 revoga a NIS 1 (Diretiva 2016/1148).",
      "Transposta pelos Estados-Membros até 17 outubro 2024.",
      "Aplica-se a entidades essenciais (Anexo I) e importantes (Anexo II).",
      "Regra de tamanho: médias empresas (≥50 trabalhadores ou >€10M) — com exceções para fornecedores críticos.",
      "Interação com DORA, CER, RGPD e Cybersecurity Act.",
    ],
    keyPointsEn: [
      "Directive (EU) 2022/2555 repeals NIS 1 (Directive 2016/1148).",
      "Transposed by Member States by 17 October 2024.",
      "Applies to essential entities (Annex I) and important entities (Annex II).",
      "Size-cap rule: medium enterprises (≥50 employees or >€10M) — exceptions for critical suppliers.",
      "Interplay with DORA, CER, GDPR and the Cybersecurity Act.",
    ],
  },
  {
    n: 2, titlePt: "Governance e responsabilidade da gestão (Art. 20)", titleEn: "Governance and management accountability (Art. 20)", icon: Award,
    keyPointsPt: [
      "Órgãos de direção aprovam medidas de gestão de risco e supervisionam a implementação.",
      "Formação obrigatória em cibersegurança para a gestão.",
      "Responsabilidade pessoal — sanções incluem suspensão temporária de dirigentes.",
      "Estabelecer papéis (RACI): CISO, DPO, Gestor de Risco, Owner de processo.",
    ],
    keyPointsEn: [
      "Management bodies approve risk-management measures and oversee implementation.",
      "Mandatory cybersecurity training for management.",
      "Personal liability — sanctions include temporary suspension of management.",
      "Establish roles (RACI): CISO, DPO, Risk Manager, process owner.",
    ],
  },
  {
    n: 3, titlePt: "As 10 medidas mínimas (Art. 21)", titleEn: "The 10 minimum measures (Art. 21)", icon: ListChecks,
    keyPointsPt: [
      "a) Políticas de análise de risco e SI · b) Tratamento de incidentes · c) Continuidade e backup.",
      "d) Segurança da cadeia de fornecimento · e) Aquisição, desenvolvimento e manutenção seguros.",
      "f) Avaliação da eficácia · g) Higiene cibernética e formação · h) Criptografia.",
      "i) Segurança de RH, controlo de acessos, gestão de ativos · j) MFA, comunicações seguras e IR.",
      "Abordagem all-hazards, proporcional ao risco, dimensão e criticidade.",
    ],
    keyPointsEn: [
      "a) Risk-analysis and IS policies · b) Incident handling · c) Continuity and backup.",
      "d) Supply-chain security · e) Secure acquisition, development and maintenance.",
      "f) Effectiveness assessment · g) Cyber hygiene and training · h) Cryptography.",
      "i) HR security, access control, asset management · j) MFA, secure comms and IR.",
      "All-hazards approach, proportionate to risk, size and criticality.",
    ],
  },
  {
    n: 4, titlePt: "Notificação de incidentes (Art. 23)", titleEn: "Incident notification (Art. 23)", icon: AlertTriangle,
    keyPointsPt: [
      "Critérios de significância: impacto operacional grave, perdas financeiras, danos a terceiros.",
      "Early warning ≤ 24h — suspeita de origem maliciosa/cross-border.",
      "Notificação ≤ 72h — avaliação inicial, gravidade, indicadores de compromisso.",
      "Relatório intermédio a pedido do CSIRT · Relatório final ≤ 1 mês.",
      "Comunicação a destinatários dos serviços quando necessário.",
    ],
    keyPointsEn: [
      "Significance criteria: severe operational impact, financial loss, harm to third parties.",
      "Early warning ≤ 24h — suspected malicious/cross-border origin.",
      "Notification ≤ 72h — initial assessment, severity, IoCs.",
      "Intermediate report on CSIRT request · Final report ≤ 1 month.",
      "Communication to service recipients when necessary.",
    ],
  },
  {
    n: 5, titlePt: "Cadeia de fornecimento e ICT-TPRM", titleEn: "Supply chain and ICT-TPRM", icon: ClipboardCheck,
    keyPointsPt: [
      "Avaliação coordenada de riscos ao nível da UE (Art. 22) — 5G, cloud, MSSP.",
      "Due diligence, cláusulas contratuais, direito de auditoria, right-to-exit.",
      "Alinhamento com ISO/IEC 27036 e NIST SP 800-161.",
      "Registo de fornecedores críticos + monitorização contínua (BitSight, SecurityScorecard).",
    ],
    keyPointsEn: [
      "Coordinated EU-level risk assessment (Art. 22) — 5G, cloud, MSSP.",
      "Due diligence, contractual clauses, right-to-audit, right-to-exit.",
      "Alignment with ISO/IEC 27036 and NIST SP 800-161.",
      "Critical-supplier registry + continuous monitoring (BitSight, SecurityScorecard).",
    ],
  },
  {
    n: 6, titlePt: "Supervisão, sanções e jurisdição", titleEn: "Supervision, sanctions and jurisdiction", icon: Target,
    keyPointsPt: [
      "Ex-ante para essenciais · ex-post para importantes.",
      "Poderes: inspeções, auditorias de segurança, ordens vinculativas, revogação de certificações.",
      "Coimas: essenciais até €10M ou 2% VN mundial; importantes até €7M ou 1,4%.",
      "Jurisdição — regra do estabelecimento principal (main establishment) para DNS/cloud/data centers.",
    ],
    keyPointsEn: [
      "Ex-ante for essential · ex-post for important.",
      "Powers: inspections, security audits, binding orders, certification revocation.",
      "Fines: essential up to €10M or 2% global turnover; important up to €7M or 1.4%.",
      "Jurisdiction — main-establishment rule for DNS/cloud/data centres.",
    ],
  },
  {
    n: 7, titlePt: "Programa de implementação (metodologia PECB)", titleEn: "Implementation programme (PECB methodology)", icon: GraduationCap,
    keyPointsPt: [
      "Fase 1 — Iniciação: mandato, âmbito, análise de gap vs Art. 21.",
      "Fase 2 — Planeamento: risk assessment (ISO 27005), plano de tratamento, KPIs.",
      "Fase 3 — Implementação: controlos técnicos + organizacionais, playbooks IR.",
      "Fase 4 — Operação: awareness, tabletop, threat intelligence sharing.",
      "Fase 5 — Monitorização: métricas, auditoria interna, revisão pela gestão, melhoria contínua (PDCA).",
    ],
    keyPointsEn: [
      "Phase 1 — Initiation: mandate, scope, gap analysis vs Art. 21.",
      "Phase 2 — Planning: risk assessment (ISO 27005), treatment plan, KPIs.",
      "Phase 3 — Implementation: technical + organisational controls, IR playbooks.",
      "Phase 4 — Operation: awareness, tabletop, threat-intelligence sharing.",
      "Phase 5 — Monitoring: metrics, internal audit, management review, continuous improvement (PDCA).",
    ],
  },
];

const GLOSSARY: { term: string; pt: string; en: string }[] = [
  { term: "CSIRT",       pt: "Equipa de resposta a incidentes de segurança informática, designada por cada EM.", en: "Computer Security Incident Response Team, designated by each MS." },
  { term: "EU-CyCLONe",  pt: "Rede europeia de gestão de crises cibernéticas ao nível operacional.",           en: "European cyber-crisis liaison network at operational level." },
  { term: "Significant incident", pt: "Incidente que causa perturbação operacional grave ou perdas financeiras / danos a terceiros.", en: "Incident causing severe operational disruption or financial loss / harm to others." },
  { term: "Essential entity",     pt: "Entidade nos setores do Anexo I acima do size-cap ou designada.",     en: "Entity in Annex I sectors above the size-cap or designated." },
  { term: "Important entity",     pt: "Entidade nos setores do Anexo II acima do size-cap ou designada.",    en: "Entity in Annex II sectors above the size-cap or designated." },
  { term: "Main establishment",   pt: "EM onde as decisões de cibersegurança são principalmente tomadas.",   en: "MS where cybersecurity decisions are principally taken." },
  { term: "All-hazards approach", pt: "Abordagem que cobre riscos físicos, ambientais, humanos e ciber.",    en: "Approach covering physical, environmental, human and cyber risks." },
  { term: "ENISA",       pt: "Agência da UE para a Cibersegurança — apoio técnico e coordenação.",           en: "EU Agency for Cybersecurity — technical support and coordination." },
];

const MOCK: { q: BL; a: BL }[] = [
  {
    q: { pt: "Uma entidade importante sofre um incidente às 09h00. Quais os prazos e conteúdos das notificações?",
         en: "An important entity suffers an incident at 09:00. What are the notification deadlines and contents?" },
    a: { pt: "Early warning até 24h (10:00 do dia seguinte) — indicar se suspeita de origem maliciosa e potencial impacto transfronteiriço. Notificação até 72h com avaliação inicial, severidade e IoCs. Relatório intermédio a pedido do CSIRT. Relatório final até 30 dias com análise detalhada, causa-raiz, medidas aplicadas e lições aprendidas.",
         en: "Early warning within 24h (10:00 next day) — indicate suspected malicious origin and potential cross-border impact. Notification within 72h with initial assessment, severity and IoCs. Intermediate report on CSIRT request. Final report within 30 days with detailed analysis, root cause, mitigation and lessons learned." },
  },
  {
    q: { pt: "Como demonstra a implementação da alínea d) do Art. 21 (segurança da cadeia de fornecimento)?",
         en: "How do you demonstrate implementation of Art. 21(d) — supply-chain security?" },
    a: { pt: "Inventário e tiering de fornecedores; política e cláusulas contratuais (audit, sub-processing, notificação em 24/72h); avaliações periódicas (SIG Lite/CAIQ); testes DR conjuntos; monitorização contínua (rating externo, threat intel); registo de dependências críticas e plano de exit; relatórios ao órgão de direção.",
         en: "Vendor inventory and tiering; policy and contract clauses (audit, sub-processing, 24/72h notification); periodic assessments (SIG Lite/CAIQ); joint DR tests; continuous monitoring (external rating, threat intel); registry of critical dependencies and exit plan; management-body reports." },
  },
  {
    q: { pt: "Que evidências espera um auditor para o requisito de responsabilização da gestão (Art. 20)?",
         en: "What evidence does an auditor expect for the management-accountability requirement (Art. 20)?" },
    a: { pt: "Ata de aprovação das medidas de gestão de risco pelo órgão de direção; plano e certificados de formação em cibersegurança para diretores; RACI documentado; risk appetite statement assinado; agenda regular de revisão pela gestão; KPI report com decisões e recursos alocados.",
         en: "Minutes of approval of risk-management measures by the management body; cybersecurity training plan and certificates for directors; documented RACI; signed risk-appetite statement; regular management-review agenda; KPI report with decisions and allocated resources." },
  },
  {
    q: { pt: "Diferencie supervisão ex-ante e ex-post na NIS 2.",
         en: "Differentiate ex-ante and ex-post supervision under NIS 2." },
    a: { pt: "Ex-ante (essenciais): inspeções regulares, auditorias, pedidos de informação e evidências independentemente de incidente. Ex-post (importantes): supervisão desencadeada por prova de incumprimento ou incidente relevante. Ambas com poderes vinculativos, coimas e capacidade de suspender autorizações.",
         en: "Ex-ante (essential): regular inspections, audits, information/evidence requests regardless of incidents. Ex-post (important): supervision triggered by evidence of non-compliance or a significant incident. Both include binding powers, fines and authorisation-suspension capability." },
  },
];

const STUDY_TIPS: BL[] = [
  { pt: "Decore Art. 20 · 21 · 23 · 32 · 34 — são a espinha dorsal do exame.",
    en: "Memorise Art. 20 · 21 · 23 · 32 · 34 — the backbone of the exam." },
  { pt: "Treine mapping entre NIS 2 ⇄ ISO 27001:2022 (Anexo A) e ⇄ NIST CSF 2.0.",
    en: "Practise mapping NIS 2 ⇄ ISO 27001:2022 (Annex A) and ⇄ NIST CSF 2.0." },
  { pt: "Escreva respostas em formato PECB: contexto → cláusula → medida → evidência → melhoria contínua.",
    en: "Write PECB-style answers: context → clause → measure → evidence → continuous improvement." },
  { pt: "Leve o Regulamento impresso e um índice remissivo — o exame é open book, o tempo é o inimigo.",
    en: "Bring a printed copy of the Directive and an index — the exam is open book, time is the enemy." },
  { pt: "Pratique cenários de incidentes cross-border e escalada para CSIRT, ENISA e EU-CyCLONe.",
    en: "Practise cross-border incident scenarios and escalation to CSIRT, ENISA and EU-CyCLONe." },
];

const RESOURCE_GROUPS: {
  categoryPt: string; categoryEn: string;
  items: { pt: string; en: string; url: string; kindPt: string; kindEn: string }[];
}[] = [
  {
    categoryPt: "Texto legal e trabalhos preparatórios",
    categoryEn: "Legal text and preparatory work",
    items: [
      { pt: "Diretiva (UE) 2022/2555 — texto oficial consolidado", en: "Directive (EU) 2022/2555 — official consolidated text", url: "https://eur-lex.europa.eu/eli/dir/2022/2555/oj", kindPt: "EUR-Lex", kindEn: "EUR-Lex" },
      { pt: "Regulamento de Execução 2024/2690 (medidas técnicas)", en: "Implementing Regulation 2024/2690 (technical measures)", url: "https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj", kindPt: "EUR-Lex", kindEn: "EUR-Lex" },
      { pt: "Recomendação (UE) 2017/1584 — blueprint de crises ciber", en: "Recommendation (EU) 2017/1584 — cyber-crisis blueprint", url: "https://eur-lex.europa.eu/eli/reco/2017/1584/oj", kindPt: "EUR-Lex", kindEn: "EUR-Lex" },
    ],
  },
  {
    categoryPt: "Foco no Art. 23 (notificação de incidentes)",
    categoryEn: "Art. 23 focus (incident notification)",
    items: [
      { pt: "ENISA — Reporting significant incidents under NIS 2", en: "ENISA — Reporting significant incidents under NIS 2", url: "https://www.enisa.europa.eu/publications/reporting-significant-incidents-under-nis-2", kindPt: "Guia", kindEn: "Guide" },
      { pt: "ENISA — Technical Guidelines on Incident Reporting", en: "ENISA — Technical Guidelines on Incident Reporting", url: "https://www.enisa.europa.eu/topics/incident-reporting", kindPt: "Guia", kindEn: "Guide" },
      { pt: "CNCS — Modelo de notificação de incidentes", en: "CNCS — Incident notification template", url: "https://www.cncs.gov.pt/pt/notificacao-de-incidentes/", kindPt: "Portugal", kindEn: "Portugal" },
    ],
  },
  {
    categoryPt: "PECB — materiais do exame",
    categoryEn: "PECB — exam materials",
    items: [
      { pt: "Página oficial NIS 2 Lead Implementer", en: "Official NIS 2 Lead Implementer page", url: "https://pecb.com/en/education-and-certification-for-individuals/nis-2-directive/nis-2-directive-lead-implementer", kindPt: "PECB", kindEn: "PECB" },
      { pt: "PECB Exam Preparation Guide (Lead Implementer)", en: "PECB Exam Preparation Guide (Lead Implementer)", url: "https://pecb.com/help/index.php/pecb-examination-rules-and-policies/", kindPt: "PECB", kindEn: "PECB" },
      { pt: "PECB Code of Ethics", en: "PECB Code of Ethics", url: "https://pecb.com/help/index.php/pecb-code-of-ethics/", kindPt: "PECB", kindEn: "PECB" },
    ],
  },
  {
    categoryPt: "Autoridades e recursos complementares",
    categoryEn: "Authorities and complementary resources",
    items: [
      { pt: "Comissão Europeia — política NIS 2", en: "European Commission — NIS 2 policy", url: "https://digital-strategy.ec.europa.eu/en/policies/nis2-directive", kindPt: "COM", kindEn: "COM" },
      { pt: "EU-CyCLONe — European cyber-crisis liaison network", en: "EU-CyCLONe — European cyber-crisis liaison network", url: "https://www.enisa.europa.eu/topics/incident-response/cyclone", kindPt: "ENISA", kindEn: "ENISA" },
      { pt: "ISO/IEC 27035 — Information security incident management", en: "ISO/IEC 27035 — Information security incident management", url: "https://www.iso.org/standard/78973.html", kindPt: "ISO", kindEn: "ISO" },
    ],
  },
];

const STUDY_CHECKLIST: {
  weekPt: string; weekEn: string; focusPt: string; focusEn: string;
  tasks: { id: string; pt: string; en: string }[];
}[] = [
  {
    weekPt: "Semana 1", weekEn: "Week 1",
    focusPt: "Fundamentos e âmbito", focusEn: "Fundamentals and scope",
    tasks: [
      { id: "w1-1", pt: "Ler Diretiva (UE) 2022/2555 — Considerandos + Arts. 1-6", en: "Read Directive (EU) 2022/2555 — Recitals + Arts. 1-6" },
      { id: "w1-2", pt: "Mapear diferenças NIS 1 → NIS 2", en: "Map NIS 1 → NIS 2 differences" },
      { id: "w1-3", pt: "Classificar 5 empresas em essencial/importante/fora do âmbito", en: "Classify 5 companies as essential/important/out of scope" },
      { id: "w1-4", pt: "Estudar Anexos I e II (setores)", en: "Study Annexes I and II (sectors)" },
    ],
  },
  {
    weekPt: "Semana 2", weekEn: "Week 2",
    focusPt: "Governance e medidas (Arts. 20-22)", focusEn: "Governance and measures (Arts. 20-22)",
    tasks: [
      { id: "w2-1", pt: "Memorizar as 10 medidas mínimas do Art. 21(2)", en: "Memorise the 10 minimum measures of Art. 21(2)" },
      { id: "w2-2", pt: "Elaborar RACI e política assinada pelo board (Art. 20)", en: "Draft RACI and board-signed policy (Art. 20)" },
      { id: "w2-3", pt: "Estudar avaliação coordenada da cadeia de fornecimento (Art. 22)", en: "Study coordinated supply-chain assessment (Art. 22)" },
      { id: "w2-4", pt: "Cruzar Art. 21 com ISO/IEC 27001:2022 Anexo A", en: "Cross-map Art. 21 with ISO/IEC 27001:2022 Annex A" },
    ],
  },
  {
    weekPt: "Semana 3", weekEn: "Week 3",
    focusPt: "Incidentes, supervisão e sanções (Arts. 23, 32-37)", focusEn: "Incidents, supervision and sanctions (Arts. 23, 32-37)",
    tasks: [
      { id: "w3-1", pt: "Decorar timeline Art. 23: 24h / 72h / 1 mês", en: "Memorise Art. 23 timeline: 24h / 72h / 1 month" },
      { id: "w3-2", pt: "Comparar supervisão ex-ante (Art. 32) vs ex-post (Art. 33)", en: "Compare ex-ante (Art. 32) vs ex-post supervision (Art. 33)" },
      { id: "w3-3", pt: "Estudar limites de coimas (Art. 34) e sanções acessórias", en: "Study fine caps (Art. 34) and accessory sanctions" },
      { id: "w3-4", pt: "Simular 3 relatórios finais de incidente (formato PECB)", en: "Simulate 3 final incident reports (PECB format)" },
    ],
  },
  {
    weekPt: "Semana 4", weekEn: "Week 4",
    focusPt: "Revisão e simulação de exame", focusEn: "Revision and mock exam",
    tasks: [
      { id: "w4-1", pt: "Resolver as 12 perguntas do quiz interativo", en: "Complete the 12-question interactive quiz" },
      { id: "w4-2", pt: "Rever todos os flashcards marcando \"Revisto\"", en: "Review all flashcards marking \"Reviewed\"" },
      { id: "w4-3", pt: "Cronometrar 2 respostas de ensaio (15 min cada)", en: "Time 2 essay answers (15 min each)" },
      { id: "w4-4", pt: "Preparar índice remissivo em papel para o open-book", en: "Prepare a paper index for the open-book exam" },
      { id: "w4-5", pt: "Rever glossário e dicas de exame", en: "Review glossary and exam tips" },
    ],
  },
];

const CHECKLIST_STORAGE = "cyberstart:nis2li:checklist";
const LAST_ART_STORAGE = "cyberstart:nis2li:lastArt";
const THEME_QUIZ_STORAGE = "cyberstart:nis2li:themeQuizBest";

/* ───────────────────────── Per-theme mini quiz ─────────────────────────
 * Generates match-the-title questions from articles filtered by theme.
 * Purely deterministic (uses index shuffling seeded per session). */

type ThemeQuizProps = {
  themeKey: string;
  articles: typeof NIS2_ARTICLES;
  onDone: (score: number, total: number) => void;
};

function ThemeQuiz({ themeKey, articles, onDone }: ThemeQuizProps) {
  const { t, pick } = useLang();
  const pool = useMemo(() => articles.slice(0, 8), [articles]);
  const [i, setI] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const questions = useMemo(() => {
    // For each pool article build 4-option shuffled titles.
    return pool.map((a) => {
      const wrongs = articles.filter((x) => x.num !== a.num).slice(0, 20);
      const picks: typeof articles = [];
      const used = new Set<number>([a.num]);
      while (picks.length < 3 && wrongs.length > 0) {
        const idx = Math.floor(Math.random() * wrongs.length);
        const cand = wrongs[idx];
        if (!used.has(cand.num)) { picks.push(cand); used.add(cand.num); }
        wrongs.splice(idx, 1);
      }
      const opts = [a, ...picks].sort(() => Math.random() - 0.5);
      return { correct: a, opts };
    });
  }, [pool, articles, themeKey]);

  if (questions.length === 0) return null;
  const q = questions[i];

  const choose = (n: number) => {
    if (selected !== null) return;
    setSelected(n);
    if (n === q.correct.num) setScore((s) => s + 1);
  };
  const nextQ = () => {
    if (i + 1 >= questions.length) {
      setDone(true);
      onDone(score + (selected === q.correct.num ? 0 : 0), questions.length);
    } else {
      setI(i + 1);
      setSelected(null);
    }
  };

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="rounded-lg border border-border/60 bg-card/40 p-4 text-center">
        <div className={`text-2xl font-bold ${pct >= 70 ? "text-emerald-400" : "text-amber-400"}`}>
          {score}/{questions.length} · {pct}%
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          {t("Resultado do mini-quiz por tema.", "Theme mini-quiz result.")}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border/60 bg-card/40 p-4">
      <div className="flex items-center justify-between mb-3 text-[11px] font-mono text-muted-foreground">
        <span>Q{i + 1}/{questions.length}</span>
        <span className="text-emerald-400">{score} ✓</span>
      </div>
      <p className="text-sm text-foreground/90 font-medium mb-3">
        {t(
          `Qual é o título do Art. ${q.correct.num}?`,
          `What is the title of Art. ${q.correct.num}?`,
        )}
      </p>
      <div className="space-y-1.5">
        {q.opts.map((o) => {
          const isCorrect = o.num === q.correct.num;
          const isPicked = selected === o.num;
          let cls = "w-full text-left rounded border px-3 py-2 text-[13px] transition-colors ";
          if (selected === null) cls += "border-border/60 hover:border-primary/40 hover:bg-secondary/40 text-foreground/90";
          else if (isCorrect) cls += "border-emerald-500/60 bg-emerald-500/10 text-emerald-300";
          else if (isPicked) cls += "border-destructive/60 bg-destructive/10 text-destructive";
          else cls += "border-border/30 text-muted-foreground/60";
          return (
            <button
              key={o.num}
              type="button"
              disabled={selected !== null}
              onClick={() => choose(o.num)}
              className={cls}
            >
              {pick(o.titlePt, o.titleEn)}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <button
          type="button"
          onClick={nextQ}
          className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:brightness-110"
        >
          {i + 1 < questions.length ? t("Próxima", "Next") : t("Ver resultado", "See result")}
          <ArrowRight className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}


/* ───────────────────────── Component ───────────────────────── */

export default function Nis2LeadImplementerPage() {
  const { t, pick, pickAny, lang } = useLang();

  // Weekly study checklist — persisted in localStorage.
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE);
      if (raw) setChecked(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);
  const toggle = useCallback((id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try { localStorage.setItem(CHECKLIST_STORAGE, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);
  const totalTasks = STUDY_CHECKLIST.reduce((n, w) => n + w.tasks.length, 0);
  const doneTasks = STUDY_CHECKLIST.reduce(
    (n, w) => n + w.tasks.filter((task) => checked[task.id]).length,
    0,
  );
  const progressPct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  // Article search / theme filter / open-article state (for Prev/Next navigation)
  const [artQuery, setArtQuery] = useState("");
  const [artTheme, setArtTheme] = useState<string | null>(null);
  const [openArt, setOpenArt] = useState<number | null>(null);

  // Resume-last-read tracker (persisted).
  const [lastArt, setLastArt] = useState<number | null>(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LAST_ART_STORAGE);
      if (raw) setLastArt(Number(raw) || null);
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    if (openArt == null) return;
    setLastArt(openArt);
    try { localStorage.setItem(LAST_ART_STORAGE, String(openArt)); } catch { /* ignore */ }
  }, [openArt]);

  // Per-theme quiz best scores (persisted).
  const [themeBest, setThemeBest] = useState<Record<string, { score: number; total: number }>>({});
  useEffect(() => {
    try {
      const raw = localStorage.getItem(THEME_QUIZ_STORAGE);
      if (raw) setThemeBest(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);
  const [quizTheme, setQuizTheme] = useState<string | null>(null);
  const [quizNonce, setQuizNonce] = useState(0);
  const saveThemeBest = useCallback((key: string, score: number, total: number) => {
    setThemeBest((prev) => {
      const cur = prev[key];
      if (cur && cur.score / cur.total >= score / total) return prev;
      const next = { ...prev, [key]: { score, total } };
      try { localStorage.setItem(THEME_QUIZ_STORAGE, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const filteredArticles = useMemo(() => {
    const q = artQuery.trim().toLowerCase();
    const themeNums = artTheme ? ARTICLE_THEMES.find((th) => th.key === artTheme)?.nums ?? null : null;
    return NIS2_ARTICLES.filter((a) => {
      if (themeNums && !themeNums.includes(a.num)) return false;
      if (!q) return true;
      if (String(a.num) === q) return true;
      const hay = `art ${a.num} ${a.titlePt} ${a.titleEn} ${a.explanationPt} ${a.explanationEn}`.toLowerCase();
      return hay.includes(q);
    });
  }, [artQuery, artTheme]);

  const scrollToArt = useCallback((num: number) => {
    setOpenArt(num);
    requestAnimationFrame(() => {
      document.getElementById(`nis2-art-${num}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);
  const gotoPrev = useCallback((num: number) => {
    const idx = NIS2_ARTICLES.findIndex((a) => a.num === num);
    if (idx > 0) scrollToArt(NIS2_ARTICLES[idx - 1].num);
  }, [scrollToArt]);
  const gotoNext = useCallback((num: number) => {
    const idx = NIS2_ARTICLES.findIndex((a) => a.num === num);
    if (idx >= 0 && idx < NIS2_ARTICLES.length - 1) scrollToArt(NIS2_ARTICLES[idx + 1].num);
  }, [scrollToArt]);

  const exportPdf = useCallback(() => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 40;
    const contentW = pageW - margin * 2;
    let y = margin;

    const ensureSpace = (needed: number) => {
      const pageH = doc.internal.pageSize.getHeight();
      if (y + needed > pageH - 60) { doc.addPage(); y = margin; }
    };
    const heading = (text: string, size = 14) => {
      ensureSpace(size + 12);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(size);
      doc.setTextColor(30, 30, 40);
      doc.text(text, margin, y);
      y += size + 6;
    };
    const subhead = (text: string, rgb: [number, number, number] = [120, 90, 200]) => {
      ensureSpace(14);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(rgb[0], rgb[1], rgb[2]);
      doc.text(text.toUpperCase(), margin, y);
      y += 11;
    };
    const paragraph = (text: string, size = 10) => {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(size);
      doc.setTextColor(60, 60, 70);
      const lines = doc.splitTextToSize(text, contentW) as string[];
      for (const line of lines) {
        ensureSpace(size + 4);
        doc.text(line, margin, y);
        y += size + 3;
      }
    };
    const bullet = (text: string) => paragraph(`•  ${text}`);

    heading(pick("Sebenta — PECB NIS 2 Directive Lead Implementer", "Study guide — PECB NIS 2 Directive Lead Implementer"), 16);
    paragraph(pick(
      "Resumo, artigos, timeline do Art. 23 e glossário para o exame PECB NIS 2 Lead Implementer.",
      "Summary, articles, Art. 23 timeline and glossary for the PECB NIS 2 Lead Implementer exam.",
    ));
    y += 6;

    heading(pick("Domínios do exame", "Exam domains"), 12);
    DOMAINS.forEach((d) => bullet(`${d.code}. ${pick(d.pt, d.en)}  (${d.weight})`));
    y += 4;

    heading(pick("Capítulos-chave", "Key chapters"), 12);
    CHAPTERS.forEach((c) => {
      heading(`${c.n}. ${pick(c.titlePt, c.titleEn)}`, 11);
      pickAny(c.keyPointsPt, c.keyPointsEn).forEach((k) => bullet(k));
    });

    heading(pick("Prazos-chave — Art. 23", "Key deadlines — Art. 23"), 12);
    bullet("T + 0h  · " + pick("Deteção — triagem e severidade.", "Detection — triage and severity."));
    bullet("≤ 24h  · " + pick("Early warning (origem maliciosa / cross-border).", "Early warning (malicious / cross-border)."));
    bullet("≤ 72h  · " + pick("Notificação (avaliação inicial + IoCs).", "Notification (initial assessment + IoCs)."));
    bullet("≤ 1 mês · " + pick("Relatório final (causa-raiz + mitigação).", "Final report (root cause + mitigation)."));

    heading(pick("Glossário", "Glossary"), 12);
    GLOSSARY.forEach((g) => bullet(`${g.term} — ${pick(g.pt, g.en)}`));

    heading(pick("Dicas de exame", "Exam tips"), 12);
    STUDY_TIPS.forEach((tip) => bullet(pick(tip.pt, tip.en)));

    // Article-by-article deep dive.
    doc.addPage(); y = margin;
    heading(pick("Artigos da NIS 2 (1–46) — análise dedicada", "NIS 2 articles (1–46) — dedicated analysis"), 15);
    paragraph(pick(
      "Para cada artigo: explicação, enquadramento no papel de Lead Implementer e relevância para o exame PECB.",
      "For each article: explanation, framing in the Lead Implementer role and PECB exam relevance.",
    ));
    y += 4;
    NIS2_ARTICLES.forEach((a) => {
      ensureSpace(60);
      heading(`Art. ${a.num} — ${pick(a.titlePt, a.titleEn)}`, 12);
      subhead(pick("Explicação do artigo", "Article explanation"), [16, 140, 90]);
      paragraph(pick(a.explanationPt, a.explanationEn));
      subhead(pick("No papel de Lead Implementer", "In the Lead Implementer role"), [139, 92, 246]);
      paragraph(pick(a.leadImplementerPt, a.leadImplementerEn));
      subhead(pick("Relevância para o exame PECB", "PECB exam relevance"), [217, 119, 6]);
      paragraph(pick(a.examPt, a.examEn));
      const refs = getArticleRefs(a.num);
      if (refs.length) {
        subhead(pick("Referências oficiais", "Official references"), [59, 130, 246]);
        refs.forEach((r) => bullet(`${pick(r.labelPt, r.labelEn)} — ${r.url}`));
      }
      y += 4;
    });

    addPdfFooter(doc, { title: "NIS 2 Lead Implementer", lang: lang === "fr" ? "fr" : lang });
    doc.save("nis2-lead-implementer-sebenta.pdf");
  }, [lang, pick, pickAny]);

  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <PageHeader
        eyebrow="GRC · Study Guide"
        title="Sebenta — PECB NIS 2 Directive Lead Implementer"
        description={t(
          "Guia de estudo estruturado para o exame PECB Certified NIS 2 Directive Lead Implementer: resumos por capítulo, medidas do Art. 21, prazos do Art. 23, glossário, dicas e simulações.",
          "Structured study guide for the PECB Certified NIS 2 Directive Lead Implementer exam: chapter summaries, Art. 21 measures, Art. 23 deadlines, glossary, tips and mock questions.",
        )}
      />

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={exportPdf}
          className="inline-flex items-center gap-2 rounded-lg border border-violet-500/40 bg-violet-500/10 px-3 py-2 text-sm font-semibold text-violet-200 hover:bg-violet-500/20 transition-colors"
        >
          <Download className="h-4 w-4" />
          {t("Exportar sebenta (PDF)", "Export study guide (PDF)")}
        </button>
        {lastArt && (
          <button
            type="button"
            onClick={() => scrollToArt(lastArt)}
            aria-label={t(`Continuar no Art. ${lastArt}`, `Resume at Art. ${lastArt}`)}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-sm font-semibold text-emerald-200 hover:bg-emerald-500/20 transition-colors"
          >
            <Play className="h-4 w-4" />
            {t(`Continuar — Art. ${lastArt}`, `Resume — Art. ${lastArt}`)}
          </button>
        )}
        {lastArt && (
          <button
            type="button"
            onClick={() => { setLastArt(null); try { localStorage.removeItem(LAST_ART_STORAGE); } catch { /* ignore */ } }}
            className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-2 py-1 text-xs text-muted-foreground hover:text-foreground"
            title={t("Limpar progresso", "Clear progress")}
          >
            <RotateCcw className="h-3 w-3" />
            {t("Limpar", "Clear")}
          </button>
        )}
        <span className="text-xs text-muted-foreground">
          {t("Inclui resumo, timeline Art. 23, glossário, referências oficiais e dicas.", "Includes summary, Art. 23 timeline, glossary, official references and tips.")}
        </span>
      </div>


      {/* Exam meta */}
      <Panel title={t("Ficha do exame", "Exam fact sheet")} icon={<Award className="h-4 w-4" />} className="mt-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {EXAM_META.map((m) => (
            <div key={m.labelEn} className="rounded-md border border-border/50 bg-secondary/30 px-3 py-2">
              <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground font-mono">
                {pick(m.labelPt, m.labelEn)}
              </div>
              <div className="mt-0.5 text-sm text-foreground">{m.value}</div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Domain weighting */}
      <Panel title={t("Domínios e peso no exame", "Exam domains and weighting")} icon={<Target className="h-4 w-4" />} className="mt-4">
        <ul className="space-y-2">
          {DOMAINS.map((d) => (
            <li key={d.code} className="flex items-center gap-3 text-sm">
              <span className="inline-flex items-center justify-center h-6 w-8 rounded border border-primary/40 bg-primary/10 text-primary font-mono text-xs">
                {d.code}
              </span>
              <span className="flex-1 text-foreground/90">{pick(d.pt, d.en)}</span>
              <span className="font-mono text-xs text-muted-foreground shrink-0">{d.weight}</span>
              <div className="hidden sm:block h-1.5 w-24 rounded-full bg-secondary overflow-hidden">
                <div className="h-full bg-violet-500" style={{ width: d.weight }} />
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      {/* Chapters */}
      <Panel title={t("Capítulos-chave (resumos)", "Key chapters (summaries)")} icon={<BookOpen className="h-4 w-4" />} className="mt-4">
        <div className="grid md:grid-cols-2 gap-3">
          {CHAPTERS.map((c) => {
            const I = c.icon;
            return (
              <article key={c.n} className="rounded-lg border border-border/60 bg-card/40 p-3">
                <header className="flex items-center gap-2 mb-2">
                  <I className="h-4 w-4 text-violet-400 shrink-0" />
                  <h3 className="text-sm font-semibold text-foreground">
                    <span className="font-mono text-primary mr-1">{c.n}.</span>{pick(c.titlePt, c.titleEn)}
                  </h3>
                </header>
                <ul className="space-y-1.5">
                  {pickAny(c.keyPointsPt, c.keyPointsEn).map((k, i) => (
                    <li key={i} className="flex gap-2 text-[12.5px] text-muted-foreground leading-relaxed">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Panel>

      {/* Timeline */}
      <Panel title={t("Prazos-chave — Art. 23", "Key deadlines — Art. 23")} icon={<Clock className="h-4 w-4" />} className="mt-4">
        <ol className="grid sm:grid-cols-4 gap-3 text-sm">
          {[
            { time: "T + 0h",  labelPt: "Deteção", labelEn: "Detection",  descPt: "Triagem e classificação de severidade.", descEn: "Triage and severity classification." },
            { time: "≤ 24h",   labelPt: "Early warning", labelEn: "Early warning", descPt: "Suspeita de origem maliciosa · impacto cross-border.", descEn: "Suspected malicious origin · cross-border impact." },
            { time: "≤ 72h",   labelPt: "Notificação", labelEn: "Notification", descPt: "Avaliação inicial · gravidade · IoCs.", descEn: "Initial assessment · severity · IoCs." },
            { time: "≤ 1 mês", labelPt: "Relatório final", labelEn: "Final report", descPt: "Causa-raiz · mitigação · lições.", descEn: "Root cause · mitigation · lessons." },
          ].map((s) => (
            <li key={s.time} className="rounded-lg border border-border/60 bg-secondary/30 p-3">
              <div className="text-[10px] uppercase tracking-[0.16em] text-primary font-mono">{s.time}</div>
              <div className="text-sm font-semibold text-foreground mt-0.5">{pick(s.labelPt, s.labelEn)}</div>
              <div className="text-[12px] text-muted-foreground mt-1">{pick(s.descPt, s.descEn)}</div>
            </li>
          ))}
        </ol>
      </Panel>

      {/* Study tips */}
      <Panel title={t("Dicas para o exame", "Exam tips")} icon={<Lightbulb className="h-4 w-4" />} className="mt-4">
        <ul className="space-y-2 text-sm">
          {STUDY_TIPS.map((tip, i) => (
            <li key={i} className="flex gap-2">
              <Lightbulb className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span className="text-foreground/90">{pick(tip.pt, tip.en)}</span>
            </li>
          ))}
        </ul>
      </Panel>

      {/* Mock Q&A */}
      <Panel title={t("Perguntas de treino (formato PECB)", "Mock questions (PECB format)")} icon={<FileText className="h-4 w-4" />} className="mt-4">
        <div className="space-y-4">
          {MOCK.map((m, i) => (
            <details key={i} className="rounded-lg border border-border/60 bg-card/40 p-3 group">
              <summary className="cursor-pointer list-none flex items-start gap-2">
                <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary/15 text-primary font-mono text-xs shrink-0">
                  Q{i + 1}
                </span>
                <span className="text-sm text-foreground/90 font-medium">{pick(m.q.pt, m.q.en)}</span>
              </summary>
              <div className="mt-3 pl-8 text-[13px] text-muted-foreground leading-relaxed border-l border-primary/30 ml-3">
                <span className="text-emerald-400 font-mono text-[10px] uppercase tracking-wider">
                  {t("Resposta modelo", "Model answer")}
                </span>
                <p className="mt-1">{pick(m.a.pt, m.a.en)}</p>
              </div>
            </details>
          ))}
        </div>
      </Panel>

      {/* Glossary */}
      <Panel title={t("Glossário", "Glossary")} icon={<ScrollText className="h-4 w-4" />} className="mt-4">
        <div className="grid md:grid-cols-2 gap-2">
          {GLOSSARY.map((g) => (
            <div key={g.term} className="rounded-md border border-border/50 bg-secondary/30 px-3 py-2">
              <div className="text-xs font-mono font-semibold text-primary">{g.term}</div>
              <div className="text-[12.5px] text-muted-foreground mt-0.5">{pick(g.pt, g.en)}</div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Article-by-article breakdown */}
      <Panel
        title={t("Artigos da NIS 2 (1–46) — análise dedicada", "NIS 2 articles (1–46) — dedicated analysis")}
        icon={<Gavel className="h-4 w-4" />}
        className="mt-4"
      >
        <p className="text-xs text-muted-foreground mb-3">
          {t(
            "Cada artigo com explicação detalhada, enquadramento no papel do Lead Implementer e relevância para o exame PECB. Usa a pesquisa, os filtros por tema e os botões Anterior/Próximo para estudar de forma sequencial.",
            "Each article with a detailed explanation, Lead Implementer framing and PECB exam relevance. Use search, theme filters and Prev/Next buttons for sequential study.",
          )}
        </p>

        {/* Search + filters */}
        <div className="mb-3 space-y-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={artQuery}
              onChange={(e) => setArtQuery(e.target.value)}
              placeholder={t("Pesquisar por número (ex.: 23) ou palavra-chave…", "Search by number (e.g. 23) or keyword…")}
              aria-label={t("Pesquisar artigos", "Search articles")}
              className="w-full h-10 pl-9 pr-9 rounded-md border border-border/60 bg-secondary/30 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
            {artQuery && (
              <button
                type="button"
                onClick={() => setArtQuery("")}
                aria-label={t("Limpar pesquisa", "Clear search")}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-secondary text-muted-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setArtTheme(null)}
              className={`text-[11px] px-2 py-1 rounded border transition-colors ${
                artTheme === null
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border/60 bg-secondary/30 text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("Todos", "All")} · {NIS2_ARTICLES.length}
            </button>
            {ARTICLE_THEMES.map((th) => {
              const active = artTheme === th.key;
              return (
                <button
                  key={th.key}
                  type="button"
                  onClick={() => setArtTheme(active ? null : th.key)}
                  className={`text-[11px] px-2 py-1 rounded border transition-colors ${
                    active
                      ? "border-violet-500 bg-violet-500/15 text-violet-200"
                      : "border-border/60 bg-secondary/30 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {pick(th.pt, th.en)} · {th.nums.length}
                </button>
              );
            })}
          </div>
          <div className="text-[11px] font-mono text-muted-foreground">
            {filteredArticles.length} / {NIS2_ARTICLES.length} {t("artigos", "articles")}
          </div>
        </div>

        {/* Article list */}
        <div className="space-y-2">
          {filteredArticles.length === 0 && (
            <p className="text-sm text-muted-foreground italic px-2 py-4 text-center">
              {t("Nenhum artigo corresponde à pesquisa.", "No article matches the search.")}
            </p>
          )}
          {filteredArticles.map((a) => {
            const isOpen = openArt === a.num;
            const idx = NIS2_ARTICLES.findIndex((x) => x.num === a.num);
            const prev = idx > 0 ? NIS2_ARTICLES[idx - 1] : null;
            const next = idx < NIS2_ARTICLES.length - 1 ? NIS2_ARTICLES[idx + 1] : null;
            return (
              <article
                key={a.num}
                id={`nis2-art-${a.num}`}
                className="rounded-lg border border-border/60 bg-card/40 scroll-mt-4"
              >
                <button
                  type="button"
                  onClick={() => setOpenArt(isOpen ? null : a.num)}
                  aria-expanded={isOpen}
                  aria-controls={`nis2-art-body-${a.num}`}
                  className="w-full flex items-center gap-2 p-3 text-left hover:bg-secondary/20 rounded-lg"
                >
                  <span className="inline-flex items-center justify-center h-6 min-w-[3.5rem] rounded bg-primary/15 text-primary font-mono text-[11px] shrink-0 px-1">
                    Art. {a.num}
                  </span>
                  <span className="text-sm text-foreground/90 font-medium flex-1">{pick(a.titlePt, a.titleEn)}</span>
                  <ChevronRight className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform ${isOpen ? "rotate-90" : ""}`} aria-hidden="true" />
                </button>
                {isOpen && (
                  <div id={`nis2-art-body-${a.num}`} className="px-3 pb-3 pt-1 space-y-3 text-[13px] leading-relaxed border-t border-border/60">
                    <section>
                      <div className="text-emerald-400 font-mono text-[10px] uppercase tracking-wider mb-1">
                        {t("Explicação do artigo", "Article explanation")}
                      </div>
                      <p className="text-foreground/85 whitespace-pre-line">{pick(a.explanationPt, a.explanationEn)}</p>
                    </section>
                    <section>
                      <div className="text-violet-300 font-mono text-[10px] uppercase tracking-wider mb-1">
                        {t("No papel de Lead Implementer", "In the Lead Implementer role")}
                      </div>
                      <p className="text-muted-foreground whitespace-pre-line">{pick(a.leadImplementerPt, a.leadImplementerEn)}</p>
                    </section>
                    <section>
                      <div className="text-amber-400 font-mono text-[10px] uppercase tracking-wider mb-1">
                        {t("Relevância para o exame PECB", "PECB exam relevance")}
                      </div>
                      <p className="text-muted-foreground whitespace-pre-line">{pick(a.examPt, a.examEn)}</p>
                    </section>

                    {/* Flashcard Q/A derived from article */}
                    <details className="rounded-md border border-border/50 bg-secondary/20 p-2">
                      <summary className="cursor-pointer text-[11px] font-mono uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                        <Layers className="h-3 w-3" />
                        {t("Flashcard rápido", "Quick flashcard")}
                      </summary>
                      <div className="mt-2 space-y-1.5 text-[12.5px]">
                        <p><span className="text-primary font-mono text-[10px] mr-1">Q:</span>{t(`O que estabelece o Art. ${a.num} da NIS 2?`, `What does NIS 2 Art. ${a.num} establish?`)}</p>
                        <p><span className="text-emerald-400 font-mono text-[10px] mr-1">A:</span>{pick(a.titlePt, a.titleEn)} — {pick(a.explanationPt, a.explanationEn).split(".").slice(0, 2).join(".")}.</p>
                      </div>
                    </details>

                    {/* Official references */}
                    <section>
                      <div className="text-sky-400 font-mono text-[10px] uppercase tracking-wider mb-1 flex items-center gap-1">
                        <Link2 className="h-3 w-3" />
                        {t("Referências oficiais", "Official references")}
                      </div>
                      <ul className="space-y-1">
                        {getArticleRefs(a.num).map((r) => (
                          <li key={r.url} className="flex items-start gap-1.5">
                            <ExternalLink className="h-3 w-3 text-sky-400 shrink-0 mt-0.5" />
                            <a
                              href={r.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[12.5px] text-sky-300 hover:text-sky-200 underline underline-offset-2 break-all"
                            >
                              {pick(r.labelPt, r.labelEn)}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </section>

                    {/* Prev / Next navigation */}
                    <nav
                      aria-label={t("Navegação de artigos", "Article navigation")}
                      className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-3 mt-2 border-t border-border/40"
                    >
                      <button
                        type="button"
                        onClick={() => prev && gotoPrev(a.num)}
                        disabled={!prev}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-border/60 bg-secondary/30 text-xs text-foreground hover:bg-secondary/60 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span className="truncate">
                          {prev ? `Art. ${prev.num} — ${pick(prev.titlePt, prev.titleEn)}` : t("Início", "Start")}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => next && gotoNext(a.num)}
                        disabled={!next}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-violet-500/40 bg-violet-500/10 text-xs text-violet-200 hover:bg-violet-500/20 disabled:opacity-40 disabled:cursor-not-allowed sm:justify-end"
                      >
                        <span className="truncate">
                          {next ? `Art. ${next.num} — ${pick(next.titlePt, next.titleEn)}` : t("Fim", "End")}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </nav>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Panel>


      {/* Weekly study checklist */}
      <Panel
        title={t("Plano de estudo (4 semanas)", "Study plan (4 weeks)")}
        icon={<CalendarCheck className="h-4 w-4" />}
        className="mt-4"
      >
        <div className="mb-3 flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all"
              style={{ width: `${progressPct}%` }}
              aria-hidden="true"
            />
          </div>
          <span className="text-xs font-mono text-muted-foreground tabular-nums">
            {doneTasks}/{totalTasks} · {progressPct}%
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {STUDY_CHECKLIST.map((w) => {
            const wDone = w.tasks.filter((task) => checked[task.id]).length;
            return (
              <article key={w.weekEn} className="rounded-lg border border-border/60 bg-card/40 p-3">
                <header className="flex items-baseline justify-between gap-2 mb-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    <span className="font-mono text-primary mr-1">{pick(w.weekPt, w.weekEn)}</span>
                    · {pick(w.focusPt, w.focusEn)}
                  </h3>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums shrink-0">
                    {wDone}/{w.tasks.length}
                  </span>
                </header>
                <ul className="space-y-1.5">
                  {w.tasks.map((task) => {
                    const done = !!checked[task.id];
                    return (
                      <li key={task.id}>
                        <label className="flex items-start gap-2 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={done}
                            onChange={() => toggle(task.id)}
                            className="mt-0.5 h-4 w-4 rounded border-border/60 accent-emerald-500"
                          />
                          <span
                            className={`text-[13px] leading-relaxed ${done ? "line-through text-muted-foreground/60" : "text-foreground/90"}`}
                          >
                            {pick(task.pt, task.en)}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </Panel>

      {/* Flashcards */}
      <Panel
        title={t("Flashcards — Art. 23, capítulos e conceitos", "Flashcards — Art. 23, chapters and concepts")}
        icon={<Layers className="h-4 w-4" />}
        className="mt-4"
      >
        <p className="text-xs text-muted-foreground mb-3">
          {t(
            "Clica no cartão para virar. Usa Baralhar para gerar uma nova sessão de revisão.",
            "Click the card to flip. Use Shuffle to generate a new review session.",
          )}
        </p>
        <FlashcardDeck
          jsonPath="/flashcard-data/nis2-lead-implementer.json"
          titlePt="NIS 2 Lead Implementer — Conceitos-chave"
          titleEn="NIS 2 Lead Implementer — Key concepts"
          progressKey="nis2-lead-implementer"
        />
      </Panel>

      {/* Quiz */}
      <Panel
        title={t("Quiz de revisão (formato PECB)", "Revision quiz (PECB format)")}
        icon={<Brain className="h-4 w-4" />}
        className="mt-4"
      >
        <p className="text-xs text-muted-foreground mb-3">
          {t(
            "12 perguntas cobrindo governance, Art. 21, Art. 23, supervisão e sanções. Feedback imediato com referência ao artigo.",
            "12 questions covering governance, Art. 21, Art. 23, supervision and sanctions. Immediate feedback with article references.",
          )}
        </p>
        <QuizCard
          jsonPath="/quiz-data/nis2-lead-implementer.json"
          titlePt="NIS 2 Lead Implementer — Quiz"
          titleEn="NIS 2 Lead Implementer — Quiz"
          progressKey="nis2-lead-implementer"
          sessionSize={12}
        />
      </Panel>

      {/* Per-theme mini-quiz */}
      <Panel
        title={t("Mini-quiz por tema (artigos)", "Theme mini-quiz (articles)")}
        icon={<Target className="h-4 w-4" />}
        className="mt-4"
      >
        <p className="text-xs text-muted-foreground mb-3">
          {t(
            "Escolhe um tema e pratica com perguntas geradas a partir dos artigos. A melhor pontuação por tema fica guardada.",
            "Pick a theme and practise with questions generated from the articles. Your best score per theme is saved.",
          )}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {ARTICLE_THEMES.map((th) => {
            const best = themeBest[th.key];
            const active = quizTheme === th.key;
            return (
              <button
                key={th.key}
                type="button"
                onClick={() => { setQuizTheme(active ? null : th.key); setQuizNonce((n) => n + 1); }}
                className={`text-[11px] px-2 py-1 rounded border transition-colors inline-flex items-center gap-1.5 ${
                  active
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border/60 bg-secondary/30 text-muted-foreground hover:text-foreground"
                }`}
              >
                {pick(th.pt, th.en)}
                {best && (
                  <span className="text-[10px] font-mono text-emerald-400">{best.score}/{best.total}</span>
                )}
              </button>
            );
          })}
        </div>
        {quizTheme && (() => {
          const th = ARTICLE_THEMES.find((x) => x.key === quizTheme);
          if (!th) return null;
          const pool = NIS2_ARTICLES.filter((a) => th.nums.includes(a.num));
          return (
            <ThemeQuiz
              key={`${quizTheme}-${quizNonce}`}
              themeKey={quizTheme}
              articles={pool}
              onDone={(s, t2) => saveThemeBest(quizTheme, s, t2)}
            />
          );
        })()}
        {!quizTheme && (
          <p className="text-xs text-muted-foreground italic">
            {t("Seleciona um tema acima para começar.", "Pick a theme above to start.")}
          </p>
        )}
      </Panel>

      <Panel title={t("Recursos oficiais organizados", "Curated official resources")} icon={<BookOpen className="h-4 w-4" />} className="mt-4">
        <div className="space-y-4">
          {RESOURCE_GROUPS.map((group) => (
            <section key={group.categoryEn}>
              <h3 className="text-[11px] uppercase tracking-[0.16em] text-primary font-mono mb-2">
                {pick(group.categoryPt, group.categoryEn)}
              </h3>
              <ul className="space-y-1.5">
                {group.items.map((r) => (
                  <li key={r.url} className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex items-center rounded border border-border/60 bg-secondary/40 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground shrink-0">
                      {pick(r.kindPt, r.kindEn)}
                    </span>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-violet-300 hover:text-violet-200 underline underline-offset-2"
                    >
                      {pick(r.pt, r.en)}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Panel>

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}

