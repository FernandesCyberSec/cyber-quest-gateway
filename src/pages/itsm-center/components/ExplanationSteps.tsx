import { useEffect, useRef, useState, useCallback } from "react";
import { useLang } from "@/contexts/LanguageContext";

interface ExplanationStepsProps {
  steps: readonly string[];
  ruleIndex: number;
}

/**
 * Numbered explanation list with sticky "jump-to" nav, scroll-spy active
 * highlight and smooth scrolling. Designed to live inside a Dialog whose
 * content uses `overflow-y-auto`.
 */
export function ExplanationSteps({ steps, ruleIndex }: ExplanationStepsProps) {
  const { t } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const findScrollParent = (el: HTMLElement | null): HTMLElement | null => {
    let cur: HTMLElement | null = el?.parentElement ?? null;
    while (cur) {
      const oy = window.getComputedStyle(cur).overflowY;
      if ((oy === "auto" || oy === "scroll") && cur.scrollHeight > cur.clientHeight) return cur;
      cur = cur.parentElement;
    }
    return null;
  };

  useEffect(() => {
    const root = findScrollParent(containerRef.current);
    const visibleMap = new Map<number, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const idx = Number((e.target as HTMLElement).dataset.idx);
          if (e.isIntersecting) visibleMap.set(idx, e.intersectionRatio);
          else visibleMap.delete(idx);
        }
        if (visibleMap.size > 0) {
          const best = [...visibleMap.entries()].sort((a, b) => b[1] - a[1])[0][0];
          setActive(best);
        }
      },
      { root: root ?? null, rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [steps.length, ruleIndex]);

  const scrollTo = useCallback((j: number) => {
    const el = itemRefs.current[j];
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(j);
  }, []);

  return (
    <div ref={containerRef} className="space-y-2">
      <nav
        className="sticky top-0 z-10 -mx-1 px-1 py-1.5 bg-background/95 backdrop-blur-sm flex flex-wrap items-center gap-1.5 border-b border-border/40"
        aria-label={t("Saltar para passo", "Jump to step")}
      >
        <span className="text-[11px] text-muted-foreground mr-1">{t("Saltar para:", "Jump to:")}</span>
        {steps.map((_, j) => {
          const isActive = active === j;
          return (
            <button
              key={j}
              type="button"
              onClick={() => scrollTo(j)}
              aria-current={isActive ? "step" : undefined}
              className={
                "inline-flex items-center justify-center h-6 min-w-[1.5rem] px-1.5 rounded-md border text-[11px] font-medium transition-all " +
                (isActive
                  ? "bg-primary text-primary-foreground border-primary shadow-sm scale-105"
                  : "border-border/60 bg-background/60 text-foreground/80 hover:bg-primary/10 hover:text-primary hover:border-primary/40")
              }
            >
              {j + 1}
            </button>
          );
        })}
      </nav>
      <ol className="space-y-2">
        {steps.map((s, j) => {
          const isActive = active === j;
          return (
            <li
              key={j}
              id={`rule-${ruleIndex}-step-${j + 1}`}
              data-idx={j}
              ref={(el) => (itemRefs.current[j] = el)}
              className={
                "flex gap-2.5 rounded-md border px-3 py-2 scroll-mt-20 transition-colors " +
                (isActive
                  ? "border-primary/50 bg-primary/5"
                  : "border-border/40 bg-background/40")
              }
            >
              <span
                className={
                  "shrink-0 w-6 h-6 rounded-full text-[11px] font-semibold flex items-center justify-center transition-colors " +
                  (isActive ? "bg-primary text-primary-foreground" : "bg-primary/15 text-primary")
                }
              >
                {j + 1}
              </span>
              <span className="text-xs text-foreground/85 leading-relaxed">{s}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
