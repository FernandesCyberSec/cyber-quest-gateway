import { ReactNode, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Download, Loader2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useLang } from "@/contexts/LanguageContext";
import { translateAnyToFr } from "@/contexts/enToFrDictionary";
import type { ReportTemplate } from "@/shared/lib/reportDrafts";

interface Props<T extends Record<string, unknown>> {
  template: ReportTemplate;
  titlePt: string;
  titleEn: string;
  legalNotice: string;
  /** Initial empty form data shape. */
  emptyData: T;
  /** Renders the form. Receives data and updater. */
  renderForm: (data: T, set: (patch: Partial<T>) => void) => ReactNode;
  /** Generates the PDF. The shell triggers this; component owns formatting. */
  generatePdf: (data: T, title: string) => Promise<void>;
  /** Optional CSV export. When provided, an "Export CSV" button is shown. */
  generateCsv?: (data: T, title: string) => Promise<void> | void;
}

/**
 * Reusable report shell: handles title, legal notice and PDF export.
 * Per product decision (2026-05), draft cloud-save was removed: reports are
 * now fill-and-export, with no persistence — eliminates auth/PII storage risk.
 */
export function ReportShell<T extends Record<string, unknown>>({
  template: _template, titlePt, titleEn, legalNotice, emptyData, renderForm, generatePdf, generateCsv,
}: Props<T>) {
  const { t, lang, pick } = useLang();
  const { toast } = useToast();
  const { draftId: _draftId } = useParams<{ draftId?: string }>();
  const localizedLegalNotice = lang === "fr" ? translateAnyToFr(legalNotice) : legalNotice;

  const [title, setTitle] = useState(pick(titlePt, titleEn));
  const [data, setData] = useState<T>(emptyData);
  const [exporting, setExporting] = useState(false);
  const [exportingCsv, setExportingCsv] = useState(false);

  // Reset title when language changes
  useEffect(() => {
    setTitle(pick(titlePt, titleEn));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  async function doExport() {
    setExporting(true);
    try {
      await generatePdf(data, title);
    } catch (e) {
      toast({ title: t("Erro a gerar PDF", "PDF error", "Erreur PDF"), description: String((e as Error).message ?? e), variant: "destructive" });
    } finally {
      setExporting(false);
    }
  }

  async function doExportCsv() {
    if (!generateCsv) return;
    setExportingCsv(true);
    try {
      await generateCsv(data, title);
    } catch (e) {
      toast({ title: t("Erro a gerar CSV", "CSV error", "Erreur CSV"), description: String((e as Error).message ?? e), variant: "destructive" });
    } finally {
      setExportingCsv(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <Link to="/reports" className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
          <ArrowLeft className="h-3.5 w-3.5" />{t("Todos os relatórios", "All reports", "Tous les rapports")}
        </Link>
        <div className="flex gap-2">
          {generateCsv && (
            <Button size="sm" variant="outline" onClick={doExportCsv} disabled={exportingCsv}>
              {exportingCsv ? <Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> : <Download className="h-4 w-4 mr-1.5" />}
              {t("Exportar CSV", "Export CSV", "Exporter CSV")}
            </Button>
          )}
          <Button size="sm" variant="default" onClick={doExport} disabled={exporting}>
            {exporting ? <Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> : <Download className="h-4 w-4 mr-1.5" />}
            {t("Exportar PDF", "Export PDF", "Exporter PDF")}
          </Button>
        </div>
      </div>

      <Card className="border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-primary mt-1" />
            <div className="flex-1">
              <CardTitle className="text-lg">{pick(titlePt, titleEn)}</CardTitle>
              <p className="text-[11px] text-muted-foreground font-mono mt-1">{localizedLegalNotice}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t("Título do relatório", "Report title", "Titre du rapport")}
            maxLength={200}
            className="font-medium"
          />
          {renderForm(data, (patch) => setData((d) => ({ ...d, ...patch })))}
        </CardContent>
      </Card>
    </div>
  );
}
