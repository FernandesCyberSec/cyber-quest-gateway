import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { REPO, SCREENSHOTS } from "../data";

export function ScreenshotGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const shot = open !== null ? SCREENSHOTS[open] : null;
  return (
    <section aria-labelledby="cs-gallery">
      <h2 id="cs-gallery" className="text-lg font-semibold text-foreground mb-3">Capturas de ecrã</h2>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {SCREENSHOTS.map((s, i) => (
          <Button variant="ghost" key={s.src} type="button" onClick={() => setOpen(i)} className="h-auto p-0 overflow-hidden rounded-lg border border-border/60 bg-card/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={`Ampliar: ${s.alt}`}>
            <img src={s.src} alt={s.alt} loading="lazy" className="aspect-video w-full object-contain hover:opacity-90 transition-opacity" />
          </Button>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Últimas capturas disponibilizadas pelo projeto no GitHub, verificadas em 11/12/2026. O README identifica-as como sendo da v4.0, não da versão atual; algumas etiquetas mudaram (ex.: "RAM Dump" é agora "Volatile State"). <a href={`${REPO}/tree/main/docs`} target="_blank" rel="noreferrer" className="underline text-primary">Consultar os originais</a>.</p>
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-5xl p-2">
          <DialogTitle className="sr-only">{shot?.alt}</DialogTitle>
          <DialogDescription className="sr-only">Captura original do projeto CyberShield DFIR.</DialogDescription>
          {shot && <img src={shot.src} alt={shot.alt} className="w-full max-h-[80vh] object-contain rounded" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}
