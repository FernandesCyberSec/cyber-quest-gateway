import { memo, useEffect, useState } from "react";
import { useLang } from "@/contexts/LanguageContext";

/** Isolated clock — only this component re-renders every second. */
const Clock = memo(function Clock() {
  const [now, setNow] = useState<string>(() => formatNow());
  useEffect(() => {
    const id = window.setInterval(() => setNow(formatNow()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span>{now}</span>;
});

/** "◉ LIVE  [Center Name]  [datetime] | Ambiente: Laboratório" — fixed-height, CLS-safe. */
function LiveHeaderImpl({ centerName }: { centerName: string }) {
  const { t } = useLang();
  return (
    <div
      className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-md border border-border/60 bg-card/40 px-3 py-2 font-mono text-[11px]"
      style={{ minHeight: 36 }}
    >
      <div className="flex items-center gap-2">
        <span className="relative inline-flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="text-accent">LIVE</span>
        <span className="text-foreground font-semibold">{centerName}</span>
      </div>
      <div className="text-muted-foreground tabular-nums">
        <Clock />
        <span className="mx-2">|</span>
        <span>
          {t("Ambiente", "Environment")}: <span className="text-primary">{t("Laboratório", "Lab")}</span>
        </span>
      </div>
    </div>
  );
}

export const LiveHeader = memo(LiveHeaderImpl);

function formatNow(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
