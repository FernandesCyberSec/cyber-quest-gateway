import { forwardRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ToolExplainer } from "@/shared/components/ToolExplainer";

/**
 * Dashboard-style panel with subtle "scan/glow" effect to feel like an active system.
 * Uses semantic tokens only — colors come from index.css.
 */
type PanelProps = {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  accent?: "primary" | "accent";
};

export const Panel = forwardRef<HTMLDivElement, PanelProps>(function Panel(
  { title, subtitle, icon, children, className, accent = "primary" },
  ref,
) {
  const ringColor = accent === "accent" ? "hsl(var(--accent))" : "hsl(var(--primary))";
  return (
    <div
      ref={ref}
      className={cn(
        "relative rounded-xl border border-border/60 bg-card/60 backdrop-blur",
        "shadow-[0_0_0_1px_hsl(var(--border)/0.4)] overflow-hidden",
        "before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px",
        "before:bg-gradient-to-r before:from-transparent before:via-primary/60 before:to-transparent",
        "after:content-[''] after:absolute after:-inset-px after:rounded-xl after:pointer-events-none",
        "after:opacity-0 hover:after:opacity-100 after:transition-opacity",
        className,
      )}
      style={{ ["--ring" as string]: ringColor }}
    >
      <header className="flex items-start justify-between gap-3 px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-2.5 min-w-0">
          {icon && <div className="text-primary shrink-0">{icon}</div>}
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-foreground truncate">{title}</h3>
            {subtitle && <p className="text-[11px] text-muted-foreground truncate">{subtitle}</p>}
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-primary">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
          </span>
          Live
        </span>
      </header>
      <div className="p-4">{children}</div>
    </div>
  );
});

type PageHeaderProps = { eyebrow: string; title: string; description?: string; toolKey?: string };
export const PageHeader = forwardRef<HTMLElement, PageHeaderProps>(function PageHeader(
  { eyebrow, title, description, toolKey },
  ref,
) {
  return (
    <header ref={ref} className="mb-6">
      <div className="text-[10px] uppercase tracking-[0.2em] text-primary mb-2">{eyebrow}</div>
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{title}</h1>
        {toolKey && <ToolExplainer toolKey={toolKey} />}
      </div>
      {description && <p className="mt-2 text-sm text-muted-foreground max-w-3xl">{description}</p>}
    </header>
  );
});
