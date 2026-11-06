import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink } from "lucide-react";
import { LegislationSummaryDialog } from "@/components/LegislationSummaryDialog";
import { assessmentQuiz } from "./cyber-risk/riskAssessment";
import { managementQuiz } from "./cyber-risk/riskManagement";

const LEG_FLASHCARDS = [
  { file: "nis2", labelPt: "NIS2", labelEn: "NIS2" },
  { file: "dora", labelPt: "DORA", labelEn: "DORA" },
  { file: "iso27001", labelPt: "ISO 27001", labelEn: "ISO 27001" },
  { file: "rgpd", labelPt: "RGPD", labelEn: "GDPR" },
  { file: "nist", labelPt: "NIST CSF", labelEn: "NIST CSF" },
  { file: "iso20000", labelPt: "ISO 20000", labelEn: "ISO 20000" },
  { file: "iec62443", labelPt: "ISA/IEC 62443 (OT)", labelEn: "ISA/IEC 62443 (OT)" },
];

export default function LegislacaoPage() {
  const { t } = useLang();
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          {t("Legislação de Cibersegurança", "Cybersecurity Legislation")}
        </h1>
        <p className="text-muted-foreground">
          {t("Legislação europeia e portuguesa essencial para profissionais de GRC.", "Essential European and Portuguese legislation for GRC professionals.")}
        </p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="overview">{t("Resumo", "Overview")}</TabsTrigger>
          <TabsTrigger value="quizzes">{t("Quizzes", "Quizzes", "Quiz")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-4">
          {[
            {
              key: "nis2",
              title: "NIS2 — Diretiva (UE) 2022/2555",
              url: "https://eur-lex.europa.eu/eli/dir/2022/2555/oj",
              pts: [
                { pt: "Substitui a NIS1, abrangendo mais setores e entidades", en: "Replaces NIS1, covering more sectors and entities" },
                { pt: "Distingue entidades essenciais e importantes", en: "Distinguishes essential and important entities" },
                { pt: "Obriga notificação de incidentes em 24h (alerta) e 72h (relatório)", en: "Requires incident notification in 24h (alert) and 72h (report)" },
                { pt: "Responsabilização da gestão de topo", en: "Top management accountability" },
                { pt: "Coimas até 10M€ ou 2% do volume de negócios global", en: "Fines up to €10M or 2% of global turnover" },
              ],
            },
            {
              key: "dora",
              title: "DORA — Regulamento (UE) 2022/2554",
              url: "https://eur-lex.europa.eu/eli/reg/2022/2554/oj",
              pts: [
                { pt: "Resiliência operacional digital do setor financeiro", en: "Digital operational resilience of the financial sector" },
                { pt: "Gestão de riscos TIC e testes de resiliência", en: "ICT risk management and resilience testing" },
                { pt: "Gestão de riscos de terceiros TIC", en: "ICT third-party risk management" },
                { pt: "Partilha de informação sobre ameaças", en: "Threat information sharing" },
                { pt: "Aplicável desde janeiro de 2025", en: "Applicable since January 2025" },
              ],
            },
            {
              key: "iso27001",
              title: "ISO/IEC 27001:2022",
              url: "https://www.iso.org/standard/27001",
              pts: [
                { pt: "Norma internacional para SGSI", en: "International standard for ISMS" },
                { pt: "93 controlos no Anexo A (4 temas)", en: "93 controls in Annex A (4 themes)" },
                { pt: "Ciclo PDCA: Plan-Do-Check-Act", en: "PDCA cycle: Plan-Do-Check-Act" },
                { pt: "Certificação reconhecida globalmente", en: "Globally recognized certification" },
                { pt: "Complementada pela ISO 27002 (guia de implementação)", en: "Complemented by ISO 27002 (implementation guide)" },
              ],
            },
            {
              key: "rgpd",
              title: "RGPD — Regulamento (UE) 2016/679",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
              pts: [
                { pt: "Proteção de dados pessoais na UE", en: "Personal data protection in the EU" },
                { pt: "Direitos dos titulares: acesso, retificação, apagamento", en: "Data subject rights: access, rectification, erasure" },
                { pt: "Obrigação de DPO em certos casos", en: "DPO obligation in certain cases" },
                { pt: "Notificação de violações em 72 horas", en: "Breach notification within 72 hours" },
              ],
            },
            {
              key: null,
              title: t("Quadro Nacional de Segurança do Ciberespaço (QNSC)", "National Cyberspace Security Framework (QNSC)"),
              url: "https://dyn.cncs.gov.pt/pt/boaspraticas/",
              pts: [
                { pt: "Framework português alinhado com o NIST CSF", en: "Portuguese framework aligned with NIST CSF" },
                { pt: "Publicado pelo CNCS", en: "Published by CNCS" },
                { pt: "5 funções: Identificar, Proteger, Detetar, Responder, Recuperar", en: "5 functions: Identify, Protect, Detect, Respond, Recover" },
              ],
            },
            {
              key: "nist",
              title: "NIST Cybersecurity Framework (CSF) 2.0",
              url: "https://www.nist.gov/cyberframework",
              pts: [
                { pt: "Framework publicado pelo National Institute of Standards and Technology (EUA)", en: "Framework published by the National Institute of Standards and Technology (USA)" },
                { pt: "Versão 2.0 lançada em fevereiro de 2024, substituindo a versão 1.1", en: "Version 2.0 released February 2024, replacing version 1.1" },
                { pt: "6 funções principais: Govern, Identify, Protect, Detect, Respond, Recover", en: "6 core functions: Govern, Identify, Protect, Detect, Respond, Recover" },
                { pt: "A função Govern (nova na v2.0) abrange estratégia, políticas, gestão de risco e supervisão", en: "The Govern function (new in v2.0) covers strategy, policies, risk management and oversight" },
                { pt: "Aplicável a todas as organizações independentemente do tamanho ou setor", en: "Applicable to all organizations regardless of size or sector" },
                { pt: "Define perfis organizacionais (Organization Profiles) para alinhar com objetivos de negócio", en: "Defines Organization Profiles to align with business objectives" },
                { pt: "Inclui tiers de implementação (Partial, Risk Informed, Repeatable, Adaptive)", en: "Includes implementation tiers (Partial, Risk Informed, Repeatable, Adaptive)" },
                { pt: "Integra-se com ISO 27001, COBIT, CIS Controls e outros frameworks", en: "Integrates with ISO 27001, COBIT, CIS Controls and other frameworks" },
                { pt: "Disponível gratuitamente em nist.gov/cyberframework", en: "Available for free at nist.gov/cyberframework" },
                { pt: "Amplamente utilizado como referência global para programas de cibersegurança", en: "Widely used as a global reference for cybersecurity programs" },
                { pt: "Inclui referências informativas que mapeiam para outros standards e guidelines", en: "Includes informative references mapping to other standards and guidelines" },
                { pt: "Suporta gestão de risco da cadeia de fornecimento (supply chain)", en: "Supports supply chain risk management" },
              ],
            },
            {
              key: "iso20000",
              title: "ISO/IEC 20000-1:2018 — Service Management System",
              url: "https://www.iso.org/standard/70636.html",
              pts: [
                { pt: "Norma certificável para Sistema de Gestão de Serviços de TI (SMS)", en: "Certifiable standard for IT Service Management System (SMS)" },
                { pt: "Estrutura HLS (Annex SL), harmonizada com ISO 9001 e ISO 27001", en: "HLS structure (Annex SL), harmonized with ISO 9001 and ISO 27001" },
                { pt: "Cobre Service Level, Capacity, Continuity, Incident, Problem, Change, Release, Configuration", en: "Covers Service Level, Capacity, Continuity, Incident, Problem, Change, Release, Configuration" },
                { pt: "Ciclo PDCA com auditorias internas obrigatórias (cláusula 9)", en: "PDCA cycle with mandatory internal audits (clause 9)" },
              ],
            },
            {
              key: "iso27013",
              title: "ISO/IEC 27013:2021 — Integração ISO 27001 + ISO 20000",
              url: "https://www.iso.org/standard/78572.html",
              pts: [
                { pt: "Guia oficial para implementar ISO/IEC 27001 e ISO/IEC 20000-1 em conjunto", en: "Official guide to implementing ISO/IEC 27001 and ISO/IEC 20000-1 together" },
                { pt: "Reduz duplicação de processos comuns (auditoria, riscos, mudanças, fornecedores)", en: "Reduces duplication of common processes (audit, risk, change, suppliers)" },
                { pt: "Compatível com a Harmonized Structure (Annex SL) das duas normas", en: "Compatible with the Harmonized Structure (Annex SL) of both standards" },
                { pt: "Suporta auditorias combinadas e Sistema de Gestão Integrado (IMS)", en: "Supports combined audits and an Integrated Management System (IMS)" },
                { pt: "Não certificável; usado em conjunto com ISO 27001 e ISO 20000-1", en: "Not certifiable; used together with ISO 27001 and ISO 20000-1" },
              ],
            },
            {
              key: "iec62443",
              title: "ISA/IEC 62443 — Cibersegurança em IACS (OT)",
              url: "https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards",
              pts: [
                { pt: "Família de normas para cibersegurança em sistemas de automação e controlo industrial", en: "Standards family for cybersecurity in industrial automation and control systems" },
                { pt: "Quatro grupos: General (1-x), Policies (2-x), System (3-x), Component (4-x)", en: "Four groups: General (1-x), Policies (2-x), System (3-x), Component (4-x)" },
                { pt: "7 Foundational Requirements (IAC, UC, SI, DC, RDF, TRE, RA) e 5 Security Levels (SL 0–4)", en: "7 Foundational Requirements (IAC, UC, SI, DC, RDF, TRE, RA) and 5 Security Levels (SL 0–4)" },
                { pt: "Parte 3-2: Zonas/Conduits (ZCR); Parte 3-3: requisitos de sistema; Parte 4-2: requisitos por componente", en: "Part 3-2: Zones/Conduits (ZCR); Part 3-3: system requirements; Part 4-2: per-component requirements" },
                { pt: "Referência técnica natural para cumprir NIS2 em entidades essenciais OT", en: "Natural technical reference to meet NIS2 in essential OT entities" },
              ],
            },
          ].map((leg) => (
            <div key={leg.title} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                <h3 className="font-mono font-semibold text-primary">{leg.title}</h3>
                <div className="flex gap-2 flex-wrap">
                  <a
                    href={leg.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-md bg-cyber-blue/20 border border-cyber-blue/30 px-3 py-1.5 text-xs font-medium text-cyber-blue hover:bg-cyber-blue/30 transition-colors"
                    aria-label={`${t("Ver documento oficial", "View official document")}: ${leg.title}`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {t("Ver documento", "View document")}
                  </a>
                  {leg.key && (
                    <LegislationSummaryDialog legislationKey={leg.key} title={leg.title} />
                  )}
                </div>
              </div>
              <ul className="space-y-1.5">
                {leg.pts.map((p, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1">›</span>
                    {t(p.pt, p.en)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          </div>
        </TabsContent>

        <TabsContent value="quizzes" className="space-y-6 mt-6">
          <QuizCard questions={assessmentQuiz} titlePt="Quiz Cyber Risk Assessment" titleEn="Quiz Cyber Risk Assessment" sessionSize={10} />
          <QuizCard questions={managementQuiz} titlePt="Quiz Cyber Risk Management" titleEn="Quiz Cyber Risk Management" sessionSize={10} />
          <QuizCard jsonPath="/quiz-data/nis2.json" titlePt="Quiz NIS2" titleEn="NIS2 Quiz" sessionSize={40} />
          <QuizCard jsonPath="/quiz-data/dora.json" titlePt="Quiz DORA" titleEn="DORA Quiz" sessionSize={40} />
          <QuizCard jsonPath="/quiz-data/iso27001.json" titlePt="Quiz ISO 27001" titleEn="ISO 27001 Quiz" sessionSize={40} />
          <QuizCard jsonPath="/quiz-data/rgpd.json" titlePt="Quiz RGPD" titleEn="GDPR Quiz" sessionSize={40} />
          <QuizCard jsonPath="/quiz-data/nist.json" titlePt="Quiz NIST CSF" titleEn="NIST CSF Quiz" sessionSize={40} />
          <QuizCard jsonPath="/quiz-data/iec62443.json" titlePt="Quiz ISA/IEC 62443 (OT)" titleEn="ISA/IEC 62443 Quiz (OT)" sessionSize={15} />
          <div className="mt-6 p-4 rounded-lg border border-primary/40 bg-primary/5">
            <h3 className="font-mono text-sm font-semibold text-primary mb-2">
              {t("🎯 Revisão Final — Normas Atualizadas 2024/2025", "🎯 Final Review — Updated Standards 2024/2025")}
            </h3>
            <p className="text-xs text-muted-foreground mb-3">
              {t(
                "Quiz consolidado com feedback explicativo: NIST CSF 2.0, NIS2, RGPD, ISO 27001:2022, ITIL 4 e COBIT 2019.",
                "Consolidated quiz with explanatory feedback: NIST CSF 2.0, NIS2, GDPR, ISO 27001:2022, ITIL 4 and COBIT 2019."
              )}
            </p>
            <QuizCard
              jsonPath="/quiz-data/revisao-final.json"
              titlePt="Revisão Final — Normas Atualizadas"
              titleEn="Final Review — Updated Standards"
              sessionSize={30}
            />
          </div>
          <div className="mt-6 p-4 rounded-lg border border-border bg-card">
            <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t("Quiz Completo", "Full Quiz")}</h3>
            <p className="text-xs text-muted-foreground mb-3">{t("Perguntas aleatórias de toda a legislação.", "Random questions from all legislation.")}</p>
            <QuizCard jsonPath="/quiz-data/legislacao.json" titlePt="Quiz Legislação" titleEn="Legislation Quiz" sessionSize={40} />
          </div>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6 space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            {LEG_FLASHCARDS.map((f) => (
              <FlashcardDeck
                key={f.file}
                jsonPath={`/flashcard-data/${f.file}.json`}
                titlePt={`Flashcards — ${f.labelPt}`}
                titleEn={`Flashcards — ${f.labelEn}`}
              />
            ))}
          </div>
          <div>
            <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t("Deck Global", "Global Deck")}</h3>
            <FlashcardDeck jsonPath="/flashcard-data/legislacao.json" titlePt="Flashcards — Legislação" titleEn="Flashcards — Legislation" />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
