import { ReactNode, useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Download, Trash2, FilePlus, Loader2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useLang } from "@/contexts/LanguageContext";
import {
  createDraft, deleteDraft, getDraft, listDrafts, updateDraft,
  type ReportTemplate,
} from "@/shared/lib/reportDrafts";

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
}

/**
 * Reusable report shell: handles draft CRUD, title, legal notice,
 * cloud save/load/delete, and PDF export trigger.
 */
export function ReportShell<T extends Record<string, unknown>>({
  template, titlePt, titleEn, legalNotice, emptyData, renderForm, generatePdf,
}: Props<T>) {
  const { t, lang } = useLang();
  const { toast } = useToast();
  const nav = useNavigate();
  const { draftId } = useParams<{ draftId?: string }>();

  const [title, setTitle] = useState(t(titlePt, titleEn));
  const [data, setData] = useState<T>(emptyData);
  const [drafts, setDrafts] = useState<Array<{ id: string; title: string; updated_at: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    void refreshList();
  }, [template]);

  useEffect(() => {
    if (draftId) void loadDraft(draftId);
    else { setData(emptyData); setTitle(lang === "pt" ? titlePt : titleEn); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draftId]);

  async function refreshList() {
    const { data: rows } = await listDrafts(template);
    setDrafts((rows ?? []) as never);
  }

  async function loadDraft(id: string) {
    setLoading(true);
    const { data: row, error } = await getDraft(id);
    setLoading(false);
    if (error || !row) {
      toast({ title: t("Rascunho não encontrado", "Draft not found"), variant: "destructive" });
      return;
    }
    setTitle(row.title);
    setData({ ...emptyData, ...(row.data as Partial<T>) });
  }

  async function save() {
    setSaving(true);
    if (draftId) {
      const { error } = await updateDraft(draftId, title, data);
      setSaving(false);
      if (error) return toast({ title: t("Erro ao guardar", "Save error"), description: error.message, variant: "destructive" });
      toast({ title: t("Rascunho atualizado", "Draft updated") });
    } else {
      const { data: row, error } = await createDraft(template, title, data);
      setSaving(false);
      if (error || !row) return toast({ title: t("Erro ao criar", "Create error"), description: error?.message, variant: "destructive" });
      toast({ title: t("Rascunho criado", "Draft created") });
      nav(`./${row.id}`, { replace: true });
    }
    void refreshList();
  }

  async function remove() {
    if (!draftId) return;
    if (!window.confirm(t("Apagar este rascunho?", "Delete this draft?"))) return;
    const { error } = await deleteDraft(draftId);
    if (error) return toast({ title: t("Erro", "Error"), description: error.message, variant: "destructive" });
    toast({ title: t("Rascunho apagado", "Draft deleted") });
    nav("..", { replace: true });
    void refreshList();
  }

  async function doExport() {
    setExporting(true);
    try {
      await generatePdf(data, title);
    } catch (e) {
      toast({ title: t("Erro a gerar PDF", "PDF error"), description: String((e as Error).message ?? e), variant: "destructive" });
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <Link to="/reports" className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
          <ArrowLeft className="h-3.5 w-3.5" />{t("Todos os relatórios", "All reports")}
        </Link>
        <div className="flex gap-2">
          <Link to="." className="hidden">{/* placeholder for layout balance */}</Link>
          <Button size="sm" variant="outline" onClick={() => nav(".", { replace: true })}>
            <FilePlus className="h-4 w-4 mr-1.5" />{t("Novo", "New")}
          </Button>
          <Button size="sm" onClick={save} disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> : <Save className="h-4 w-4 mr-1.5" />}
            {t("Guardar", "Save")}
          </Button>
          {draftId && (
            <Button size="sm" variant="destructive" onClick={remove}>
              <Trash2 className="h-4 w-4 mr-1.5" />{t("Apagar", "Delete")}
            </Button>
          )}
          <Button size="sm" variant="default" onClick={doExport} disabled={exporting}>
            {exporting ? <Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> : <Download className="h-4 w-4 mr-1.5" />}
            {t("PDF", "PDF")}
          </Button>
        </div>
      </div>

      <Card className="border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-primary mt-1" />
            <div className="flex-1">
              <CardTitle className="text-lg">{lang === "pt" ? titlePt : titleEn}</CardTitle>
              <p className="text-[11px] text-muted-foreground font-mono mt-1">{legalNotice}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t("Título do rascunho", "Draft title")}
            maxLength={200}
            className="font-medium"
          />
          {loading ? (
            <div className="py-8 text-center"><Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" /></div>
          ) : renderForm(data, (patch) => setData((d) => ({ ...d, ...patch })))}
        </CardContent>
      </Card>

      {drafts.length > 0 && (
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm">{t("Os meus rascunhos", "My drafts")}</CardTitle></CardHeader>
          <CardContent className="space-y-1">
            {drafts.map((d) => (
              <Link key={d.id} to={`./${d.id}`}
                className={`block px-3 py-2 rounded text-sm hover:bg-secondary transition ${draftId === d.id ? "bg-primary/10 text-primary" : ""}`}>
                <div className="flex justify-between gap-2">
                  <span className="truncate">{d.title}</span>
                  <span className="text-[10px] text-muted-foreground font-mono shrink-0">
                    {new Date(d.updated_at).toLocaleString()}
                  </span>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
