import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCode({ code }: { code: string }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="relative rounded-lg border border-border/60 bg-secondary/40">
      <pre className="overflow-x-auto p-3 pr-12 text-[12px] font-mono text-foreground"><code>{code}</code></pre>
      <button
        type="button"
        onClick={() => navigator.clipboard?.writeText(code).then(() => { setOk(true); setTimeout(() => setOk(false), 1500); })}
        className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-md border border-border/60 bg-card text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={ok ? "Copiado" : "Copiar comando"}
      >
        {ok ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  );
}
