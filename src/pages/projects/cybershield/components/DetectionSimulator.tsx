import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useSigmaRules } from "../useSigmaRules";
import { bestMatch } from "../detection";
import { SIM_EXAMPLES } from "../data";
import { SeverityBadge, RulesError } from "./RuleExplorer";
import type { SigmaRule } from "../types";

export function DetectionSimulator() {
  const { data, isError } = useSigmaRules();
  const [line, setLine] = useState("");
  const [result, setResult] = useState<SigmaRule | null | undefined>(undefined);

  const run = (l = line) => { if (data) setResult(bestMatch(l, data)); };

  return (
    <section aria-labelledby="cs-sim" className="space-y-3">
      <h2 id="cs-sim" className="text-lg font-semibold text-foreground mb-1">Simulador de deteção</h2>
      <p className="text-sm text-muted-foreground mb-3">Cola uma linha de log Linux (auth.log ou fast.log do Suricata) e vê que regra dispara. Tudo corre no teu browser; nada é enviado para servidor nenhum.</p>
      {!data && !isError && <p role="status" className="text-sm text-muted-foreground">A carregar regras…</p>}
      {isError && <RulesError />}
      <div className="flex flex-wrap gap-2 mb-2">
        {SIM_EXAMPLES.map((ex) => (
          <Button variant="outline" disabled={!data} key={ex.label} type="button" onClick={() => { setLine(ex.line); run(ex.line); }} className="min-h-[40px] rounded-md border border-border/60 bg-secondary/40 px-3 text-xs text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{ex.label}</Button>
        ))}
      </div>
      <label htmlFor="cs-log" className="sr-only">Linha de log</label>
      <textarea id="cs-log" value={line} onChange={(e) => { setLine(e.target.value); setResult(undefined); }} rows={3} className="w-full rounded-md border border-input bg-background p-3 font-mono text-[12px] text-foreground" placeholder="Dec  3 10:12:01 lab sudo: ..." />
      <Button type="button" onClick={() => run()} disabled={!data || !line.trim()} className="mt-2 min-h-[40px] rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Analisar linha</Button>

      <div aria-live="polite" className="mt-4">
        {result === null && <div className="rounded-lg border border-border/60 bg-secondary/30 p-4 text-sm text-foreground">Nenhuma regra Linux disparou para esta linha — sem alerta.</div>}
        {result && (
          <div className="rounded-lg border border-primary/40 bg-primary/5 p-4 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground">{result.id}</span>
              <SeverityBadge sev={result.severity} />
              <span className="font-mono text-xs">score {result.cvss.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">SLA {result.sla}</span>
            </div>
            <h3 className="font-semibold text-foreground">{result.title}</h3>
            <p className="text-sm text-muted-foreground">MITRE: {result.mitre}</p>
            {result.falsepositives?.length ? <div className="text-sm"><span className="text-muted-foreground">Falsos positivos conhecidos:</span><ul className="list-disc pl-5">{result.falsepositives.map((f) => <li key={f}>{f}</li>)}</ul></div> : null}
            <p className="text-sm font-medium text-warning">Alerta real ou benigno? Pensa no contexto: quem, quando, de onde e se era esperado.</p>
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">As regras de correlação (brute force: 5 falhas em 60 s por origem) e as regras Windows (baseadas em campos EventData) não são avaliadas linha a linha neste simulador.</p>
    </section>
  );
}
