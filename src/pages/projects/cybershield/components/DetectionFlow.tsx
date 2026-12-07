import { ArrowRight } from "lucide-react";

const Node = ({ children, mono }: { children: React.ReactNode; mono?: boolean }) => (
  <div className={`rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-sm text-foreground text-center ${mono ? "font-mono text-[12px]" : ""}`}>{children}</div>
);
const Arrow = () => <ArrowRight className="h-4 w-4 shrink-0 text-primary rotate-90 md:rotate-0" aria-hidden="true" />;
const Row = ({ items }: { items: { t: string; mono?: boolean }[] }) => (
  <div className="flex flex-col md:flex-row items-center gap-2">
    {items.map((it, i) => (<div key={it.t} className="contents">{i > 0 && <Arrow />}<Node mono={it.mono}>{it.t}</Node></div>))}
  </div>
);

export function DetectionFlow() {
  return (
    <section aria-labelledby="cs-flow" className="rounded-xl border border-border/60 bg-card/50 p-4 md:p-5">
      <h2 id="cs-flow" className="text-lg font-semibold text-foreground mb-4">Fluxo de detection engineering</h2>
      <div className="space-y-4">
        <Row items={[{ t: "regras Sigma (.yml)", mono: true }, { t: "sigma check", mono: true }, { t: "conversão SIEM: Splunk SPL / Elastic ES|QL" }]} />
        <Row items={[{ t: "regras Sigma", mono: true }, { t: "tools/sigma_compile.py", mono: true }, { t: "sigma_rules.json", mono: true }, { t: "motores Linux e Windows" }]} />
        <Row items={[{ t: "amostras rotuladas (tests/samples)", mono: true }, { t: "cada amostra dispara exatamente a regra esperada" }]} />
      </div>
    </section>
  );
}
