import { ScrollText, Filter } from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { useLang } from "@/contexts/LanguageContext";

type Lvl = "info" | "warn" | "error" | "critical";
type Log = { ts: string; src: string; lvl: Lvl; msg: string };

const LOGS: Log[] = [
  { ts: "2025-04-18T08:01:12Z", src: "auth", lvl: "info",     msg: "user=alice login success ip=10.10.20.14" },
  { ts: "2025-04-18T08:02:44Z", src: "auth", lvl: "warn",     msg: "user=root failed_login attempts=3 ip=203.0.113.7" },
  { ts: "2025-04-18T08:03:10Z", src: "auth", lvl: "error",    msg: "user=root failed_login attempts=8 ip=203.0.113.7" },
  { ts: "2025-04-18T08:03:55Z", src: "edr",  lvl: "critical", msg: "process=powershell.exe parent=winword.exe cmdline=-enc <b64>" },
  { ts: "2025-04-18T08:04:10Z", src: "fw",   lvl: "warn",     msg: "DROP src=10.10.20.14 dst=185.220.101.5 dpt=443 proto=TCP" },
  { ts: "2025-04-18T08:05:02Z", src: "edr",  lvl: "critical", msg: "lsass_access by procdump.exe pid=4218" },
  { ts: "2025-04-18T08:05:21Z", src: "dns",  lvl: "info",     msg: "query=update.windows.com type=A" },
  { ts: "2025-04-18T08:06:00Z", src: "fw",   lvl: "error",    msg: "ALLOW-but-anomalous bytes=140000000 dst=92.63.197.14" },
  { ts: "2025-04-18T08:06:42Z", src: "siem", lvl: "info",     msg: "rule=ATT&CK.T1003.001 fired host=WIN-FIN-07" },
];

const lvlColor: Record<Lvl, string> = {
  info: "text-muted-foreground",
  warn: "text-warning",
  error: "text-destructive",
  critical: "text-destructive font-semibold",
};

export default function ArsenalLogsPage() {
  const { t } = useLang();
  const [q, setQ] = useState("");
  const [lvl, setLvl] = useState<"all" | Lvl>("all");

  const filtered = useMemo(
    () => LOGS.filter(l =>
      (lvl === "all" || l.lvl === lvl) &&
      (q === "" || (l.msg + l.src).toLowerCase().includes(q.toLowerCase())),
    ),
    [q, lvl],
  );

  return (
    <PortfolioShell>
      <PageHeader toolKey="log-analysis"
        eyebrow="Arsenal"
        title={t("Análise de Logs", "Log Analysis")}
        description={t(
          "Visualizador de eventos com filtro por severidade e pesquisa — modelo dos dashboards de SIEM (Splunk/Elastic).",
          "Event viewer with severity filter and search — modeled after SIEM dashboards (Splunk/Elastic).",
        )}
      />

      <Panel title={t("Eventos correlacionados", "Correlated events")} icon={<ScrollText className="h-4 w-4" />}>
        <div className="flex flex-col sm:flex-row gap-2 mb-3">
          <div className="relative flex-1">
            <Filter className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder={t("Pesquisar (ex: lsass, root, 203.0.113)", "Search (e.g. lsass, root, 203.0.113)")}
              className="w-full rounded-md border border-border bg-background/80 pl-8 pr-3 py-2 text-sm font-mono text-foreground outline-none focus:border-primary"
            />
          </div>
          <div className="flex gap-1">
            {(["all", "info", "warn", "error", "critical"] as const).map(L => (
              <button
                key={L}
                type="button"
                onClick={() => setLvl(L)}
                className={`rounded-md border px-2.5 py-1.5 text-[11px] font-mono uppercase transition ${
                  lvl === L ? "border-primary/60 bg-primary/10 text-primary" : "border-border/60 text-muted-foreground hover:text-foreground"
                }`}
              >{L}</button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border/60 bg-background/70 overflow-hidden">
          <table className="w-full text-[12.5px] font-mono">
            <thead className="bg-secondary/40 text-[10px] uppercase tracking-wider text-muted-foreground">
              <tr><th className="text-left px-3 py-2">ts</th><th className="text-left px-3 py-2">src</th><th className="text-left px-3 py-2">lvl</th><th className="text-left px-3 py-2">msg</th></tr>
            </thead>
            <tbody>
              {filtered.map((l, i) => (
                <tr key={i} className="border-t border-border/30 hover:bg-secondary/20">
                  <td className="px-3 py-1.5 text-muted-foreground whitespace-nowrap">{l.ts}</td>
                  <td className="px-3 py-1.5 text-accent">{l.src}</td>
                  <td className={`px-3 py-1.5 ${lvlColor[l.lvl]}`}>{l.lvl}</td>
                  <td className="px-3 py-1.5 text-foreground/90 break-all">{l.msg}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={4} className="px-3 py-6 text-center text-muted-foreground">{t("Sem resultados", "No results")}</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-[11px] text-muted-foreground">
          {t("Total: ", "Total: ")}<span className="text-foreground font-mono">{filtered.length}</span> / {LOGS.length}
        </p>
      </Panel>
    </PortfolioShell>
  );
}
