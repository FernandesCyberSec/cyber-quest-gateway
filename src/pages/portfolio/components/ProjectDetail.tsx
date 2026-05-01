import { ReactNode } from "react";
import { Panel, PageHeader } from "./Panel";
import { PortfolioShell } from "../PortfolioLayout";
import { useLang } from "@/contexts/LanguageContext";
import { ExternalLink, GitBranch, Target, Lightbulb, Activity } from "lucide-react";

export type Tool = { name: string; url: string };
export type Metric = { label: string; value: string };

export type ProjectDetailProps = {
  eyebrow: string;
  title: string;
  description: string;
  scope: string;
  tools: Tool[];
  methodology: string[];
  metrics: Metric[];
  lessons: string[];
  diagram?: ReactNode;
  toolKey?: string;
};

/**
 * Reusable project detail layout. All external links use rel="noopener noreferrer".
 */
export function ProjectDetail(p: ProjectDetailProps) {
  const { t } = useLang();
  return (
    <PortfolioShell>
      <PageHeader eyebrow={p.eyebrow} title={p.title} description={p.description} toolKey={p.toolKey} />

      <div className="grid gap-4 md:grid-cols-3">
        <Panel
          title={t("Visão Geral", "Overview")}
          icon={<Target className="h-4 w-4" />}
          className="md:col-span-2"
        >
          <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded border border-primary/30 bg-primary/5 px-2 py-0.5 text-[11px] font-mono text-primary">
              Scope: {p.scope}
            </span>
          </div>
        </Panel>

        <Panel title={t("Métricas", "Metrics")} icon={<Activity className="h-4 w-4" />}>
          <ul className="space-y-2">
            {p.metrics.map((m) => (
              <li key={m.label} className="flex items-baseline justify-between gap-2 border-b border-border/40 pb-1.5 last:border-0">
                <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{m.label}</span>
                <span className="font-mono text-sm text-primary">{m.value}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title={t("Ferramentas", "Tools", "Outils")} icon={<GitBranch className="h-4 w-4" />}>
          <ul className="space-y-1.5">
            {p.tools.map((tool) => (
              <li key={tool.name}>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-foreground/90 hover:text-primary transition"
                >
                  <ExternalLink className="h-3 w-3" />
                  {tool.name}
                </a>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          title={t("Metodologia", "Methodology")}
          icon={<GitBranch className="h-4 w-4" />}
          className="md:col-span-2"
        >
          <ol className="space-y-2 text-sm text-foreground/85">
            {p.methodology.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-mono text-[11px] text-primary mt-0.5 shrink-0 w-5">{String(i + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Panel>

        {p.diagram && (
          <Panel title={t("Diagrama do Laboratório", "Lab Diagram")} className="md:col-span-3">
            {p.diagram}
          </Panel>
        )}

        <Panel
          title={t("Lições Aprendidas", "Lessons Learned")}
          icon={<Lightbulb className="h-4 w-4" />}
          className="md:col-span-3"
        >
          <ul className="space-y-1.5 text-sm text-foreground/85 list-disc pl-5">
            {p.lessons.map((l, i) => <li key={i}>{l}</li>)}
          </ul>
        </Panel>
      </div>
    </PortfolioShell>
  );
}
