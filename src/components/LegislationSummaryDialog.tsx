import { useState, useEffect, lazy, Suspense } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileText, Loader2 } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const ReactMarkdown = lazy(() => import("react-markdown"));

interface Props {
  legislationKey: string;
  title: string;
}

export function LegislationSummaryDialog({ legislationKey, title }: Props) {
  const { t } = useLang();
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open || content !== null) return;
    setLoading(true);
    fetch(`/legislation-summaries/${legislationKey}.json`)
      .then((r) => r.json())
      .then((data: { pt: string; en: string }) => {
        setContent(t(data.pt, data.en));
      })
      .catch(() => setContent(t("Erro ao carregar resumo.", "Error loading summary.")))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, legislationKey]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-1.5 rounded-md bg-primary/15 border border-primary/25 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/25 transition-colors">
          <FileText className="h-3.5 w-3.5" />
          {t("Resumo do Documento", "Document Summary", "Résumé du Document")}
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg font-mono">{title}</DialogTitle>
        </DialogHeader>
        <div className="mt-4 text-sm text-muted-foreground leading-relaxed">
          {loading && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          )}
          {content && (
            <Suspense fallback={<div className="whitespace-pre-wrap">{content}</div>}>
              <div className="prose prose-sm prose-invert max-w-none [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:mt-4 [&_h2]:mb-1 [&_p]:mb-2">
                <ReactMarkdown>{content}</ReactMarkdown>
              </div>
            </Suspense>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
