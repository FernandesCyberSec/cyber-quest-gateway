import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { StrideQuizCard } from "@/components/StrideQuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldAlert, Target, Workflow, Layers, ExternalLink } from "lucide-react";

type AttackRef = { id: string; namePt: string; nameEn: string };

const STRIDE: Array<{
  letter: string;
  titlePt: string; titleEn: string;
  propPt: string; propEn: string;
  egPt: string; egEn: string;
  mitPt: string; mitEn: string;
  attack: AttackRef[];
}> = [
  {
    letter: "S", titlePt: "Spoofing", titleEn: "Spoofing",
    propPt: "Autenticidade", propEn: "Authenticity",
    egPt: "Phishing, token theft, ARP spoofing", egEn: "Phishing, token theft, ARP spoofing",
    mitPt: "MFA, certificados, DMARC/SPF/DKIM", mitEn: "MFA, certificates, DMARC/SPF/DKIM",
    attack: [
      { id: "T1566", namePt: "Phishing", nameEn: "Phishing" },
      { id: "T1078", namePt: "Valid Accounts", nameEn: "Valid Accounts" },
      { id: "T1557", namePt: "Adversary-in-the-Middle", nameEn: "Adversary-in-the-Middle" },
      { id: "T1556", namePt: "Modify Authentication Process", nameEn: "Modify Authentication Process" },
    ],
  },
  {
    letter: "T", titlePt: "Tampering", titleEn: "Tampering",
    propPt: "Integridade", propEn: "Integrity",
    egPt: "SQLi, MitM, manipulação de ficheiros", egEn: "SQLi, MitM, file tampering",
    mitPt: "Input validation, hashes, TLS, code signing", mitEn: "Input validation, hashes, TLS, code signing",
    attack: [
      { id: "T1565", namePt: "Data Manipulation", nameEn: "Data Manipulation" },
      { id: "T1190", namePt: "Exploit Public-Facing Application", nameEn: "Exploit Public-Facing Application" },
      { id: "T1554", namePt: "Compromise Host Software Binary", nameEn: "Compromise Host Software Binary" },
      { id: "T1195", namePt: "Supply Chain Compromise", nameEn: "Supply Chain Compromise" },
    ],
  },
  {
    letter: "R", titlePt: "Repudiation", titleEn: "Repudiation",
    propPt: "Não-Repúdio", propEn: "Non-Repudiation",
    egPt: "Negar transação, apagar logs", egEn: "Denying a transaction, deleting logs",
    mitPt: "Logs assinados, audit trail, WORM storage", mitEn: "Signed logs, audit trail, WORM storage",
    attack: [
      { id: "T1070", namePt: "Indicator Removal", nameEn: "Indicator Removal" },
      { id: "T1070.001", namePt: "Clear Windows Event Logs", nameEn: "Clear Windows Event Logs" },
      { id: "T1070.002", namePt: "Clear Linux/Mac Logs", nameEn: "Clear Linux or Mac System Logs" },
      { id: "T1562.002", namePt: "Disable Windows Event Logging", nameEn: "Disable Windows Event Logging" },
    ],
  },
  {
    letter: "I", titlePt: "Information Disclosure", titleEn: "Information Disclosure",
    propPt: "Confidencialidade", propEn: "Confidentiality",
    egPt: "Bucket S3 público, error verboso", egEn: "Public S3 bucket, verbose errors",
    mitPt: "TLS, encryption-at-rest, ACLs, DLP", mitEn: "TLS, encryption-at-rest, ACLs, DLP",
    attack: [
      { id: "T1530", namePt: "Data from Cloud Storage", nameEn: "Data from Cloud Storage" },
      { id: "T1213", namePt: "Data from Information Repositories", nameEn: "Data from Information Repositories" },
      { id: "T1041", namePt: "Exfiltration over C2", nameEn: "Exfiltration Over C2 Channel" },
      { id: "T1552", namePt: "Unsecured Credentials", nameEn: "Unsecured Credentials" },
    ],
  },
  {
    letter: "D", titlePt: "Denial of Service", titleEn: "Denial of Service",
    propPt: "Disponibilidade", propEn: "Availability",
    egPt: "DDoS volumétrico, ReDoS", egEn: "Volumetric DDoS, ReDoS",
    mitPt: "WAF, rate limiting, CDN, autoscaling", mitEn: "WAF, rate limiting, CDN, autoscaling",
    attack: [
      { id: "T1498", namePt: "Network Denial of Service", nameEn: "Network Denial of Service" },
      { id: "T1499", namePt: "Endpoint Denial of Service", nameEn: "Endpoint Denial of Service" },
      { id: "T1486", namePt: "Data Encrypted for Impact", nameEn: "Data Encrypted for Impact" },
      { id: "T1485", namePt: "Data Destruction", nameEn: "Data Destruction" },
    ],
  },
  {
    letter: "E", titlePt: "Elevation of Privilege", titleEn: "Elevation of Privilege",
    propPt: "Autorização", propEn: "Authorization",
    egPt: "Sudo abuse, IDOR, JWT none-alg", egEn: "Sudo abuse, IDOR, JWT none-alg",
    mitPt: "Least privilege, RBAC/ABAC, sandboxing", mitEn: "Least privilege, RBAC/ABAC, sandboxing",
    attack: [
      { id: "T1068", namePt: "Exploitation for Privilege Escalation", nameEn: "Exploitation for Privilege Escalation" },
      { id: "T1548", namePt: "Abuse Elevation Control Mechanism", nameEn: "Abuse Elevation Control Mechanism" },
      { id: "T1134", namePt: "Access Token Manipulation", nameEn: "Access Token Manipulation" },
      { id: "T1098", namePt: "Account Manipulation", nameEn: "Account Manipulation" },
    ],
  },
];

function attackUrl(id: string) {
  const [base, sub] = id.split(".");
  return sub
    ? `https://attack.mitre.org/techniques/${base}/${sub}/`
    : `https://attack.mitre.org/techniques/${base}/`;
}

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
                <div className="mt-3 pt-3 border-t border-border/40">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground/70 font-mono mb-1.5">
                    {t("MITRE ATT&CK", "MITRE ATT&CK")}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {s.attack.map((a) => (
                      <a
                        key={a.id}
                        href={attackUrl(a.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={pick(a.namePt, a.nameEn)}
                        className="inline-flex items-center gap-1 rounded-md border border-cyber-blue/30 bg-cyber-blue/10 px-2 py-0.5 text-[11px] font-mono text-cyber-blue hover:bg-cyber-blue/20 hover:border-cyber-blue/50 transition-colors"
                      >
                        {a.id} <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    ))}
                  </div>
                </div>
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
