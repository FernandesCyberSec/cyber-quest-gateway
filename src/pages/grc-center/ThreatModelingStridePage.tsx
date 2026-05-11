import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldAlert, Target, Workflow, Layers } from "lucide-react";

const STRIDE = [
  { letter: "S", titlePt: "Spoofing", titleEn: "Spoofing", propPt: "Autenticidade", propEn: "Authenticity", egPt: "Phishing, token theft, ARP spoofing", egEn: "Phishing, token theft, ARP spoofing", mitPt: "MFA, certificados, DMARC/SPF/DKIM", mitEn: "MFA, certificates, DMARC/SPF/DKIM" },
  { letter: "T", titlePt: "Tampering", titleEn: "Tampering", propPt: "Integridade", propEn: "Integrity", egPt: "SQLi, MitM, manipulação de ficheiros", egEn: "SQLi, MitM, file tampering", mitPt: "Input validation, hashes, TLS, code signing", mitEn: "Input validation, hashes, TLS, code signing" },
  { letter: "R", titlePt: "Repudiation", titleEn: "Repudiation", propPt: "Não-Repúdio", propEn: "Non-Repudiation", egPt: "Negar transação, apagar logs", egEn: "Denying a transaction, deleting logs", mitPt: "Logs assinados, audit trail, WORM storage", mitEn: "Signed logs, audit trail, WORM storage" },
  { letter: "I", titlePt: "Information Disclosure", titleEn: "Information Disclosure", propPt: "Confidencialidade", propEn: "Confidentiality", egPt: "Bucket S3 público, error verboso", egEn: "Public S3 bucket, verbose errors", mitPt: "TLS, encryption-at-rest, ACLs, DLP", mitEn: "TLS, encryption-at-rest, ACLs, DLP" },
  { letter: "D", titlePt: "Denial of Service", titleEn: "Denial of Service", propPt: "Disponibilidade", propEn: "Availability", egPt: "DDoS volumétrico, ReDoS", egEn: "Volumetric DDoS, ReDoS", mitPt: "WAF, rate limiting, CDN, autoscaling", mitEn: "WAF, rate limiting, CDN, autoscaling" },
  { letter: "E", titlePt: "Elevation of Privilege", titleEn: "Elevation of Privilege", propPt: "Autorização", propEn: "Authorization", egPt: "Sudo abuse, IDOR, JWT none-alg", egEn: "Sudo abuse, IDOR, JWT none-alg", mitPt: "Least privilege, RBAC/ABAC, sandboxing", mitEn: "Least privilege, RBAC/ABAC, sandboxing" },
];

export default function ThreatModelingStridePage() {
  const { t, pick } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <PageHeader
        eyebrow="GRC · Secure Design"
        title="Threat Modeling — STRIDE / PASTA"
        description={t(
          "Modelação de ameaças shift-left para identificar e mitigar riscos no design de sistemas.",
          "Shift-left threat modeling to identify and mitigate risks during system design.",
        )}
      />

      <Tabs defaultValue="stride" className="w-full mt-2">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="stride">STRIDE</TabsTrigger>
          <TabsTrigger value="process">{t("Processo", "Process")}</TabsTrigger>
          <TabsTrigger value="frameworks">{t("Comparação", "Comparison")}</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
          <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
        </TabsList>

        <TabsContent value="stride" className="mt-4">
          <div className="grid gap-3 md:grid-cols-2">
            {STRIDE.map((s) => (
              <Panel key={s.letter} title={`${s.letter} — ${pick(s.titlePt, s.titleEn)}`} icon={<ShieldAlert className="h-4 w-4" />}>
                <p className="text-xs text-muted-foreground"><b>{t("Propriedade violada", "Violated property")}:</b> {pick(s.propPt, s.propEn)}</p>
                <p className="text-xs text-muted-foreground mt-1"><b>{t("Exemplos", "Examples")}:</b> {pick(s.egPt, s.egEn)}</p>
                <p className="text-xs text-emerald-400 mt-1"><b>{t("Mitigação", "Mitigation")}:</b> {pick(s.mitPt, s.mitEn)}</p>
              </Panel>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="process" className="mt-4">
          <Panel title={t("Processo recomendado (4 passos)", "Recommended process (4 steps)")} icon={<Workflow className="h-4 w-4" />}>
            <ol className="text-sm space-y-2 list-decimal list-inside text-muted-foreground">
              <li>{t("Modelar o sistema com um Data Flow Diagram (DFD): entidades, processos, datastores e trust boundaries.", "Model the system with a Data Flow Diagram (DFD): entities, processes, datastores and trust boundaries.")}</li>
              <li>{t("Aplicar STRIDE-per-Interaction a cada par de elementos atravessando uma trust boundary.", "Apply STRIDE-per-Interaction to each pair of elements crossing a trust boundary.")}</li>
              <li>{t("Classificar e priorizar (DREAD / risk matrix) e mapear para MITRE ATT&CK quando aplicável.", "Rank and prioritize (DREAD / risk matrix) and map to MITRE ATT&CK when applicable.")}</li>
              <li>{t("Definir mitigações, owners e re-avaliar a cada mudança arquitetural significativa.", "Define mitigations, owners and re-assess at every significant architectural change.")}</li>
            </ol>
          </Panel>
        </TabsContent>

        <TabsContent value="frameworks" className="mt-4">
          <Panel title={t("STRIDE vs PASTA vs OCTAVE", "STRIDE vs PASTA vs OCTAVE")} icon={<Layers className="h-4 w-4" />}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-xs uppercase text-muted-foreground border-b border-border/50">
                  <tr><th className="text-left p-2">Framework</th><th className="text-left p-2">{t("Foco", "Focus")}</th><th className="text-left p-2">{t("Quando usar", "When to use")}</th></tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  <tr><td className="p-2 font-mono">STRIDE</td><td className="p-2">{t("Categorização técnica de ameaças", "Technical threat categorization")}</td><td className="p-2">{t("Design de software/produto", "Software/product design")}</td></tr>
                  <tr><td className="p-2 font-mono">PASTA</td><td className="p-2">{t("7 fases risk-centric ligadas a impacto de negócio", "7 risk-centric stages tied to business impact")}</td><td className="p-2">{t("Apps críticas e regulamentadas", "Critical and regulated apps")}</td></tr>
                  <tr><td className="p-2 font-mono">OCTAVE</td><td className="p-2">{t("Avaliação organizacional ampla", "Broad organizational assessment")}</td><td className="p-2">{t("Programas enterprise", "Enterprise programs")}</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground mt-3 flex gap-2"><Target className="h-4 w-4 mt-0.5 shrink-0" />{t("Boa prática: combinar STRIDE (categoria) + ATT&CK (TTP) + DREAD (priorização).", "Best practice: combine STRIDE (category) + ATT&CK (TTP) + DREAD (prioritization).")}</p>
          </Panel>
        </TabsContent>

        <TabsContent value="quiz" className="mt-4">
          <QuizCard jsonPath="/quiz-data/stride.json" titlePt="Quiz STRIDE" titleEn="STRIDE Quiz" sessionSize={10} />
        </TabsContent>

        <TabsContent value="flashcards" className="mt-4">
          <FlashcardDeck jsonPath="/flashcard-data/stride.json" titlePt="Flashcards — STRIDE" titleEn="Flashcards — STRIDE" />
        </TabsContent>
      </Tabs>

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
