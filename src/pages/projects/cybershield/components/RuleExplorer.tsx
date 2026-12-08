import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSigmaRules } from "../useSigmaRules";
import { RULES_GITHUB_URL, mitreUrl } from "../detection";
import { severityClass, SEVERITY_PT } from "../severity";
import type { SigmaRule } from "../types";

export function SeverityBadge({ sev }: { sev: string }) {
  return <span className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold ${severityClass(sev)}`}>{SEVERITY_PT[sev.toUpperCase()] ?? sev}</span>;
}

export function RulesError() {
  return (
    <div role="alert" className="rounded-lg border border-warning/40 bg-warning/10 p-4 text-sm text-foreground">
      Não foi possível carregar as regras do GitHub neste momento. Podes consultar o ficheiro diretamente em{" "}
      <a href={RULES_GITHUB_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2 text-primary">sigma_rules.json</a>.
    </div>
  );
}

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div><dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt><dd className="text-sm text-foreground break-words">{children}</dd></div>
);

export function RuleExplorer() {
  const { data, isLoading, isError } = useSigmaRules();
  const [platform, setPlatform] = useState("all");
  const [sev, setSev] = useState("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<SigmaRule | null>(null);

  const rules = useMemo(() => (data ?? []).filter((r) => {
    if (platform !== "all" && r.platform !== platform) return false;
    if (sev !== "all" && r.severity.toUpperCase() !== sev) return false;
    const s = q.trim().toLowerCase();
    return !s || [r.id, r.title, r.mitre, r.tactic].some((x) => x?.toLowerCase().includes(s));
  }), [data, platform, sev, q]);

  const select = "h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground";
  const link = mitreUrl(sel?.mitre);
  return (
    <section aria-labelledby="cs-rules">
      <h2 id="cs-rules" className="text-lg font-semibold text-foreground mb-1">Explorador de regras</h2>
      <p className="text-xs text-muted-foreground mb-3">Os scores são riscos ao nível da regra na escala CVSS, não avaliações CVSS de vulnerabilidades.</p>
      <div className="flex flex-col sm:flex-row gap-2 mb-3">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pesquisar por texto ou técnica MITRE (ex.: T1110)" aria-label="Pesquisar regras" />
        <select className={select} value={platform} onChange={(e) => setPlatform(e.target.value)} aria-label="Filtrar por plataforma">
          <option value="all">Todas as plataformas</option><option value="linux">Linux</option><option value="windows">Windows</option>
        </select>
        <select className={select} value={sev} onChange={(e) => setSev(e.target.value)} aria-label="Filtrar por severidade">
          <option value="all">Todas as severidades</option><option value="CRITICAL">Crítica</option><option value="HIGH">Alta</option><option value="MEDIUM">Média</option><option value="LOW">Baixa</option>
        </select>
      </div>
      {isLoading && <p className="text-sm text-muted-foreground">A carregar regras…</p>}
      {isError && <RulesError />}
      {data && <p role="status" className="mb-2 text-xs text-muted-foreground">{rules.length} de {data.length} regras do repositório atual. O ficheiro main pode evoluir após a v4.6.</p>}
      {data && (
        <div className="overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full text-sm">
            <thead className="bg-secondary/40 text-left">
              <tr>{["ID", "Título", "Plataforma", "Severidade", "Score", "Tática", "MITRE", "Fonte", "SLA", "Conformidade"].map((h) => <th key={h} scope="col" className="px-3 py-2 font-semibold whitespace-nowrap">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rules.map((r) => (
                <tr key={r.id} className="border-t border-border/50 hover:bg-secondary/30">
                  <td className="px-3 py-2 font-mono text-[12px] whitespace-nowrap">
                    <Button variant="link" type="button" onClick={() => setSel(r)} className="h-auto p-0 text-primary underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded" aria-label={`Abrir detalhes da regra ${r.id}`}>{r.id}</Button>
                  </td>
                  <td className="px-3 py-2 min-w-[200px]">{r.title}</td>
                  <td className="px-3 py-2 capitalize">{r.platform}</td>
                  <td className="px-3 py-2"><SeverityBadge sev={r.severity} /></td>
                  <td className="px-3 py-2 font-mono">{r.cvss.toFixed(1)}</td>
                  <td className="px-3 py-2 text-muted-foreground min-w-[160px]">{r.tactic}</td>
                  <td className="px-3 py-2 text-muted-foreground min-w-[180px]">{r.mitre}</td>
                  <td className="px-3 py-2 font-mono text-[11px] text-muted-foreground">{r.logsource}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{r.sla}</td>
                  <td className="px-3 py-2 text-muted-foreground min-w-[200px]">{r.compliance}</td>
                </tr>
              ))}
              {rules.length === 0 && <tr><td colSpan={10} className="px-3 py-4 text-center text-muted-foreground">Nenhuma regra corresponde aos filtros.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
      <Dialog open={!!sel} onOpenChange={(o) => !o && setSel(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {sel && (<>
            <DialogTitle>{sel.title}</DialogTitle>
            <DialogDescription className="font-mono text-xs">{sel.id} · score {sel.cvss.toFixed(1)}</DialogDescription>
            <dl className="grid gap-3 sm:grid-cols-2">
              <Field label="Severidade"><SeverityBadge sev={sel.severity} /></Field>
              <Field label="MITRE">{link ? <a href={link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary underline underline-offset-2">{sel.mitre}<ExternalLink className="h-3 w-3" aria-hidden="true" /></a> : sel.mitre}</Field>
              {sel.event_id !== undefined && <Field label="Event ID">{String(sel.event_id)}</Field>}
              {sel.threshold && <Field label="Correlação">{sel.threshold.count} eventos em {sel.threshold.window_sec} s — não avaliada pelo simulador.</Field>}
              <Field label="Sigma ID"><span className="font-mono text-xs">{sel.sigma_id ?? "—"}</span></Field>
              <Field label="Falsos positivos"><ul className="list-disc pl-4">{(sel.falsepositives ?? []).map((f) => <li key={f}>{f}</li>)}</ul></Field>
              {sel.note && <Field label="Nota">{sel.note}</Field>}
              <Field label="Tags"><span className="font-mono text-xs">{(sel.tags ?? []).join(", ") || "—"}</span></Field>
              <Field label="keyword_groups"><span className="font-mono text-xs">{(sel.keyword_groups ?? []).map((g) => `[${g.map((k) => JSON.stringify(k)).join(", ")}]`).join(" E ") || "—"}</span></Field>
              <Field label="keywords_exclude"><span className="font-mono text-xs">{(sel.keywords_exclude ?? []).map((k) => JSON.stringify(k)).join(", ") || "—"}</span></Field>
            </dl>
          </>)}
        </DialogContent>
      </Dialog>
    </section>
  );
}
