import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, FileSearch, ShieldCheck, Repeat } from "lucide-react";

const LIFECYCLE = [
  { pt: "Identificação — inventário e classificação por criticidade", en: "Identification — inventory and criticality tiering" },
  { pt: "Due diligence — questionário (SIG/CAIQ), evidências (SOC 2, ISO 27001)", en: "Due diligence — questionnaire (SIG/CAIQ), evidence (SOC 2, ISO 27001)" },
  { pt: "Contratualização — cláusulas de segurança, SLAs, direito a auditoria, exit plan", en: "Contracting — security clauses, SLAs, right to audit, exit plan" },
  { pt: "Onboarding — provisionamento mínimo necessário, segregação", en: "Onboarding — minimum necessary provisioning, segregation" },
  { pt: "Monitorização contínua — security ratings, alertas de breach, reassessments", en: "Continuous monitoring — security ratings, breach alerts, reassessments" },
  { pt: "Offboarding — devolução/destruição de dados (4-eyes), revogação de acessos", en: "Offboarding — data return/destruction (4-eyes), access revocation" },
];

const TIERS = [
  { tier: "Tier 1", pt: "Crítico — acede a dados sensíveis ou suporta processos críticos", en: "Critical — accesses sensitive data or supports critical processes", action: "On-site audit + monitorização contínua" },
  { tier: "Tier 2", pt: "Alto — acesso significativo, dependência operacional", en: "High — significant access, operational dependency", action: "Questionário completo + evidências anuais" },
  { tier: "Tier 3", pt: "Médio — interação limitada com sistemas", en: "Medium — limited interaction with systems", action: "Questionário simplificado bienal" },
  { tier: "Tier 4", pt: "Baixo — sem acesso a dados ou redes", en: "Low — no data or network access", action: "Self-attestation" },
];

export default function TprmCenterPage() {
  const { t, pick } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <PageHeader
        eyebrow="GRC · Supply Chain"
        title={t("TPRM Center — Third-Party Risk Management", "TPRM Center — Third-Party Risk Management")}
        description={t(
          "Gestão de risco de fornecedores alinhada com NIS2 Art. 21(2)(d), ISO 27001:2022 (A.5.19–A.5.22) e DORA Cap. V.",
          "Vendor risk management aligned with NIS2 Art. 21(2)(d), ISO 27001:2022 (A.5.19–A.5.22) and DORA Ch. V.",
        )}
      />

      <Tabs defaultValue="lifecycle" className="w-full mt-2">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="lifecycle">{t("Ciclo de vida", "Lifecycle")}</TabsTrigger>
          <TabsTrigger value="tiering">{t("Tiering", "Tiering")}</TabsTrigger>
          <TabsTrigger value="frameworks">{t("Conformidade", "Compliance")}</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
          <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
        </TabsList>

        <TabsContent value="lifecycle" className="mt-4">
          <Panel title={t("Ciclo de vida TPRM (6 etapas)", "TPRM lifecycle (6 stages)")} icon={<Repeat className="h-4 w-4" />}>
            <ol className="text-sm space-y-2 list-decimal list-inside text-muted-foreground">
              {LIFECYCLE.map((s) => <li key={s.en}>{pick(s.pt, s.en)}</li>)}
            </ol>
          </Panel>
        </TabsContent>

        <TabsContent value="tiering" className="mt-4">
          <Panel title={t("Vendor tiering — profundidade do assessment", "Vendor tiering — assessment depth")} icon={<Building2 className="h-4 w-4" />}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-xs uppercase text-muted-foreground border-b border-border/50">
                  <tr><th className="text-left p-2">Tier</th><th className="text-left p-2">{t("Descrição", "Description")}</th><th className="text-left p-2">{t("Requisito mínimo", "Minimum requirement")}</th></tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {TIERS.map((tt) => (
                    <tr key={tt.tier}>
                      <td className="p-2 font-mono text-violet-400">{tt.tier}</td>
                      <td className="p-2">{pick(tt.pt, tt.en)}</td>
                      <td className="p-2 text-muted-foreground">{tt.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </TabsContent>

        <TabsContent value="frameworks" className="mt-4 space-y-3">
          <Panel title={t("Mapeamento regulatório", "Regulatory mapping")} icon={<ShieldCheck className="h-4 w-4" />}>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• <b>NIS2 Art. 21(2)(d)</b> — {t("segurança da cadeia de fornecimento, incluindo fornecedores diretos.", "supply chain security, including direct suppliers.")}</li>
              <li>• <b>ISO/IEC 27001:2022 A.5.19–A.5.22</b> — {t("política, contratos, gestão da cadeia ICT e mudanças.", "policy, contracts, ICT supply chain and changes.")}</li>
              <li>• <b>DORA Cap. V (Reg. UE 2022/2554)</b> — {t("registry of information, contratos obrigatórios, exit strategies, oversight de CTPP.", "register of information, mandatory contracts, exit strategies, CTPP oversight.")}</li>
              <li>• <b>NIST CSF 2.0 GV.SC</b> — Cybersecurity Supply Chain Risk Management.</li>
            </ul>
          </Panel>
          <Panel title={t("Ferramentas e questionários", "Tools and questionnaires")} icon={<FileSearch className="h-4 w-4" />}>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• SIG (Shared Assessments) — {t("questionário generalista", "general-purpose questionnaire")}</li>
              <li>• CAIQ (Cloud Security Alliance) — {t("foco cloud", "cloud-focused")}</li>
              <li>• SOC 2 Type II — {t("evidência de controlos AICPA", "AICPA controls evidence")}</li>
              <li>• Security ratings — BitSight, SecurityScorecard, RiskRecon</li>
            </ul>
          </Panel>
        </TabsContent>

        <TabsContent value="quiz" className="mt-4">
          <QuizCard jsonPath="/quiz-data/tprm.json" titlePt="Quiz TPRM" titleEn="TPRM Quiz" sessionSize={10} />
        </TabsContent>

        <TabsContent value="flashcards" className="mt-4">
          <FlashcardDeck jsonPath="/flashcard-data/tprm.json" titlePt="Flashcards — TPRM" titleEn="Flashcards — TPRM" />
        </TabsContent>
      </Tabs>

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
