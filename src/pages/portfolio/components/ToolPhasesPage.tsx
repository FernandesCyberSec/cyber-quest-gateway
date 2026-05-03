import { memo, useCallback, useMemo, useState } from "react";
import { Copy, Check, ShieldAlert, type LucideIcon } from "lucide-react";
import { PageHeader, Panel } from "./Panel";
import { PortfolioShell } from "../PortfolioLayout";
import { LegalNotice } from "./LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { ToolExplainer } from "@/shared/components/ToolExplainer";
import type { ToolExplanation } from "@/shared/lib/toolExplanations";

/**
 * Reusable shell for tool/phase reference pages.
 * Used by Blue Team and OffSec sub-pages to keep visual identity consistent.
 *
 * IMPORTANT: All listed tools must be open-source / freeware (project disclaimer).
 */

export type Difficulty = "basico" | "intermedio" | "avancado";

export type PhaseItem = {
  tool: string;
  cmd: string;
  pt: string;
  en: string;
  level: Difficulty;
  /** Optional pedagogical explanation rendered via ToolExplainer button. */
  explain?: ToolExplanation;
};

export type Phase = {
  id: string;
  pt: string;
  en: string;
  icon: LucideIcon;
  accent: "primary" | "accent";
  items: PhaseItem[];
};

const LEVEL_STYLE: Record<Difficulty, string> = {
  basico: "bg-primary/10 text-primary border-primary/20",
  intermedio: "bg-accent/10 text-accent border-accent/20",
  avancado: "bg-destructive/10 text-destructive border-destructive/20",
};

type Props = {
  toolKey: string;
  eyebrow: string;
  titlePt: string;
  titleEn: string;
  descriptionPt: string;
  descriptionEn: string;
  phases: Phase[];
  ethicalNoticePt?: string;
  ethicalNoticeEn?: string;
};

export default function ToolPhasesPage({
  toolKey, eyebrow, titlePt, titleEn, descriptionPt, descriptionEn, phases,
  ethicalNoticePt, ethicalNoticeEn,
}: Props) {
  const { lang, t, pick } = useLang();

  const labelLevel = useCallback(
    (l: Difficulty) =>
      l === "basico" ? t("Básico", "Basic")
      : l === "intermedio" ? t("Intermédio", "Intermediate")
      : t("Avançado", "Advanced"),
    [t],
  );

  return (
    <PortfolioShell>
      <PageHeader
        toolKey={toolKey}
        eyebrow={eyebrow}
        title={t(titlePt, titleEn)}
        description={t(descriptionPt, descriptionEn)}
      />

      <div className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-2.5 flex items-start gap-2 text-xs text-foreground/90">
        <ShieldAlert className="h-4 w-4 text-destructive shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          {t(
            ethicalNoticePt ?? "Conteúdo educativo. Usa apenas em laboratórios próprios, CTFs ou ambientes com autorização escrita. Lei 109/2009 (Cibercrime) e Convenção de Budapeste aplicam-se.",
            ethicalNoticeEn ?? "Educational content. Use only on your own labs, CTFs or environments with written authorization. Portuguese Law 109/2009 and the Budapest Convention apply.",
          )}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {phases.map((p) => {
          const Icon = p.icon;
          return (
            <Panel
              key={p.id}
              title={pick(p.pt, p.en)}
              icon={<Icon className="h-4 w-4" />}
              accent={p.accent}
            >
              <ul className="space-y-3">
                {p.items.map((it, i) => (
                  <ItemRow key={`${p.id}-${i}`} item={it} lang={lang} levelLabel={labelLevel(it.level)} />
                ))}
              </ul>
            </Panel>
          );
        })}
      </div>

      <div className="mt-6">
        <LegalNotice variant="secops" />
      </div>
    </PortfolioShell>
  );
}

const ItemRow = memo(function ItemRow({
  item, lang, levelLabel,
}: { item: PhaseItem; lang: "pt" | "en" | "fr"; levelLabel: string }) {
  const { pick } = useLang();
  return (
    <li>
      <div className="flex items-center justify-between mb-1 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[10px] uppercase tracking-wider text-accent font-mono truncate">{item.tool}</span>
          <span className={`text-[9px] uppercase tracking-wider font-medium border rounded px-1.5 py-px ${LEVEL_STYLE[item.level]}`}>
            {levelLabel}
          </span>
          {item.explain && (
            <ToolExplainer
              toolKey={`phase-item-${item.tool}-${item.cmd.slice(0, 16)}`}
              explanation={item.explain}
              compact
            />
          )}
        </div>
        <CopyBtn text={item.cmd} />
      </div>
      <pre className="rounded-md border border-border/60 bg-background/80 p-2.5 text-[12px] font-mono text-foreground/90 overflow-x-auto whitespace-pre-wrap"><code>{item.cmd}</code></pre>
      <p className="mt-1 text-[11px] text-muted-foreground">{pick(item.pt, item.en)}</p>
    </li>
  );
});

function CopyBtn({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch { /* ignore */ }
  }, [text]);
  const label = useMemo(() => (done ? "Copied" : "Copy"), [done]);
  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-1 rounded border border-border/60 bg-secondary/50 px-1.5 py-0.5 text-[10px] text-muted-foreground hover:text-foreground transition shrink-0"
      aria-label={label}
    >
      {done ? <Check className="h-3 w-3 text-primary" /> : <Copy className="h-3 w-3" />}
      {label}
    </button>
  );
}
