import { useState, useRef, useEffect, useCallback, useMemo, lazy, Suspense } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Send, Download, Trash2, Loader2, Shield, ShieldCheck, Sparkles, AlertTriangle, X, GraduationCap, Briefcase, BookOpen, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

async function getAuthHeader(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error("auth_required");
  return `Bearer ${token}`;
}


const ReactMarkdown = lazy(() => import("react-markdown"));

type Msg = { role: "user" | "assistant"; content: string };
type Category = { id: string; labelPt: string; labelEn: string; color: string; questionsPt: string[]; questionsEn: string[] };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/kordelio-chat`;
const DISCLAIMER_KEY = "kordelio_disclaimer_v1";

const CATEGORIES: Category[] = [
  {
    id: "grc",
    labelPt: "GRC & Frameworks",
    labelEn: "GRC & Frameworks",
    color: "violet",
    questionsPt: [
      "O que é a norma ISO 27001 e como se obtém certificação?",
      "Como funciona o NIST CSF 2.0?",
      "Diferenças entre ISO 27001 e SOC 2.",
      "O que é um SoA (Statement of Applicability)?",
    ],
    questionsEn: [
      "What is ISO 27001 and how do I get certified?",
      "How does NIST CSF 2.0 work?",
      "Differences between ISO 27001 and SOC 2.",
      "What is a Statement of Applicability (SoA)?",
    ],
  },
  {
    id: "legal",
    labelPt: "RGPD & Legislação",
    labelEn: "GDPR & Legislation",
    color: "amber",
    questionsPt: [
      "Quais os direitos do titular dos dados ao abrigo do RGPD?",
      "O que muda com a Diretiva NIS2 em Portugal?",
      "Como reportar um incidente à CNCS e à CNPD?",
      "O que é a Lei do Cibercrime portuguesa?",
    ],
    questionsEn: [
      "What rights does a data subject have under GDPR?",
      "What changes with the NIS2 Directive in Portugal?",
      "How to report an incident to CNCS and CNPD?",
      "What is the Portuguese Cybercrime Law?",
    ],
  },
  {
    id: "osint",
    labelPt: "OSINT",
    labelEn: "OSINT",
    color: "emerald",
    questionsPt: [
      "Que limites legais devo respeitar em investigações OSINT?",
      "Como fazer footprint de domínios sem violar leis?",
      "O que é o MITRE ATT&CK e como o usar em threat intel?",
      "Como pesquisar IOCs de forma ética?",
    ],
    questionsEn: [
      "What legal limits must I respect in OSINT investigations?",
      "How to footprint domains without breaking laws?",
      "What is MITRE ATT&CK and how to use it in threat intel?",
      "How to search IOCs ethically?",
    ],
  },
  {
    id: "secops",
    labelPt: "SecOps & Resposta",
    labelEn: "SecOps & Response",
    color: "primary",
    questionsPt: [
      "O que é um SIEM e como escolher um?",
      "Diferença entre EDR, XDR e MDR.",
      "Como construir um playbook de Incident Response?",
      "O que é defesa em profundidade?",
    ],
    questionsEn: [
      "What is a SIEM and how to choose one?",
      "Difference between EDR, XDR and MDR.",
      "How to build an Incident Response playbook?",
      "What is defense in depth?",
    ],
  },
  {
    id: "pentest",
    labelPt: "Pentest & Defesa",
    labelEn: "Pentest & Defense",
    color: "rose",
    questionsPt: [
      "O que é o OWASP Top 10 (versão atual)?",
      "Como funciona o modelo Zero Trust?",
      "Explica a diferença entre IDS e IPS.",
      "Como prevenir ransomware numa organização?",
    ],
    questionsEn: [
      "What is the OWASP Top 10 (current version)?",
      "How does the Zero Trust model work?",
      "Explain the difference between IDS and IPS.",
      "How to prevent ransomware in an organization?",
    ],
  },
];

const CATEGORY_STYLES: Record<string, string> = {
  violet: "border-violet-400/40 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20",
  amber: "border-amber-400/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20",
  emerald: "border-emerald-400/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20",
  primary: "border-primary/40 bg-primary/10 text-primary hover:bg-primary/20",
  rose: "border-rose-400/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20",
};

type StudyTopic = "iso27001" | "iso27001-la" | "iso22301" | "iso27005-rm" | "nis2" | "nis2-lead-implementer" | "itil5" | "rgpd" | "comptia-secplus" | "wazuh";
type ActiveMode =
  | { kind: "default" }
  | { kind: "study"; topic: StudyTopic; label: string }
  | { kind: "interview" };

export default function KordelioPage() {
  const { t, lang, pick, pickAny } = useLang();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticatingAdmin, setIsAuthenticatingAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState<string | null>(null);
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0].id);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(true);
  const [mode, setMode] = useState<ActiveMode>({ kind: "default" });
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      setDisclaimerAccepted(localStorage.getItem(DISCLAIMER_KEY) === "1");
    } catch {
      setDisclaimerAccepted(true);
    }
  }, []);

  const acceptDisclaimer = useCallback(() => {
    try { localStorage.setItem(DISCLAIMER_KEY, "1"); } catch { /* ignore */ }
    setDisclaimerAccepted(true);
  }, []);

  const currentCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategory) ?? CATEGORIES[0],
    [activeCategory],
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(async (override?: string, overrideMode?: ActiveMode, replaceHistory?: Msg[]) => {
    const text = (override ?? input).trim();
    if (!text || isLoading) return;
    if (!disclaimerAccepted) {
      toast.warning(t("Aceita o aviso antes de continuar.", "Please accept the notice first."));
      return;
    }

    const activeMode = overrideMode ?? mode;
    const baseHistory = replaceHistory ?? messages;
    const userMsg: Msg = { role: "user", content: text };
    const nextMessages = [...baseHistory, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    let assistantSoFar = "";

    try {
      const body: Record<string, unknown> = {
        messages: nextMessages,
        nonce: (typeof crypto !== "undefined" && "randomUUID" in crypto)
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
      };
      if (adminPassword) body.adminPassword = adminPassword;
      if (activeMode.kind === "study") {
        body.mode = "study";
        body.topic = activeMode.topic;
      } else if (activeMode.kind === "interview") {
        body.mode = "interview";
      }

      const authz = await getAuthHeader();
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          Authorization: authz,
        },
        body: JSON.stringify(body),
      });


      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.error || `Error ${resp.status}`);
      }

      if (adminPassword && resp.headers.get("X-Kordelio-Admin") !== "true") {
        setAdminPassword(null);
        throw new Error(t("Password de autorização inválida.", "Invalid authorization password."));
      }

      if (!resp.body) throw new Error("No stream body");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantSoFar += content;
              const snapshot = assistantSoFar;
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                if (last?.role === "assistant") {
                  return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: snapshot } : m));
                }
                return [...prev, { role: "assistant", content: snapshot }];
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    } catch (e) {
      const raw = e instanceof Error ? e.message : "";
      const msg = raw === "auth_required"
        ? t("Inicia sessão para usar o Kordelio.", "Sign in to use Kordelio.")
        : (raw || t("Erro ao contactar o Kordelio.", "Error contacting Kordelio."));
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages, t, adminPassword, disclaimerAccepted, mode]);

  const startStudy = useCallback((topic: StudyTopic, labelPt: string, labelEn: string) => {
    if (isLoading) return;
    const label = pick(labelPt, labelEn);
    setMode({ kind: "study", topic, label });
    const kickoff = pick(
      `Inicia agora um NOVO ciclo pedagógico sobre ${labelPt}, no estilo de exame oficial. Gera perguntas inéditas e diferentes de qualquer sessão anterior.`,
      `Start a NEW pedagogical cycle on ${labelEn}, in official-exam style. Generate fresh questions, different from any previous session.`,
    );
    void sendMessage(kickoff, { kind: "study", topic, label }, []);
  }, [isLoading, pick, sendMessage]);

  const startInterview = useCallback(() => {
    if (isLoading) return;
    setMode({ kind: "interview" });
    const kickoff = pick(
      "Inicia uma NOVA simulação de entrevista para uma vaga sénior em GRC / Auditoria de Cibersegurança. As perguntas devem ser inéditas e diferentes de qualquer simulação anterior.",
      "Start a NEW interview simulation for a senior GRC / Cybersecurity Audit role. Questions must be fresh and different from any previous simulation.",
    );
    void sendMessage(kickoff, { kind: "interview" }, []);
  }, [isLoading, pick, sendMessage]);

  const exitMode = useCallback(() => {
    setMode({ kind: "default" });
    setMessages([]);
    toast.info(t("Modo terminado.", "Mode ended."));
  }, [t]);

  const refreshMode = useCallback(() => {
    if (isLoading) return;
    if (mode.kind === "study") {
      const labelPt = `Estudar ${mode.label}`;
      const labelEn = `Study ${mode.label}`;
      startStudy(mode.topic, labelPt, labelEn);
      toast.info(t("Novas perguntas geradas.", "Fresh questions generated."));
    } else if (mode.kind === "interview") {
      startInterview();
      toast.info(t("Nova entrevista iniciada.", "New interview started."));
    }
  }, [isLoading, mode, startStudy, startInterview, t]);


  const handleAdminAuth = useCallback(async () => {
    if (!passwordInput || isAuthenticatingAdmin) return;
    setIsAuthenticatingAdmin(true);
    try {
      const candidate = passwordInput;
      const authz = await getAuthHeader();
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          Authorization: authz,
        },
        body: JSON.stringify({ action: "validate_admin_password", adminPassword: candidate }),
      });

      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.isAdmin) {
        throw new Error(t("Password de autorização incorreta.", "Incorrect authorization password."));
      }
      setAdminPassword(candidate);
      setShowPasswordPrompt(false);
      setPasswordInput("");
      toast.success(t("Modo administrador ativado.", "Admin mode activated."));
    } catch (e) {
      setAdminPassword(null);
      const raw = e instanceof Error ? e.message : "";
      const msg = raw === "auth_required"
        ? t("Inicia sessão para usar o Kordelio.", "Sign in to use Kordelio.")
        : (raw || t("Falha ao validar a password.", "Failed to validate password."));
      toast.error(msg);
    } finally {
      setIsAuthenticatingAdmin(false);
    }
  }, [passwordInput, isAuthenticatingAdmin, t]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    } else if (e.key === "Escape" && messages.length > 0) {
      setMessages([]);
    }
  }, [sendMessage, messages.length]);

  const downloadPdf = useCallback(async () => {
    if (messages.length === 0) return;
    const [{ jsPDF }, { addPdfFooter }] = await Promise.all([
      import("jspdf"),
      import("@/shared/lib/pdfFooter"),
    ]);
    const doc = new jsPDF();
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 15;
    const maxW = pageW - margin * 2;
    // Reserve bottom space for disclaimer + signature.
    const bottomReserve = 22;
    let y = 20;

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Kordelio — CyberPro Student", margin, y);
    y += 10;
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text(new Date().toLocaleString(), margin, y);
    y += 12;

    messages.forEach((m) => {
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      const label = m.role === "user" ? t("Utilizador", "User") : "Kordelio";
      if (y > pageH - bottomReserve - 12) { doc.addPage(); y = 20; }
      doc.text(`${label}:`, margin, y);
      y += 6;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      const cleaned = m.content.replace(/\*\*/g, "").replace(/\*/g, "");
      const lines = doc.splitTextToSize(cleaned, maxW);
      for (const line of lines) {
        if (y > pageH - bottomReserve) { doc.addPage(); y = 20; }
        doc.text(line, margin, y);
        y += 5;
      }
      y += 6;
    });

    addPdfFooter(doc, { title: "Kordelio", lang });
    doc.save("kordelio-conversa.pdf");
  }, [messages, t, lang]);

  const suggestions = pickAny(currentCategory.questionsPt, currentCategory.questionsEn);

  return (
    <div className="max-w-4xl mx-auto flex flex-col px-1 sm:px-0" style={{ height: "calc(100dvh - 6rem)" }}>
      {/* Hero header */}
      <header className="relative mb-3 sm:mb-4 overflow-hidden rounded-xl sm:rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card/70 to-violet-500/15 backdrop-blur p-3 sm:p-5 shadow-[0_0_40px_-10px_hsl(var(--primary)/0.3)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.2),transparent_60%)] pointer-events-none" aria-hidden="true" />
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="relative flex items-start justify-between gap-3 sm:gap-4 flex-wrap">
          <div className="flex items-center gap-3 sm:gap-6 min-w-0">
            <div className="relative h-14 w-14 sm:h-[7.8rem] sm:w-[7.8rem] rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary/20 to-violet-500/20 ring-2 ring-primary/40 flex items-center justify-center overflow-visible shrink-0 shadow-[0_0_25px_-5px_hsl(var(--primary)/0.5)]">
              <img
                src="/icons/kordelio-helmet-96.webp"
                alt={t("Capacete do Kordelio com chapéu de estudante", "Kordelio helmet with student cap")}
                className="h-12 w-12 sm:h-[6.85rem] sm:w-[6.85rem] object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
                width={110}
                height={110}
                loading="eager"
              />
              <span className="absolute -bottom-1 -right-1 h-3 w-3 sm:h-4 sm:w-4 rounded-full bg-emerald-500 ring-2 ring-background" aria-label={t("Disponível", "Online")} title={t("Disponível", "Online")} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-4xl font-bold text-foreground tracking-tight">Kordelio</h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] sm:text-[12px] font-mono uppercase tracking-wider text-primary">
                  <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> AI · 5.2
                </span>
              </div>
              <p className="text-xs sm:text-lg text-muted-foreground mt-1 sm:mt-2 max-w-md leading-snug">
                {t("O teu mentor de cibersegurança 24/7 — pergunta-me sobre RGPD, NIS2, OSINT, SecOps ou pentest e muito mais.",
                   "Your 24/7 cybersecurity mentor — ask me about GDPR, NIS2, OSINT, SecOps, pentest and much more.")}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {!adminPassword ? (
              showPasswordPrompt ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && void handleAdminAuth()}
                    placeholder={t("Password admin", "Admin password")}
                    aria-label={t("Password de administrador", "Admin password")}
                    className="rounded-lg border border-border bg-background px-2 py-1 text-xs w-40 sm:w-52 focus:outline-none focus:ring-1 focus:ring-primary/50"
                  />
                  <button onClick={() => void handleAdminAuth()} disabled={isAuthenticatingAdmin} className="rounded-lg border border-border px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors disabled:opacity-50" aria-label={t("Validar", "Validate")}>
                    {isAuthenticatingAdmin ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Shield className="h-3.5 w-3.5" />}
                  </button>
                  <button onClick={() => { setShowPasswordPrompt(false); setPasswordInput(""); }} className="rounded-lg border border-border px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors" aria-label={t("Cancelar", "Cancel", "Annuler")}>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button onClick={() => setShowPasswordPrompt(true)} className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors" title="Admin" aria-label="Admin">
                  <Shield className="h-3.5 w-3.5" />
                </button>
              )
            ) : (
              <button onClick={() => { setAdminPassword(null); toast.info(t("Modo administrador desativado.", "Admin mode deactivated.")); }} className="flex items-center gap-1.5 rounded-lg border border-primary/50 bg-primary/10 px-3 py-1.5 text-xs text-primary hover:bg-primary/20 transition-colors" aria-label="Admin ON">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Admin</span>
              </button>
            )}
            {messages.length > 0 && (
              <>
                <button
                  onClick={() => void downloadPdf()}
                  className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  title={t("Descarregar PDF", "Download PDF")}
                  aria-label={t("Descarregar conversa em PDF", "Download conversation as PDF")}
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">PDF</span>
                </button>
                <button
                  onClick={() => setMessages([])}
                  className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  title={t("Limpar conversa (Esc)", "Clear conversation (Esc)")}
                  aria-label={t("Limpar conversa", "Clear conversation")}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* RGPD / AI disclaimer */}
      {!disclaimerAccepted && (
        <div role="alertdialog" aria-labelledby="kordelio-disclaimer-title" className="mb-3 rounded-xl border border-amber-400/40 bg-amber-500/10 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1 text-sm">
              <h2 id="kordelio-disclaimer-title" className="font-semibold text-amber-200 mb-1">
                {t("Antes de começares", "Before you start")}
              </h2>
              <ul className="list-disc list-inside space-y-1 text-amber-100/90 text-[13px]">
                <li>{t("Não partilhes dados pessoais reais (teus ou de terceiros) — RGPD art. 5(1)(c).",
                       "Do not share real personal data (yours or others') — GDPR art. 5(1)(c).")}</li>
                <li>{t("As respostas são geradas por IA e podem conter erros. Valida sempre com fontes oficiais.",
                       "Responses are AI-generated and may contain errors. Always verify with official sources.")}</li>
                <li>{t("As mensagens são processadas por um modelo de linguagem para responder à pergunta.",
                       "Messages are processed by a language model to answer your question.")}</li>
              </ul>
              <button
                onClick={acceptDisclaimer}
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-amber-950 hover:bg-amber-400 transition-colors"
              >
                {t("Compreendi e aceito", "I understand and accept")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Master Auditor — Quick action bar */}
      <div className="mb-3 rounded-2xl border border-border/60 bg-card/50 backdrop-blur p-3 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 mr-1 text-xs font-mono uppercase tracking-wider text-muted-foreground">
          <GraduationCap className="h-3.5 w-3.5" />
          {t("Modo Explicador", "Study Mode")}:
        </div>
        {([
          { id: "iso27001",         pt: "Estudar ISO 27001",        en: "Study ISO 27001" },
          { id: "nis2",             pt: "Estudar NIS2",             en: "Study NIS2" },
          { id: "nis2-lead-implementer", pt: "Estudar NIS2 Lead Implementer", en: "Study NIS2 Lead Implementer" },
          { id: "itil5",            pt: "Estudar ITIL 5",           en: "Study ITIL 5" },
          { id: "rgpd",             pt: "Estudar RGPD",             en: "Study GDPR" },
          { id: "comptia-secplus",  pt: "Estudar CompTIA Security+", en: "Study CompTIA Security+" },
          { id: "iso27001-la",      pt: "Estudar ISO 27001 LA",     en: "Study ISO 27001 LA" },
          { id: "iso22301",         pt: "Estudar ISO 22301",        en: "Study ISO 22301" },
          { id: "iso27005-rm",      pt: "Estudar ISO 27005 RM",     en: "Study ISO 27005 RM" },
          { id: "wazuh",            pt: "Estudar Wazuh",            en: "Study Wazuh" },
        ] as const).map((s) => {
          const active = mode.kind === "study" && mode.topic === s.id;
          return (
            <button
              key={s.id}
              type="button"
              disabled={isLoading}
              onClick={() => startStudy(s.id, s.pt, s.en)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all disabled:opacity-50 ${
                active
                  ? "border-violet-400/60 bg-violet-500/15 text-violet-200"
                  : "border-violet-400/30 bg-violet-500/5 text-violet-300 hover:bg-violet-500/15"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              {pick(s.pt, s.en)}
            </button>
          );
        })}
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            disabled={isLoading}
            onClick={startInterview}
            className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-bold transition-all disabled:opacity-50 ${
              mode.kind === "interview"
                ? "border-amber-400/80 bg-gradient-to-r from-amber-500/30 to-amber-400/20 text-amber-100 shadow-[0_0_20px_-3px_hsl(var(--gold)/0.5)]"
                : "border-amber-400/50 bg-gradient-to-r from-amber-500/15 to-amber-400/10 text-amber-200 hover:from-amber-500/25 hover:to-amber-400/20"
            }`}
            title={t("Simular entrevista de emprego em GRC/Auditoria", "Simulate a GRC/Audit job interview")}
          >
            <Briefcase className="h-3.5 w-3.5" />
            {t("Simular Entrevista GRC/Auditoria", "Simulate GRC/Audit Interview")}
          </button>
          {mode.kind !== "default" && (
            <button
              type="button"
              onClick={exitMode}
              disabled={isLoading}
              aria-label={t("Sair do modo", "Exit mode")}
              className="rounded-full border border-border bg-background/60 p-1.5 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {mode.kind !== "default" && (
        <div className="mb-2 flex items-center gap-2 flex-wrap">
          <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wider ${
            mode.kind === "interview"
              ? "border border-amber-400/50 bg-amber-500/10 text-amber-200"
              : "border border-violet-400/40 bg-violet-500/10 text-violet-200"
          }`}>
            {mode.kind === "interview" ? <Briefcase className="h-3.5 w-3.5" /> : <GraduationCap className="h-3.5 w-3.5" />}
            {mode.kind === "interview"
              ? t("Modo Entrevista — Master Auditor Kordelio (CISO/RH)", "Interview Mode — Master Auditor Kordelio (CISO/HR)")
              : `${t("Modo Estudo", "Study Mode")} · ${mode.label}`}
          </div>
          <button
            type="button"
            onClick={refreshMode}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-primary hover:bg-primary/20 transition-all disabled:opacity-50"
            title={t("Gerar novas perguntas (IA)", "Generate fresh questions (AI)")}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
            {t("Atualizar", "Refresh")}
          </button>
        </div>
      )}

      {/* Messages */}
      <div
        className={`flex-1 overflow-y-auto rounded-2xl border border-border/60 bg-card/40 backdrop-blur p-4 mb-4 ${
          mode.kind === "interview" ? "interview-mode-frame" : ""
        }`}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label={t("Conversa com Kordelio", "Conversation with Kordelio")}
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-8">
            <h2 className="text-xl font-bold text-foreground">
              {t("Olá! Em que te posso ajudar?", "Hi! How can I help you?")}
            </h2>
            <p className="text-sm text-muted-foreground max-w-lg">
              {t("Escolhe uma categoria e clica numa pergunta sugerida, ou escreve a tua própria.",
                 "Pick a category and click a suggested question, or type your own.")}
            </p>

            {/* Category tabs */}
            <div className="flex flex-wrap justify-center gap-2 mt-2" role="tablist" aria-label={t("Categorias", "Categories")}>
              {CATEGORIES.map((c) => {
                const active = c.id === activeCategory;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(c.id)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? CATEGORY_STYLES[c.color]
                        : "border-border/60 bg-background/40 text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    {pick(c.labelPt, c.labelEn)}
                  </button>
                );
              })}
            </div>

            {/* Suggested questions */}
            <div className="grid sm:grid-cols-2 gap-2 mt-3 w-full max-w-2xl">
              {suggestions.map((q) => (
                <button
                  key={q}
                  onClick={() => { setInput(q); inputRef.current?.focus(); }}
                  className="text-left rounded-xl border border-border/50 bg-card/60 px-4 py-3 text-sm text-foreground/85 hover:border-primary/50 hover:bg-primary/5 hover:text-foreground transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} gap-2`}>
                {m.role === "assistant" && (
                  <div className="h-8 w-8 mt-1 shrink-0 rounded-lg bg-primary/10 ring-1 ring-primary/20 flex items-center justify-center overflow-hidden">
                    <img src="/icons/kordelio-helmet-48.webp" alt="" className="h-6 w-6" width={24} height={24} aria-hidden="true" />
                  </div>
                )}
                <div
                  className={`max-w-[92%] sm:max-w-[85%] rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 text-sm shadow-sm ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground whitespace-pre-wrap rounded-br-sm break-words"
                      : "bg-muted/80 text-foreground border border-border/40 rounded-bl-sm"
                  }`}
                >
                  {m.role === "assistant" ? (
                    <Suspense fallback={<span className="whitespace-pre-wrap">{m.content}</span>}>
                      <div className="prose prose-sm dark:prose-invert max-w-none text-foreground [&_*]:text-foreground [&_p]:mb-2 [&_ul]:mb-2 [&_ol]:mb-2 [&_li]:mb-0.5 [&_h1]:text-base [&_h2]:text-sm [&_h3]:text-sm [&_h1]:font-bold [&_h2]:font-semibold [&_h3]:font-semibold [&_strong]:text-foreground [&_code]:bg-background/60 [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_code]:text-foreground [&_pre]:bg-background/60 [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_a]:text-primary [&_a]:underline break-words">
                        <ReactMarkdown>{m.content}</ReactMarkdown>
                      </div>
                    </Suspense>
                  ) : (
                    m.content
                  )}
                </div>
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex justify-start gap-2">
                <div className="h-8 w-8 mt-1 shrink-0 rounded-lg bg-primary/10 ring-1 ring-primary/20 flex items-center justify-center overflow-hidden">
                  <img src="/icons/kordelio-helmet-48.webp" alt="" className="h-6 w-6" width={24} height={24} aria-hidden="true" />
                </div>
                <div className="bg-muted/80 border border-border/40 rounded-2xl rounded-bl-sm px-4 py-3 inline-flex items-center gap-2">
                  <span className="flex gap-1" aria-label={t("A escrever…", "Typing…")}>
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "120ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "240ms" }} />
                  </span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>
        )}
      </div>

      {/* Input — destacado, elevado e com glow forte */}
      <div className="flex gap-2 items-end -mt-4 mb-3 rounded-2xl border-2 border-primary/60 bg-card/95 p-3 shadow-[0_-4px_30px_-8px_hsl(var(--primary)/0.5),0_0_40px_-10px_hsl(var(--primary)/0.4)] ring-2 ring-primary/30 relative z-10">
        <div className="flex-1 relative">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            maxLength={2000}
            aria-label={t("Mensagem para Kordelio", "Message for Kordelio")}
            placeholder={t("Escreve a tua pergunta… (Enter para enviar · Shift+Enter para nova linha · Esc para limpar)",
                          "Type your question… (Enter to send · Shift+Enter for newline · Esc to clear)")}
            className="w-full resize-none rounded-xl border-2 border-primary/40 bg-background px-4 py-3 pr-14 text-base font-medium placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          />
          <span className="absolute bottom-2 right-3 text-[10px] font-mono text-muted-foreground/60 tabular-nums" aria-hidden="true">
            {input.length}/2000
          </span>
        </div>
        <button
          onClick={() => void sendMessage()}
          disabled={!input.trim() || isLoading || !disclaimerAccepted}
          aria-label={t("Enviar mensagem", "Send message")}
          className="rounded-xl bg-primary px-6 py-4 text-primary-foreground hover:brightness-110 transition-all disabled:opacity-50 shrink-0 shadow-lg shadow-primary/40"
        >
          {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        </button>
      </div>
      <p className="mt-2 text-[10px] text-muted-foreground/70 text-center">
        {t("Kordelio é um assistente de IA. Verifica sempre informação crítica em fontes oficiais (CNCS, CNPD, ENISA).",
           "Kordelio is an AI assistant. Always verify critical information in official sources (CNCS, CNPD, ENISA).")}
      </p>
    </div>
  );
}
