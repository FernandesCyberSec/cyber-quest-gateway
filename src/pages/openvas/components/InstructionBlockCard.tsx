import { useState } from "react";
import { ChevronDown, Terminal, Copy, Check } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import type { InstructionBlock } from "../data/openvasLab";

export function InstructionBlockCard({ block }: { block: InstructionBlock }) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const steps = lang === "pt" ? block.stepsPt : block.stepsEn;

  const copy = async () => {
    if (!block.code) return;
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* clipboard unavailable */ }
  };

  return (
    <article className="rounded-xl border border-border/60 bg-card/50 p-4">
      <h3 className="text-base font-semibold text-foreground">{lang === "pt" ? block.titlePt : block.titleEn}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{lang === "pt" ? block.introPt : block.introEn}</p>

      {block.code && (
        <div className="mt-3 rounded-lg border border-border/60 bg-background/70">
          <div className="flex items-center justify-between border-b border-border/50 px-3 py-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" /> {t("Comandos", "Commands")}
            </span>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              aria-label={t("Copiar comandos", "Copy commands")}
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? t("Copiado", "Copied") : t("Copiar", "Copy")}
            </button>
          </div>
          <pre className="overflow-x-auto p-3 text-[12px] leading-relaxed font-mono text-foreground/90"><code>{block.code}</code></pre>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20 transition-colors min-h-[40px]"
      >
        {t("Explicação passo-a-passo", "Step-by-step explanation")}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {open && (
        <ol className="mt-3 space-y-2 border-l border-emerald-500/30 pl-4">
          {steps.map((s, i) => (
            <li key={i} className="text-sm text-muted-foreground leading-relaxed">
              <span className="mr-1.5 font-mono text-[11px] text-emerald-400">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </li>
          ))}
        </ol>
      )}
    </article>
  );
}
