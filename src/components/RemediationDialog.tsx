import { useState, useEffect, useRef, ReactNode } from "react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Terminal, AlertTriangle, ShieldAlert } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export type RemediationProps = {
  trigger: ReactNode;
  toolName: string;
  actionPt: string;
  actionEn: string;
  command: string;
  /** Lines of fake output to "play" line by line on Simulate. */
  simulatedOutput: string[];
  /** Optional regulatory references shown in the legal block. */
  references?: string[];
};

/**
 * Educational-only remediation dialog with simulated terminal output.
 * NEVER executes anything — this is a safe lab simulation.
 */
export function RemediationDialog({ trigger, toolName, actionPt, actionEn, command, simulatedOutput, references }: RemediationProps) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [lines, setLines] = useState<string[]>([]);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const reset = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setLines([]);
    setPlaying(false);
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) reset();
  };

  const simulate = () => {
    reset();
    setPlaying(true);
    simulatedOutput.forEach((line, i) => {
      const id = window.setTimeout(() => {
        setLines((l) => [...l, line]);
        if (i === simulatedOutput.length - 1) setPlaying(false);
      }, 350 * (i + 1));
      timersRef.current.push(id);
    });
  };

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent className="max-w-xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 font-mono">
            <ShieldAlert className="h-4 w-4 text-primary" />
            {toolName} — {t("Remediação simulada", "Simulated remediation")}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-foreground/90">
            <span className="block mb-2">
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{t("Ação", "Action")}: </span>
              {lang === "pt" ? actionPt : actionEn}
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Command block — fixed min-height to prevent CLS while output animates */}
        <div className="rounded-md border border-border/60 bg-secondary/50 font-mono text-[12px]" style={{ minHeight: 160 }}>
          <div className="flex items-center gap-2 border-b border-border/50 px-3 py-1.5 text-muted-foreground">
            <Terminal className="h-3.5 w-3.5" />
            <span>lab@secops:~$</span>
          </div>
          <div className="px-3 py-2 space-y-1">
            <div className="text-primary">$ {command}</div>
            {lines.map((l, i) => (
              <div key={i} className="text-foreground/80 whitespace-pre-wrap break-words">
                {l}
              </div>
            ))}
            {playing && <div className="text-muted-foreground animate-pulse">▌</div>}
          </div>
        </div>

        {/* Legal block — REQUIRED on every dialog */}
        <div
          className="rounded-md border border-warning/30 bg-warning/5 px-3 py-2 text-[11px] text-foreground/85"
          role="alert"
        >
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-3.5 w-3.5 text-warning mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-warning">
                {t("Fins educativos — ambiente de laboratório.", "Educational use only — lab environment.")}
              </p>
              <p className="mt-1">
                {t(
                  "Nunca executar sem autorização explícita por escrito. Lei do Cibercrime (Lei 109/2009) e RGPD aplicáveis.",
                  "Never execute without explicit written authorization. Cybercrime Law (109/2009) and GDPR apply.",
                )}
              </p>
              {references && references.length > 0 && (
                <p className="mt-1 text-muted-foreground">
                  {t("Referências", "References")}: {references.join(" · ")}
                </p>
              )}
            </div>
          </div>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel onClick={reset}>{t("Cancelar", "Cancel", "Annuler")}</AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              simulate();
            }}
            disabled={playing}
            className="font-mono"
          >
            {playing ? t("A simular…", "Simulating…") : t("Simular (Lab Only)", "Simulate (Lab Only)")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
