import { useState, useRef, useEffect, useCallback, useMemo, lazy, Suspense } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Send, Download, Trash2, Loader2, Shield, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

const ReactMarkdown = lazy(() => import("react-markdown"));

type Msg = { role: "user" | "assistant"; content: string };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/kordelio-chat`;

const ALL_QUESTIONS_PT = [
  "O que é um ataque de phishing?",
  "Explica o modelo Zero Trust",
  "Como funciona o NIST CSF?",
  "O que é ransomware e como prevenir?",
  "Explica a diferença entre IDS e IPS",
  "O que é engenharia social?",
  "Como funciona a autenticação multifator?",
  "O que são CVEs e como são classificados?",
  "Explica o conceito de defesa em profundidade",
  "O que é um SIEM e para que serve?",
  "Como funciona o protocolo TLS/SSL?",
  "O que é o OWASP Top 10?",
  "Explica o que é um SOC",
  "O que é a norma ISO 27001?",
  "Como funciona um ataque DDoS?",
];

const ALL_QUESTIONS_EN = [
  "What is a phishing attack?",
  "Explain the Zero Trust model",
  "How does the NIST CSF work?",
  "What is ransomware and how to prevent it?",
  "Explain the difference between IDS and IPS",
  "What is social engineering?",
  "How does multi-factor authentication work?",
  "What are CVEs and how are they classified?",
  "Explain the concept of defense in depth",
  "What is a SIEM and what is it for?",
  "How does TLS/SSL work?",
  "What is the OWASP Top 10?",
  "Explain what a SOC is",
  "What is the ISO 27001 standard?",
  "How does a DDoS attack work?",
];

function pickRandom3<T>(arr: T[]): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}

export default function KordelioPage() {
  const { t } = useLang();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticatingAdmin, setIsAuthenticatingAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState<string | null>(null);
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const suggestedQuestions = useMemo(
    () => pickRandom3(ALL_QUESTIONS_PT).map((q, i) => t(q, ALL_QUESTIONS_EN[ALL_QUESTIONS_PT.indexOf(q)] || q)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMsg: Msg = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    let assistantSoFar = "";

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: [...messages, userMsg], ...(adminPassword ? { adminPassword } : {}) }),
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
    } catch (e: any) {
      toast.error(e.message || t("Erro ao contactar o Kordelio.", "Error contacting Kordelio."));
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages, t, adminPassword]);

  const handleAdminAuth = async () => {
    if (!passwordInput || isAuthenticatingAdmin) return;

    setIsAuthenticatingAdmin(true);

    try {
      const candidate = passwordInput;
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          action: "validate_admin_password",
          adminPassword: candidate,
        }),
      });

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok || !data.isAdmin) {
        throw new Error(t("Password de autorização incorreta.", "Incorrect authorization password."));
      }

      setAdminPassword(candidate);
      setShowPasswordPrompt(false);
      setPasswordInput("");
      toast.success(t("Modo administrador ativado.", "Admin mode activated."));
    } catch (e: any) {
      setAdminPassword(null);
      toast.error(e.message || t("Falha ao validar a password.", "Failed to validate password."));
    } finally {
      setIsAuthenticatingAdmin(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const downloadPdf = useCallback(async () => {
    if (messages.length === 0) return;
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 15;
    const maxW = pageW - margin * 2;
    let y = 20;

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Kordelio — CyberStart Student", margin, y);
    y += 10;
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text(new Date().toLocaleString(), margin, y);
    y += 12;

    messages.forEach((m) => {
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      const label = m.role === "user" ? t("Utilizador", "User") : "Kordelio";
      doc.text(`${label}:`, margin, y);
      y += 6;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      const cleaned = m.content.replace(/\*\*/g, "").replace(/\*/g, "");
      const lines = doc.splitTextToSize(cleaned, maxW);
      for (const line of lines) {
        if (y > 280) {
          doc.addPage();
          y = 20;
        }
        doc.text(line, margin, y);
        y += 5;
      }
      y += 6;
    });

    doc.save("kordelio-conversa.pdf");
  }, [messages, t]);

  return (
    <div className="max-w-3xl mx-auto flex flex-col" style={{ height: "calc(100vh - 10rem)" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden">
            <img src="/icons/kordelio-helmet.webp" alt="Kordelio" className="h-8 w-8" width={32} height={32} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Kordelio</h1>
            <p className="text-xs text-muted-foreground">
              {t("Assistente IA de Cibersegurança", "Cybersecurity AI Assistant")}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          {!adminPassword ? (
            showPasswordPrompt ? (
              <div className="flex items-center gap-1.5">
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && void handleAdminAuth()}
                  placeholder={t("Password de autorização", "Authorization password")}
                  className="rounded-lg border border-border bg-background px-2 py-1 text-xs w-40 sm:w-52 focus:outline-none focus:ring-1 focus:ring-primary/50"
                />
                <button onClick={() => void handleAdminAuth()} disabled={isAuthenticatingAdmin} className="rounded-lg border border-border px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors disabled:opacity-50">
                  {isAuthenticatingAdmin ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Shield className="h-3.5 w-3.5" />}
                </button>
                <button onClick={() => { setShowPasswordPrompt(false); setPasswordInput(""); }} className="rounded-lg border border-border px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">✕</button>
              </div>
            ) : (
              <button onClick={() => setShowPasswordPrompt(true)} className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors" title="Admin">
                <Shield className="h-3.5 w-3.5" />
              </button>
            )
          ) : (
            <button onClick={() => { setAdminPassword(null); toast.info(t("Modo administrador desativado.", "Admin mode deactivated.")); }} className="flex items-center gap-1.5 rounded-lg border border-primary/50 bg-primary/10 px-3 py-1.5 text-xs text-primary hover:bg-primary/20 transition-colors" title="Admin ON">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          )}
          {messages.length > 0 && (
            <>
              <button
                onClick={downloadPdf}
                className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                title={t("Descarregar PDF", "Download PDF")}
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">PDF</span>
              </button>
              <button
                onClick={() => setMessages([])}
                className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                title={t("Limpar conversa", "Clear conversation")}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto rounded-lg border border-border bg-card p-4 space-y-4 mb-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center gap-3 py-12">
            <img src="/icons/kordelio-helmet.webp" alt="Kordelio" className="h-16 w-16" width={64} height={64} />
            <h2 className="text-lg font-semibold text-foreground">
              {t("Olá! Sou o Kordelio.", "Hello! I'm Kordelio.")}
            </h2>
            <p className="text-sm text-muted-foreground max-w-md">
              {t(
                "O teu assistente de cibersegurança. Faz-me perguntas sobre segurança informática, redes, programação, GRC, OSINT e muito mais.",
                "Your cybersecurity assistant. Ask me questions about information security, networks, programming, GRC, OSINT and more."
              )}
            </p>
            <div className="grid gap-2 mt-4 w-full max-w-sm">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => { setInput(q); inputRef.current?.focus(); }}
                  className="text-left rounded-lg border border-border/50 bg-muted/30 px-3 py-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} gap-2`}>
            {m.role === "assistant" && (
              <img src="/icons/kordelio-helmet.webp" alt="" className="h-6 w-6 mt-1 shrink-0" width={24} height={24} />
            )}
            <div
              className={`max-w-[85%] rounded-xl px-4 py-3 text-sm ${
                m.role === "user"
                  ? "bg-primary text-primary-foreground whitespace-pre-wrap"
                  : "bg-muted text-foreground"
              }`}
            >
              {m.role === "assistant" ? (
                <Suspense fallback={<span className="whitespace-pre-wrap">{m.content}</span>}>
                  <div className="prose prose-sm prose-invert max-w-none [&_p]:mb-2 [&_ul]:mb-2 [&_ol]:mb-2 [&_li]:mb-0.5 [&_h1]:text-base [&_h2]:text-sm [&_h3]:text-sm [&_h1]:font-bold [&_h2]:font-semibold [&_h3]:font-semibold [&_code]:bg-background/50 [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_pre]:bg-background/50 [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_a]:text-primary [&_a]:underline">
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
            <img src="/icons/kordelio-helmet.webp" alt="" className="h-6 w-6 mt-1 shrink-0" width={24} height={24} />
            <div className="bg-muted rounded-xl px-4 py-3">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder={t("Escreve a tua pergunta sobre cibersegurança…", "Type your cybersecurity question…")}
          className="flex-1 resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || isLoading}
          className="rounded-lg bg-primary px-4 py-3 text-primary-foreground hover:brightness-110 transition-all disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
