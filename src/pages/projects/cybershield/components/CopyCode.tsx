import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyCode({ code }: { code: string }) {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const copy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Indisponível");
      await navigator.clipboard.writeText(code);
      setStatus("ok");
    } catch { setStatus("error"); }
  };
  return <div className="relative rounded-lg border border-border/60 bg-secondary/40">
    <pre className="overflow-x-auto p-3 pr-16 text-xs font-mono text-foreground"><code>{code}</code></pre>
    <Button type="button" variant="outline" size="icon" onClick={copy} className="absolute right-2 top-2" aria-label={status === "ok" ? "Copiado" : "Copiar comando"} title="Copiar comando">
      {status === "ok" ? <Check /> : <Copy />}
    </Button>
    <p role="status" className="px-3 text-xs text-muted-foreground">{status === "ok" ? "Comando copiado." : status === "error" ? "Não foi possível copiar. Seleciona o comando e copia-o manualmente." : ""}</p>
  </div>;
}
