import { useLang } from "@/contexts/LanguageContext";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const flashcards: Flashcard[] = [
  { frontPt: "O que é a NIS2?", frontEn: "What is NIS2?", backPt: "Diretiva europeia (2022/2555) que estabelece medidas para um nível elevado comum de cibersegurança na UE. Entrou em vigor em jan. 2023.", backEn: "European directive (2022/2555) establishing measures for a high common level of cybersecurity in the EU. Entered into force Jan 2023." },
  { frontPt: "O que é o DORA?", frontEn: "What is DORA?", backPt: "Digital Operational Resilience Act — regulamento que garante que entidades financeiras possam resistir a perturbações operacionais relacionadas com TIC.", backEn: "Digital Operational Resilience Act — regulation ensuring financial entities can withstand ICT-related operational disruptions." },
  { frontPt: "O que é um SGSI?", frontEn: "What is an ISMS?", backPt: "Sistema de Gestão de Segurança da Informação — framework de políticas e procedimentos para gerir sistematicamente dados sensíveis (ISO 27001).", backEn: "Information Security Management System — framework of policies and procedures to systematically manage sensitive data (ISO 27001)." },
  { frontPt: "O que é o RGPD?", frontEn: "What is GDPR?", backPt: "Regulamento Geral sobre a Proteção de Dados — legislação da UE sobre proteção de dados pessoais. Coimas até 4% do volume de negócios global.", backEn: "General Data Protection Regulation — EU legislation on personal data protection. Fines up to 4% of global turnover." },
  { frontPt: "O que é o CNCS?", frontEn: "What is CNCS?", backPt: "Centro Nacional de Cibersegurança — autoridade nacional de cibersegurança em Portugal, responsável pela implementação da estratégia nacional.", backEn: "National Cybersecurity Centre — Portugal's national cybersecurity authority, responsible for implementing the national strategy." },
  { frontPt: "CIA Triad", frontEn: "CIA Triad", backPt: "Confidencialidade, Integridade e Disponibilidade — os três pilares fundamentais da segurança da informação.", backEn: "Confidentiality, Integrity and Availability — the three fundamental pillars of information security." },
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
          <TabsTrigger value="quizzes">{t("Quizzes", "Quizzes")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {[
            {
              title: "NIS2 — Diretiva (UE) 2022/2555",
              pts: [
                { pt: "Substitui a NIS1, abrangendo mais setores e entidades", en: "Replaces NIS1, covering more sectors and entities" },
                { pt: "Distingue entidades essenciais e importantes", en: "Distinguishes essential and important entities" },
                { pt: "Obriga notificação de incidentes em 24h (alerta) e 72h (relatório)", en: "Requires incident notification in 24h (alert) and 72h (report)" },
                { pt: "Responsabilização da gestão de topo", en: "Top management accountability" },
                { pt: "Coimas até 10M€ ou 2% do volume de negócios global", en: "Fines up to €10M or 2% of global turnover" },
              ],
            },
            {
              title: "DORA — Regulamento (UE) 2022/2554",
              pts: [
                { pt: "Resiliência operacional digital do setor financeiro", en: "Digital operational resilience of the financial sector" },
                { pt: "Gestão de riscos TIC e testes de resiliência", en: "ICT risk management and resilience testing" },
                { pt: "Gestão de riscos de terceiros TIC", en: "ICT third-party risk management" },
                { pt: "Partilha de informação sobre ameaças", en: "Threat information sharing" },
                { pt: "Aplicável desde janeiro de 2025", en: "Applicable since January 2025" },
              ],
            },
            {
              title: "ISO/IEC 27001:2022",
              pts: [
                { pt: "Norma internacional para SGSI", en: "International standard for ISMS" },
                { pt: "93 controlos no Anexo A (4 temas)", en: "93 controls in Annex A (4 themes)" },
                { pt: "Ciclo PDCA: Plan-Do-Check-Act", en: "PDCA cycle: Plan-Do-Check-Act" },
                { pt: "Certificação reconhecida globalmente", en: "Globally recognized certification" },
                { pt: "Complementada pela ISO 27002 (guia de implementação)", en: "Complemented by ISO 27002 (implementation guide)" },
              ],
            },
            {
              title: "RGPD — Regulamento (UE) 2016/679",
              pts: [
                { pt: "Proteção de dados pessoais na UE", en: "Personal data protection in the EU" },
                { pt: "Direitos dos titulares: acesso, retificação, apagamento", en: "Data subject rights: access, rectification, erasure" },
                { pt: "Obrigação de DPO em certos casos", en: "DPO obligation in certain cases" },
                { pt: "Notificação de violações em 72 horas", en: "Breach notification within 72 hours" },
              ],
            },
            {
              title: t("Quadro Nacional de Segurança do Ciberespaço (QNSC)", "National Cyberspace Security Framework (QNSC)"),
              pts: [
                { pt: "Framework português alinhado com o NIST CSF", en: "Portuguese framework aligned with NIST CSF" },
                { pt: "Publicado pelo CNCS", en: "Published by CNCS" },
                { pt: "5 funções: Identificar, Proteger, Detetar, Responder, Recuperar", en: "5 functions: Identify, Protect, Detect, Respond, Recover" },
              ],
            },
            {
              title: "NIST Cybersecurity Framework (CSF) 2.0",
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
          ].map((leg) => (
            <div key={leg.title} className="rounded-lg border border-border bg-card p-5">
              <h3 className="font-mono font-semibold text-primary mb-3">{leg.title}</h3>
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
        </TabsContent>

        <TabsContent value="quizzes" className="space-y-6 mt-6">
          <QuizCard jsonPath="/quiz-data/nis2.json" titlePt="Quiz NIS2 (50 Perguntas)" titleEn="NIS2 Quiz (50 Questions)" sessionSize={20} />
          <QuizCard jsonPath="/quiz-data/dora.json" titlePt="Quiz DORA (50 Perguntas)" titleEn="DORA Quiz (50 Questions)" sessionSize={20} />
          <QuizCard jsonPath="/quiz-data/iso27001.json" titlePt="Quiz ISO 27001 (50 Perguntas)" titleEn="ISO 27001 Quiz (50 Questions)" sessionSize={20} />
          <div className="mt-6 p-4 rounded-lg border border-border bg-card">
            <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t("Quiz Completo — 1000 Perguntas", "Full Quiz — 1000 Questions")}</h3>
            <p className="text-xs text-muted-foreground mb-3">{t("Perguntas aleatórias de toda a legislação.", "Random questions from all legislation.")}</p>
            <QuizCard jsonPath="/quiz-data/legislacao.json" titlePt="Quiz Legislação" titleEn="Legislation Quiz" sessionSize={20} />
          </div>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck cards={flashcards} titlePt="Flashcards — Legislação" titleEn="Flashcards — Legislation" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
