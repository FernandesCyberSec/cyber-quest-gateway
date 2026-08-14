import { lazy, Suspense, useCallback, useState } from "react";
import {
  Grid3x3, Calculator, ListChecks, Building2, FileSearch,
  Languages, Boxes, Scale, GitCompare, BookOpen, Sparkles, Loader2, X,
} from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const ReactMarkdown = lazy(() => import("react-markdown"));

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/kordelio-chat`;

type Tool = {
  id: string;
  icon: typeof Grid3x3;
  pt: { title: string; desc: string };
  en: { title: string; desc: string };
  norm: string;
};

const TOOLS: Tool[] = [
  { id: "risk-matrix", icon: Grid3x3,
    pt: { title: "Risk Matrix 5×5", desc: "Matriz de probabilidade × impacto para priorizar riscos." },
    en: { title: "5×5 Risk Matrix",  desc: "Likelihood × impact matrix to prioritize risks." },
    norm: "ISO 31000 · ISO 27005 · NIST SP 800-30" },
  { id: "roi", icon: Calculator,
    pt: { title: "ROI Calculator",   desc: "Calcula retorno do investimento em controlos de segurança." },
    en: { title: "ROI Calculator",   desc: "Compute return on investment for security controls." },
    norm: "ISO 27004 · Gordon-Loeb · FAIR" },
  { id: "iso-tracker", icon: ListChecks,
    pt: { title: "ISO Tracker",      desc: "Tracker dos 93 controlos do Anexo A da ISO 27001:2022." },
    en: { title: "ISO Tracker",      desc: "Tracker for the 93 controls of ISO 27001:2022 Annex A." },
    norm: "ISO/IEC 27001:2022 · 27002:2022" },
  { id: "bia", icon: Building2,
    pt: { title: "BIA",              desc: "Análise de Impacto no Negócio com RTO/RPO." },
    en: { title: "BIA",              desc: "Business Impact Analysis with RTO/RPO." },
    norm: "ISO 22301 · NIST SP 800-34" },
  { id: "evidence-collector", icon: FileSearch,
    pt: { title: "Evidence Collector", desc: "Recolha estruturada de evidências para auditoria." },
    en: { title: "Evidence Collector", desc: "Structured audit-evidence collection." },
    norm: "ISO 19011 · ISO/IEC 27007" },
  { id: "tech-to-biz", icon: Languages,
    pt: { title: "Tech-to-Biz",      desc: "Traduz risco técnico em linguagem de negócio para o board." },
    en: { title: "Tech-to-Biz",      desc: "Translate technical risk into board-level business language." },
    norm: "COBIT 2019 · ITIL 4 · ISO 27014" },
  { id: "asset-mapper", icon: Boxes,
    pt: { title: "Asset Mapper",     desc: "Inventário e classificação de ativos críticos." },
    en: { title: "Asset Mapper",     desc: "Critical-asset inventory and classification." },
    norm: "ISO 27001 A.5.9 · CIS Ctrl 1 · NIST 800-53 CM-8" },
  { id: "rgpd-lite", icon: Scale,
    pt: { title: "RGPD Lite",        desc: "Registo de tratamentos (RoPA) leve segundo o Art. 30." },
    en: { title: "GDPR Lite",        desc: "Lightweight Record of Processing Activities (Art. 30)." },
    norm: "RGPD UE 2016/679 Art. 30 · EDPB" },
  { id: "nist-mapper", icon: GitCompare,
    pt: { title: "NIST Mapper",      desc: "Mapeamento NIST CSF 2.0 ↔ ISO 27001 ↔ CIS v8." },
    en: { title: "NIST Mapper",      desc: "Mapping NIST CSF 2.0 ↔ ISO 27001 ↔ CIS v8." },
    norm: "NIST CSF 2.0 · 800-53 Rev.5" },
  { id: "incident-playbook", icon: BookOpen,
    pt: { title: "Incident Playbook", desc: "Playbook de resposta a incidentes em 6 fases." },
    en: { title: "Incident Playbook", desc: "Six-phase incident-response playbook." },
    norm: "NIST SP 800-61 · ISO 27035 · NIS2 Art. 23" },
];

export default function MasterAuditorToolsPage() {
  const { t, pickAny } = useLang();
  const [openTool, setOpenTool] = useState<Tool | null>(null);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = useCallback(async (tool: Tool) => {
    setOpenTool(tool);
    setAnalysis("");
    setLoading(true);
    try {
      // Public tool: no sign-in required. If a session exists we still forward it.
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token ?? import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mode: "tool-analysis",
          tool: tool.id,
          nonce: (typeof crypto !== "undefined" && "randomUUID" in crypto)
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
          messages: [{ role: "user", content: `Gera uma NOVA Análise do Master Auditor para ${tool.en.title}, com exemplos diferentes de qualquer análise anterior.` }],
        }),
      });
      if (!resp.ok || !resp.body) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.error || `Error ${resp.status}`);
      }
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        let nl: number;
        while ((nl = buf.indexOf("\n")) !== -1) {
          let line = buf.slice(0, nl);
          buf = buf.slice(nl + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const j = line.slice(6).trim();
          if (j === "[DONE]") break;
          try {
            const p = JSON.parse(j);
            const c = p.choices?.[0]?.delta?.content as string | undefined;
            if (c) { acc += c; setAnalysis(acc); }
          } catch {
            buf = line + "\n" + buf;
            break;
          }
        }
      }
    } catch (e) {
      const raw = e instanceof Error ? e.message : "";
      const msg = raw === "auth_required"
        ? t("Inicia sessão para usar esta análise.", "Sign in to use this analysis.")
        : (raw || t("Erro a gerar análise.", "Error generating analysis."));
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [t]);

  return (
    <GrcShell>
      <PageHeader
        eyebrow="Master Auditor"
        title={t("10 Ferramentas GRC do Master Auditor", "Master Auditor's 10 GRC Tools")}
        description={t(
          "Toolkit do auditor sénior. Cada card abre uma análise gerada pelo Master Auditor Kordelio com referências normativas reais.",
          "Senior auditor toolkit. Each card opens an analysis generated by Master Auditor Kordelio with real normative references.",
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 mt-4">
        {TOOLS.map((tool) => {
          const I = tool.icon;
          const text = pickAny(tool.pt, tool.en);
          return (
            <Panel key={tool.id} title={text.title} icon={<I className="h-4 w-4" />} accent="accent" className="h-full">
              <p className="text-sm text-muted-foreground">{text.desc}</p>
              <div className="mt-3 inline-flex items-center rounded border border-amber-400/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-mono text-amber-300">
                {tool.norm}
              </div>
              <button
                type="button"
                onClick={() => void generate(tool)}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-amber-400/50 bg-gradient-to-r from-amber-500/15 to-amber-400/10 px-3 py-2 text-xs font-medium text-amber-200 hover:from-amber-500/25 hover:to-amber-400/20 transition-all"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {t("Análise do Master Auditor", "Master Auditor Analysis")}
              </button>
            </Panel>
          );
        })}
      </div>

      {openTool && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ma-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur p-4"
          onClick={() => !loading && setOpenTool(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl border-2 border-amber-400/50 bg-card p-6 shadow-[0_0_60px_-10px_hsl(var(--gold)/0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpenTool(null)}
              aria-label={t("Fechar", "Close")}
              className="absolute top-3 right-3 rounded-lg border border-border bg-background/60 p-1.5 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-amber-300" />
              <h2 id="ma-dialog-title" className="text-lg font-bold">
                {t("Análise do Master Auditor", "Master Auditor Analysis")} — {pickAny(openTool.pt, openTool.en).title}
              </h2>
            </div>
            {loading && !analysis && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                {t("A gerar análise…", "Generating analysis…")}
              </div>
            )}
            <Suspense fallback={<pre className="whitespace-pre-wrap text-sm">{analysis}</pre>}>
              <div className="prose prose-sm prose-invert max-w-none [&_h3]:text-base [&_h3]:font-semibold [&_p]:mb-2">
                <ReactMarkdown>{analysis}</ReactMarkdown>
              </div>
            </Suspense>
          </div>
        </div>
      )}

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
