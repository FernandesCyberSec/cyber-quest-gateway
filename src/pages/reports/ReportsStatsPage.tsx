import { useEffect, useMemo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Copy, FileArchive, FileText, Loader2, Pencil, RefreshCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useLang } from "@/contexts/LanguageContext";
import { useAuth } from "@/shared/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import {
  deleteDrafts,
  duplicateDraft,
  getDraft,
  listAllUserDrafts,
  REPORT_TEMPLATES,
  type ReportTemplate,
} from "@/shared/lib/reportDrafts";

interface DraftRow {
  id: string;
  template: ReportTemplate;
  title: string;
  created_at: string;
  updated_at: string;
}

const fmt = (iso: string, lang: string) =>
  new Date(iso).toLocaleString(lang === "pt" ? "pt-PT" : lang === "fr" ? "fr-FR" : "en-GB", {
    dateStyle: "short",
    timeStyle: "short",
  });

export default function ReportsStatsPage() {
  const { t, lang, pick } = useLang();
  const { user } = useAuth();
  const [drafts, setDrafts] = useState<DraftRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkAction, setBulkAction] = useState<"none" | "delete" | "duplicate" | "export">("none");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const fetchDrafts = useCallback(async () => {
    setLoading(true);
    const { data, error } = await listAllUserDrafts();
    if (error) {
      toast({ title: t("Erro a carregar", "Failed to load"), description: error.message, variant: "destructive" });
    } else {
      setDrafts((data ?? []) as DraftRow[]);
    }
    setLoading(false);
  }, [t]);

  useEffect(() => { void fetchDrafts(); }, [fetchDrafts]);

  /** Drop selections that no longer exist after a refresh. */
  useEffect(() => {
    setSelected((prev) => {
      const valid = new Set(drafts.map((d) => d.id));
      const next = new Set<string>();
      prev.forEach((id) => { if (valid.has(id)) next.add(id); });
      return next.size === prev.size ? prev : next;
    });
  }, [drafts]);

  const summary = useMemo(() => {
    const map = new Map<ReportTemplate, { count: number; last?: string }>();
    for (const d of drafts) {
      const cur = map.get(d.template) ?? { count: 0 };
      cur.count += 1;
      if (!cur.last || d.updated_at > cur.last) cur.last = d.updated_at;
      map.set(d.template, cur);
    }
    return map;
  }, [drafts]);

  const total = drafts.length;
  const meta = useMemo(
    () => Object.fromEntries(REPORT_TEMPLATES.map((r) => [r.key, r])),
    [],
  ) as Record<ReportTemplate, (typeof REPORT_TEMPLATES)[number]>;

  const allSelected = drafts.length > 0 && selected.size === drafts.length;
  const someSelected = selected.size > 0 && !allSelected;

  const toggleAll = () => {
    setSelected(allSelected ? new Set() : new Set(drafts.map((d) => d.id)));
  };
  const toggleOne = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const handleDuplicate = async (id: string) => {
    setBusyId(id);
    const { error } = await duplicateDraft(id);
    setBusyId(null);
    if (error) {
      toast({ title: t("Erro a duplicar", "Duplicate failed"), description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: t("Rascunho duplicado", "Draft duplicated") });
    void fetchDrafts();
  };

  /** Bulk: delete selected rows (after confirmation). */
  const runBulkDelete = async () => {
    setConfirmDelete(false);
    const ids = Array.from(selected);
    if (!ids.length) return;
    setBulkAction("delete");
    const { error } = await deleteDrafts(ids);
    setBulkAction("none");
    if (error) {
      toast({ title: t("Erro a apagar", "Delete failed"), description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: t("Rascunhos apagados", "Drafts deleted"), description: `${ids.length}` });
    setSelected(new Set());
    void fetchDrafts();
  };

  /** Bulk: duplicate every selected draft sequentially. */
  const runBulkDuplicate = async () => {
    const ids = Array.from(selected);
    if (!ids.length) return;
    setBulkAction("duplicate");
    let ok = 0; let fail = 0;
    for (const id of ids) {
      const { error } = await duplicateDraft(id);
      if (error) fail += 1; else ok += 1;
    }
    setBulkAction("none");
    toast({
      title: t("Duplicação em massa concluída", "Bulk duplicate finished"),
      description: `${ok} OK · ${fail} ${t("falhas", "failures")}`,
      variant: fail > 0 ? "destructive" : "default",
    });
    setSelected(new Set());
    void fetchDrafts();
  };

  /**
   * Bulk: build PDFs for every selected draft and pack them into a ZIP.
   * Loads jszip + the centralized PDF builder lazily to keep the page chunk small.
   */
  const runBulkExportZip = async () => {
    const ids = Array.from(selected);
    if (!ids.length) return;
    setBulkAction("export");
    try {
      const [{ default: JSZip }, { buildReportPdf, reportFilename }] = await Promise.all([
        import("jszip"),
        import("./lib/buildReportPdf"),
      ]);
      const zip = new JSZip();
      const folder = zip.folder("cyberstart-reports") ?? zip;
      let ok = 0; let fail = 0;
      const usedNames = new Set<string>();

      for (const id of ids) {
        const { data, error } = await getDraft(id);
        if (error || !data) { fail += 1; continue; }
        try {
          const doc = buildReportPdf(data.template, (data.data ?? {}) as Record<string, unknown>, data.title);
          // jsPDF v4: arraybuffer is the most portable Blob-friendly output
          const buf = doc.output("arraybuffer");
          let name = reportFilename(data.template, data.title);
          // De-dupe filenames inside the archive
          let n = 2;
          while (usedNames.has(name)) {
            name = name.replace(/\.pdf$/, `-${n}.pdf`);
            n += 1;
          }
          usedNames.add(name);
          folder.file(name, buf);
          ok += 1;
        } catch (err) {
          console.error("PDF build failed", id, err);
          fail += 1;
        }
      }

      if (ok === 0) {
        toast({ title: t("Nada para exportar", "Nothing to export"), description: t("Falha em todos os rascunhos.", "All drafts failed."), variant: "destructive" });
        return;
      }

      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `cyberstart-reports-${new Date().toISOString().slice(0, 10)}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      toast({
        title: t("ZIP exportado", "ZIP exported"),
        description: `${ok} PDF · ${fail} ${t("falhas", "failures")}`,
        variant: fail > 0 ? "destructive" : "default",
      });
    } catch (err) {
      console.error(err);
      toast({ title: t("Erro a exportar ZIP", "ZIP export failed"), description: String((err as Error)?.message ?? err), variant: "destructive" });
    } finally {
      setBulkAction("none");
    }
  };

  const busy = bulkAction !== "none";

  return (
    <div className="container max-w-6xl py-8 space-y-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <Link to="/reports" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground mb-2">
            <ArrowLeft className="h-3 w-3" /> {t("Voltar a Relatórios", "Back to Reports")}
          </Link>
          <h1 className="text-2xl font-bold">{t("Estatísticas de Rascunhos", "Drafts Statistics")}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t(
              "Visão geral dos teus rascunhos por template, com seleção múltipla, ações em massa e exportação em ZIP.",
              "Overview of your drafts per template, with multi-select, bulk actions and ZIP export.",
            )}
          </p>
          {user?.email && (
            <p className="text-xs text-muted-foreground mt-1 font-mono">
              {t("Sessão", "Session")}: {user.email}
            </p>
          )}
        </div>
        <Button variant="outline" size="sm" onClick={() => void fetchDrafts()} disabled={loading || busy}>
          <RefreshCw className={`h-4 w-4 mr-1 ${loading ? "animate-spin" : ""}`} />
          {t("Atualizar", "Refresh")}
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card>
          <CardHeader className="pb-1"><CardTitle className="text-xs uppercase tracking-wider text-muted-foreground">{t("Total", "Total")}</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold text-primary tabular-nums">{total}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1"><CardTitle className="text-xs uppercase tracking-wider text-muted-foreground">{t("Templates usados", "Templates used")}</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold text-accent tabular-nums">{summary.size}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1"><CardTitle className="text-xs uppercase tracking-wider text-muted-foreground">{t("Templates disponíveis", "Templates available")}</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold tabular-nums">{REPORT_TEMPLATES.length}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1"><CardTitle className="text-xs uppercase tracking-wider text-muted-foreground">{t("Última edição", "Last edit")}</CardTitle></CardHeader>
          <CardContent><div className="text-sm font-mono">{drafts[0] ? fmt(drafts[0].updated_at, lang) : "—"}</div></CardContent>
        </Card>
      </div>

      {/* Per-template breakdown */}
      <Card>
        <CardHeader><CardTitle className="text-base">{t("Por template", "By template")}</CardTitle></CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {REPORT_TEMPLATES.map((tpl) => {
              const stats = summary.get(tpl.key);
              return (
                <Link
                  key={tpl.key}
                  to={tpl.route}
                  className="rounded-lg border border-border/60 bg-card/40 p-3 hover:border-primary/50 transition-colors"
                >
                  <div className="text-xs text-muted-foreground">{tpl.category}</div>
                  <div className="text-sm font-medium mt-0.5 line-clamp-2">{pick(tpl.titlePt, tpl.titleEn)}</div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary tabular-nums">{stats?.count ?? 0}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {stats?.last ? fmt(stats.last, lang) : "—"}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* All drafts table with bulk actions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <CardTitle className="text-base">{t("Todos os rascunhos", "All drafts")}</CardTitle>
            <div
              className="flex items-center gap-2 text-xs"
              role="toolbar"
              aria-label={t("Ações em massa", "Bulk actions")}
            >
              <span className="text-muted-foreground" aria-live="polite">
                {selected.size > 0
                  ? t(`${selected.size} selecionado(s)`, `${selected.size} selected`)
                  : t("Selecione rascunhos para ações em massa", "Select drafts for bulk actions")}
              </span>
              <Button
                size="sm" variant="outline"
                disabled={selected.size === 0 || busy}
                onClick={() => void runBulkDuplicate()}
              >
                {bulkAction === "duplicate" ? <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
                {t("Duplicar", "Duplicate")}
              </Button>
              <Button
                size="sm" variant="outline"
                disabled={selected.size === 0 || busy}
                onClick={() => void runBulkExportZip()}
              >
                {bulkAction === "export" ? <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" /> : <FileArchive className="h-3.5 w-3.5 mr-1" />}
                {t("Exportar ZIP", "Export ZIP")}
              </Button>
              <Button
                size="sm" variant="destructive"
                disabled={selected.size === 0 || busy}
                onClick={() => setConfirmDelete(true)}
              >
                {bulkAction === "delete" ? <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" /> : <Trash2 className="h-3.5 w-3.5 mr-1" />}
                {t("Apagar", "Delete", "Supprimer")}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-10"><Loader2 className="h-5 w-5 animate-spin text-primary" /></div>
          ) : drafts.length === 0 ? (
            <p className="text-sm text-muted-foreground italic py-6 text-center">
              {t("Sem rascunhos. Cria um relatório para começar.", "No drafts. Create a report to get started.")}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">
                      <Checkbox
                        checked={allSelected ? true : someSelected ? "indeterminate" : false}
                        onCheckedChange={toggleAll}
                        aria-label={t("Selecionar todos", "Select all")}
                        disabled={busy}
                      />
                    </TableHead>
                    <TableHead>{t("Título", "Title")}</TableHead>
                    <TableHead>{t("Template", "Template")}</TableHead>
                    <TableHead className="hidden md:table-cell">{t("Criado", "Created")}</TableHead>
                    <TableHead>{t("Modificado", "Updated")}</TableHead>
                    <TableHead className="text-right">{t("Ações", "Actions")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {drafts.map((d) => {
                    const tpl = meta[d.template];
                    const isSelected = selected.has(d.id);
                    return (
                      <TableRow key={d.id} data-state={isSelected ? "selected" : undefined}>
                        <TableCell>
                          <Checkbox
                            checked={isSelected}
                            onCheckedChange={() => toggleOne(d.id)}
                            aria-label={t(`Selecionar ${d.title}`, `Select ${d.title}`)}
                            disabled={busy}
                          />
                        </TableCell>
                        <TableCell className="font-medium max-w-[280px] truncate">{d.title}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-[10px]">
                            {tpl ? (pick(tpl.titlePt, tpl.titleEn)) : d.template}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-xs font-mono text-muted-foreground">{fmt(d.created_at, lang)}</TableCell>
                        <TableCell className="text-xs font-mono">{fmt(d.updated_at, lang)}</TableCell>
                        <TableCell className="text-right space-x-1">
                          {tpl && (
                            <Button asChild size="sm" variant="ghost">
                              <Link to={`${tpl.route}/${d.id}`} aria-label={t("Editar", "Edit", "Modifier")}>
                                <Pencil className="h-3.5 w-3.5" />
                              </Link>
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDuplicate(d.id)}
                            disabled={busyId === d.id || busy}
                            aria-label={t("Duplicar", "Duplicate")}
                          >
                            {busyId === d.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Copy className="h-3.5 w-3.5" />}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <p className="text-[11px] text-muted-foreground italic flex items-start gap-1.5">
        <FileText className="h-3 w-3 mt-0.5 shrink-0" />
        {t(
          "Os rascunhos são privados (RLS por utilizador). PDFs são gerados localmente no browser; nenhum dado é enviado para servidores externos.",
          "Drafts are private (per-user RLS). PDFs are generated locally in your browser; no data is sent to external servers.",
        )}
      </p>

      <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("Apagar rascunhos selecionados?", "Delete selected drafts?")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t(
                `Esta ação é permanente e remove ${selected.size} rascunho(s). Os PDFs já exportados não são afetados.`,
                `This action is permanent and removes ${selected.size} draft(s). Already-exported PDFs are unaffected.`,
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("Cancelar", "Cancel", "Annuler")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => void runBulkDelete()}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {t("Apagar", "Delete", "Supprimer")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
