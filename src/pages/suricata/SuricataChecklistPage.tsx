import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle, RotateCcw, Printer } from "lucide-react";
import { SuricataShell, SuricataPageHeader } from "./SuricataLayout";
import { LAB_CHECKLIST } from "./data/suricataLab";
import { useLang } from "@/contexts/LanguageContext";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const LS_KEY = "suricata-lab-checklist";

function load(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export default function SuricataChecklistPage() {
  const { t, pick } = useLang();
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => { setDone(load()); }, []);

  const persist = useCallback((next: Record<string, boolean>) => {
    setDone(next);
    try { localStorage.setItem(LS_KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
  }, []);

  const toggle = useCallback((id: string) => {
    persist({ ...done, [id]: !done[id] });
  }, [done, persist]);

  const total = useMemo(() => LAB_CHECKLIST.reduce((n, p) => n + p.items.length, 0), []);
  const completed = useMemo(
    () => LAB_CHECKLIST.reduce((n, p) => n + p.items.filter((i) => done[i.id]).length, 0),
    [done],
  );
  const pct = total ? Math.round((completed / total) * 100) : 0;

  return (
    <SuricataShell>
      <SuricataPageHeader
        kicker="Suricata · Laboratório"
        titlePt="Checklist guiada — integrar a stack Suricata no laboratório"
        titleEn="Guided checklist — integrating the Suricata stack in the lab"
        descPt="Cinco fases, da captura de tráfego pelo sensor na VLAN 90 até à operação contínua. Cada passo traz o critério de validação que confirma o funcionamento. O progresso fica guardado neste navegador."
        descEn="Five phases, from traffic capture by the sensor on VLAN 90 to continuous operation. Every step carries the validation criterion that proves it works. Progress is saved in this browser."
      />

      <div className="mb-6 rounded-xl border border-border/60 bg-card/50 p-4">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="text-sm font-medium text-foreground">
            {t("Progresso", "Progress")}: <span className="font-mono text-orange-400">{completed}/{total}</span> ({pct}%)
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="h-3.5 w-3.5 mr-1.5" /> {t("Imprimir / PDF", "Print / PDF")}
            </Button>
            <Button variant="outline" size="sm" onClick={() => persist({})}>
              <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> {t("Reiniciar", "Reset")}
            </Button>
          </div>
        </div>
        <Progress value={pct} />
      </div>

      <div className="space-y-5">
        {LAB_CHECKLIST.map((phase) => {
          const phaseDone = phase.items.filter((i) => done[i.id]).length;
          return (
            <section key={phase.id} className="rounded-xl border border-border/60 bg-card/40 p-4">
              <header className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-foreground">{pick(phase.titlePt, phase.titleEn)}</h2>
                <span className="font-mono text-[11px] text-muted-foreground">{phaseDone}/{phase.items.length}</span>
              </header>
              <ul className="space-y-2">
                {phase.items.map((item) => {
                  const isDone = !!done[item.id];
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggle(item.id)}
                        aria-pressed={isDone}
                        className={`w-full text-left flex gap-3 rounded-lg border p-3 min-h-[44px] transition-colors ${
                          isDone ? "border-emerald-500/40 bg-emerald-500/5" : "border-border/60 bg-background/40 hover:border-orange-500/40"
                        }`}
                      >
                        {isDone
                          ? <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                          : <Circle className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" aria-hidden="true" />}
                        <span className="min-w-0">
                          <span className={`block text-sm ${isDone ? "text-foreground/70 line-through" : "text-foreground"}`}>
                            {pick(item.pt, item.en)}
                          </span>
                          <span className="mt-1 block text-[12px] text-muted-foreground">
                            <span className="font-mono uppercase tracking-wider text-[10px] text-orange-400 mr-1.5">
                              {t("Validação", "Validation")}
                            </span>
                            {pick(item.validationPt, item.validationEn)}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </SuricataShell>
  );
}
