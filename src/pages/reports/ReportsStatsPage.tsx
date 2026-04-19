import { useEffect, useMemo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Copy, FileText, Loader2, Pencil, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useLang } from "@/contexts/LanguageContext";
import { useAuth } from "@/shared/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import {
  duplicateDraft,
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
  new Date(iso).toLocaleString(lang === "pt" ? "pt-PT" : "en-GB", {
    dateStyle: "short",
    timeStyle: "short",
  });

export default function ReportsStatsPage() {
  const { t, lang } = useLang();
  const { user } = useAuth();
  const [drafts, setDrafts] = useState<DraftRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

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

  /** Counts + last update per template. */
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
              "Visão geral dos teus rascunhos por template, com datas de modificação e duplicação rápida.",
              "Overview of your drafts per template, with modification dates and quick duplication.",
            )}
          </p>
          {user?.email && (
            <p className="text-xs text-muted-foreground mt-1 font-mono">
              {t("Sessão", "Session")}: {user.email}
            </p>
          )}
        </div>
        <Button variant="outline" size="sm" onClick={() => void fetchDrafts()} disabled={loading}>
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
              const s = summary.get(tpl.key);
              return (
                <Link
                  key={tpl.key}
                  to={tpl.route}
                  className="rounded-lg border border-border/60 bg-card/40 p-3 hover:border-primary/50 transition-colors"
                >
                  <div className="text-xs text-muted-foreground">{tpl.category}</div>
                  <div className="text-sm font-medium mt-0.5 line-clamp-2">{lang === "pt" ? tpl.titlePt : tpl.titleEn}</div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary tabular-nums">{s?.count ?? 0}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {s?.last ? fmt(s.last, lang) : "—"}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* All drafts table */}
      <Card>
        <CardHeader><CardTitle className="text-base">{t("Todos os rascunhos", "All drafts")}</CardTitle></CardHeader>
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
                    return (
                      <TableRow key={d.id}>
                        <TableCell className="font-medium max-w-[280px] truncate">{d.title}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-[10px]">
                            {tpl ? (lang === "pt" ? tpl.titlePt : tpl.titleEn) : d.template}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-xs font-mono text-muted-foreground">{fmt(d.created_at, lang)}</TableCell>
                        <TableCell className="text-xs font-mono">{fmt(d.updated_at, lang)}</TableCell>
                        <TableCell className="text-right space-x-1">
                          {tpl && (
                            <Button asChild size="sm" variant="ghost">
                              <Link to={`${tpl.route}/${d.id}`} aria-label={t("Editar", "Edit")}>
                                <Pencil className="h-3.5 w-3.5" />
                              </Link>
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDuplicate(d.id)}
                            disabled={busyId === d.id}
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
          "Os rascunhos são privados (RLS por utilizador). Apenas tu vês os teus dados.",
          "Drafts are private (per-user RLS). Only you can see your data.",
        )}
      </p>
    </div>
  );
}
