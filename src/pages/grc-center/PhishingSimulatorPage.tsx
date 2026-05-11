import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, MousePointerClick, ShieldCheck, Users } from "lucide-react";

const KPIS = [
  { pt: "Click rate", en: "Click rate", target: "<10%", descPt: "% que clicou no isco", descEn: "% who clicked the lure" },
  { pt: "Report rate", en: "Report rate", target: ">40%", descPt: "% que reportou ao SOC", descEn: "% who reported to SOC" },
  { pt: "Dwell time", en: "Dwell time", target: "<5 min", descPt: "Tempo médio até reporte", descEn: "Average time until report" },
  { pt: "Repeat clickers", en: "Repeat clickers", target: "<5%", descPt: "Falham ≥3 simulações consecutivas", descEn: "Fail ≥3 consecutive simulations" },
];

const TYPES = [
  { pt: "Bulk phishing — campanhas massivas e genéricas", en: "Bulk phishing — mass generic campaigns" },
  { pt: "Spear phishing — personalizado por OSINT", en: "Spear phishing — OSINT-personalized" },
  { pt: "Whaling — dirigido a executivos (BEC)", en: "Whaling — targeted at executives (BEC)" },
  { pt: "Smishing (SMS) e Vishing (voz)", en: "Smishing (SMS) and Vishing (voice)" },
  { pt: "QRishing — códigos QR maliciosos", en: "QRishing — malicious QR codes" },
];

export default function PhishingSimulatorPage() {
  const { t, pick } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <PageHeader
        eyebrow="GRC · Awareness"
        title={t("Phishing Simulator & Awareness Tracker", "Phishing Simulator & Awareness Tracker")}
        description={t(
          "Programa estruturado de simulação e formação alinhado com NIS2 Art. 21(2)(g) e ISO 27001 A.6.3.",
          "Structured simulation and training program aligned with NIS2 Art. 21(2)(g) and ISO 27001 A.6.3.",
        )}
      />

      <Tabs defaultValue="kpis" className="w-full mt-2">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="kpis">KPIs</TabsTrigger>
          <TabsTrigger value="types">{t("Tipos de phishing", "Phishing types")}</TabsTrigger>
          <TabsTrigger value="program">{t("Programa", "Program")}</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
          <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
        </TabsList>

        <TabsContent value="kpis" className="mt-4">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {KPIS.map((k) => (
              <Panel key={k.en} title={pick(k.pt, k.en)} icon={<MousePointerClick className="h-4 w-4" />}>
                <div className="text-3xl font-bold font-mono text-violet-400 tabular-nums">{k.target}</div>
                <p className="text-xs text-muted-foreground mt-1">{pick(k.descPt, k.descEn)}</p>
              </Panel>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="types" className="mt-4">
          <Panel title={t("Tipologias de simulação", "Simulation typologies")} icon={<Mail className="h-4 w-4" />}>
            <ul className="text-sm space-y-2 text-muted-foreground">
              {TYPES.map((x) => <li key={x.en} className="flex gap-2"><span className="text-primary">›</span>{pick(x.pt, x.en)}</li>)}
            </ul>
          </Panel>
        </TabsContent>

        <TabsContent value="program" className="mt-4 space-y-3">
          <Panel title={t("Programa em 5 fases", "5-phase program")} icon={<ShieldCheck className="h-4 w-4" />}>
            <ol className="text-sm space-y-2 list-decimal list-inside text-muted-foreground">
              <li>{t("Baseline — campanha inicial sem aviso para medir click/report rate de partida.", "Baseline — initial unannounced campaign to measure starting click/report rate.")}</li>
              <li>{t("Formação — módulos curtos (microlearning) + just-in-time training quando o utilizador clica.", "Training — short modules (microlearning) + just-in-time training when the user clicks.")}</li>
              <li>{t("Campanhas mensais com dificuldade crescente e segmentação por departamento.", "Monthly campaigns with growing difficulty and department-level segmentation.")}</li>
              <li>{t("Repeat clickers — plano reforçado, mentoring e controlos compensatórios (MFA forçado, restrição de macros).", "Repeat clickers — enhanced plan, mentoring and compensating controls (forced MFA, macro restriction).")}</li>
              <li>{t("Reporting executivo trimestral e revisão anual da política de awareness.", "Quarterly executive reporting and annual review of the awareness policy.")}</li>
            </ol>
          </Panel>
          <Panel title={t("Conformidade legal", "Legal compliance")} icon={<Users className="h-4 w-4" />}>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• <b>NIS2 Art. 21(2)(g)</b> — {t("práticas básicas de cibersegurança e formação", "basic cyber-hygiene and training")}</li>
              <li>• <b>ISO/IEC 27001:2022 A.6.3</b> — {t("Information security awareness, education and training", "Information security awareness, education and training")}</li>
              <li>• <b>RGPD Art. 6(1)(f)</b> — {t("interesse legítimo com balancing test e política transparente", "legitimate interest with balancing test and transparent policy")}</li>
              <li>• <b>NIST CSF 2.0 PR.AT</b> — Awareness & Training (Protect)</li>
            </ul>
          </Panel>
        </TabsContent>

        <TabsContent value="quiz" className="mt-4">
          <QuizCard jsonPath="/quiz-data/phishing.json" titlePt="Quiz Phishing & Awareness" titleEn="Phishing & Awareness Quiz" sessionSize={10} />
        </TabsContent>

        <TabsContent value="flashcards" className="mt-4">
          <FlashcardDeck jsonPath="/flashcard-data/phishing.json" titlePt="Flashcards — Phishing" titleEn="Flashcards — Phishing" />
        </TabsContent>
      </Tabs>

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
