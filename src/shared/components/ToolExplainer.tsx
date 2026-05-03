import { memo, useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { Info, Lightbulb, ShieldCheck, Wrench } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLang } from "@/contexts/LanguageContext";
import {
  TOOL_EXPLANATIONS,
  subscribeToolExplanations,
  type ToolExplanation,
} from "@/shared/lib/toolExplanations";

type Props = {
  toolKey: string;
  /** Optional override if a page wants its own copy without touching the catalogue. */
  explanation?: ToolExplanation;
  triggerLabelPt?: string;
  triggerLabelEn?: string;
  /** Icon-only trigger for dense layouts (e.g. SOC Dashboard lists). */
  compact?: boolean;
};

/**
 * Discreet "About this tool" button that opens an accessible dialog with:
 *  - O que faz / What it does
 *  - O que previne / What it prevents
 *  - Como prevenir / How to prevent (best practices)
 *
 * Content is bilingual via useLang. Failsafe: renders nothing if key is unknown.
 */
export const ToolExplainer = memo(function ToolExplainer({
  toolKey,
  explanation,
  triggerLabelPt,
  triggerLabelEn,
  compact = false,
}: Props) {
  const { t, pick, pickAny } = useLang();
  const [open, setOpen] = useState(false);
  const onOpenChange = useCallback((v: boolean) => setOpen(v), []);

  // Re-render when the runtime catalogue is refreshed by the "Update" button.
  useSyncExternalStore(
    subscribeToolExplanations,
    () => TOOL_EXPLANATIONS[toolKey],
    () => TOOL_EXPLANATIONS[toolKey],
  );

  const data = explanation ?? TOOL_EXPLANATIONS[toolKey];
  if (!data) {
    if (typeof window !== "undefined" && import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.warn(`[ToolExplainer] missing key: "${toolKey}"`);
    }
    return null;
  }

  const what = pick(data.whatPt, data.whatEn);
  const whatBullets = pickAny<string[] | undefined>(data.whatBulletsPt, data.whatBulletsEn);
  const prevents = pick(data.preventsPt, data.preventsEn);
  const preventsBullets = pickAny<string[] | undefined>(data.preventsBulletsPt, data.preventsBulletsEn);
  const howTo = pick(data.howToPt, data.howToEn);
  const howToBullets = pickAny<string[]>(data.howToBulletsPt, data.howToBulletsEn);

  const label = t(triggerLabelPt ?? "Sobre esta ferramenta", triggerLabelEn ?? "About this tool");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        {compact ? (
          <button
            type="button"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 transition-colors shrink-0"
            aria-label={label}
            title={label}
          >
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/5 px-2.5 py-1 text-[11px] font-medium text-primary hover:bg-primary/10 transition-colors"
            aria-label={label}
          >
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{label}</span>
          </button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-primary" aria-hidden="true" />
            {t("Sobre esta ferramenta", "About this tool", "À propos de cet outil")}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {t(
              "Explicação pedagógica: o que faz, o que previne e como prevenir.",
              "Pedagogical explanation: what it does, what it prevents and how to prevent.",
            )}
          </DialogDescription>
        </DialogHeader>

        <Section
          icon={<Wrench className="h-4 w-4 text-primary" />}
          title={t("O que faz", "What it does")}
          body={what}
          bullets={whatBullets}
        />
        <Section
          icon={<ShieldCheck className="h-4 w-4 text-accent" />}
          title={t("O que previne", "What it prevents")}
          body={prevents}
          bullets={preventsBullets}
        />
        <Section
          icon={<Lightbulb className="h-4 w-4 text-warning" />}
          title={t("Como prevenir / boas práticas", "How to prevent / best practices")}
          body={howTo}
          bullets={howToBullets}
        />
      </DialogContent>
    </Dialog>
  );
});

function Section({
  icon, title, body, bullets,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  bullets?: string[];
}) {
  return (
    <section className="mt-4 first:mt-2">
      <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-1.5">
        {icon}
        {title}
      </h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
      {bullets && bullets.length > 0 && (
        <ul className="mt-2 ml-4 list-disc space-y-1 text-[13px] text-muted-foreground">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
