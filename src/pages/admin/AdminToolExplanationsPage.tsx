import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2, Save, UploadCloud, Search, FileJson, ShieldCheck, Download, Upload, GitCompareArrows } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useLang } from "@/contexts/LanguageContext";
import {
  loadCatalogFromDb,
  publishCatalogSnapshot,
  upsertExplanation,
} from "@/shared/lib/toolExplanationsRemote";
import bundled from "@/shared/lib/tool-explanations.json";
import type { ToolExplanation, ToolExplanationCatalog } from "@/shared/lib/toolExplanations";
import { loadToolExplanations } from "@/shared/lib/toolExplanations";

const empty: ToolExplanation = {
  whatPt: "", whatEn: "",
  whatBulletsPt: [], whatBulletsEn: [],
  preventsPt: "", preventsEn: "",
  preventsBulletsPt: [], preventsBulletsEn: [],
  howToPt: "", howToEn: "",
  howToBulletsPt: [], howToBulletsEn: [],
};

const linesToArr = (s: string): string[] => s.split("\n").map((l) => l.trim()).filter(Boolean);
const arrToLines = (a: string[] | undefined): string => (a ?? []).join("\n");

interface DiffEntry { key: string; type: "added" | "removed" | "changed" }

function computeDiff(current: ToolExplanationCatalog, next: ToolExplanationCatalog): DiffEntry[] {
  const out: DiffEntry[] = [];
  const all = new Set([...Object.keys(current), ...Object.keys(next)]);
  for (const k of all) {
    if (!(k in current)) out.push({ key: k, type: "added" });
    else if (!(k in next)) out.push({ key: k, type: "removed" });
    else if (JSON.stringify(current[k]) !== JSON.stringify(next[k])) out.push({ key: k, type: "changed" });
  }
  return out.sort((a, b) => a.key.localeCompare(b.key));
}

export default function AdminToolExplanationsPage() {
  const { t } = useLang();
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);

  const [catalog, setCatalog] = useState<ToolExplanationCatalog>(bundled as ToolExplanationCatalog);
  const [serverCatalog, setServerCatalog] = useState<ToolExplanationCatalog>({});
  const [activeKey, setActiveKey] = useState<string>("");
  const [filter, setFilter] = useState("");
  const [draft, setDraft] = useState<ToolExplanation>(empty);
  const [busy, setBusy] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [diffOpen, setDiffOpen] = useState(false);

  useEffect(() => {
    void (async () => {
      const remote = await loadCatalogFromDb();
      if (remote && Object.keys(remote).length > 0) {
        setCatalog((prev) => ({ ...prev, ...remote }));
        setServerCatalog(remote);
      }
    })();
  }, []);

  useEffect(() => {
    if (activeKey && catalog[activeKey]) setDraft({ ...empty, ...catalog[activeKey] });
  }, [activeKey, catalog]);

  const keys = useMemo(() => {
    const all = Object.keys(catalog).sort();
    if (!filter.trim()) return all;
    const f = filter.toLowerCase();
    return all.filter((k) => k.toLowerCase().includes(f));
  }, [catalog, filter]);

  const diff = useMemo(() => computeDiff(serverCatalog, catalog), [serverCatalog, catalog]);

  function updateField<K extends keyof ToolExplanation>(k: K, v: ToolExplanation[K]) {
    setDraft((d) => ({ ...d, [k]: v }));
  }

  async function save() {
    if (!activeKey) return;
    setBusy(true);
    const { error } = await upsertExplanation(activeKey, draft);
    setBusy(false);
    if (error) {
      toast({ title: t("Erro ao guardar", "Save error"), description: error.message, variant: "destructive" });
      return;
    }
    setCatalog((c) => ({ ...c, [activeKey]: draft }));
    toast({ title: t("Guardado", "Saved"), description: activeKey });
  }

  function createNew() {
    const key = window.prompt(t("Chave da nova entrada (ex: nmap, gdpr-center)", "New entry key"))?.trim();
    if (!key) return;
    if (catalog[key]) return toast({ title: t("Já existe", "Already exists"), variant: "destructive" });
    setCatalog((c) => ({ ...c, [key]: { ...empty } }));
    setActiveKey(key);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(catalog, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tool-explanations-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function importJson(file: File) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
        throw new Error("Root must be an object keyed by tool_key.");
      }
      const merged = { ...catalog, ...parsed } as ToolExplanationCatalog;
      setCatalog(merged);
      toast({ title: t("Importado", "Imported"), description: `${Object.keys(parsed).length} ${t("entradas", "entries")}` });
    } catch (e) {
      toast({ title: t("Erro a importar", "Import error"), description: String((e as Error).message ?? e), variant: "destructive" });
    }
  }

  async function publish() {
    setPublishing(true);
    const { error } = await publishCatalogSnapshot(catalog);
    if (error) {
      toast({ title: t("Erro ao publicar", "Publish error"), description: error.message, variant: "destructive" });
    } else {
      toast({ title: t("Snapshot publicado", "Snapshot published") });
      setServerCatalog(catalog);
      void loadToolExplanations();
    }
    setPublishing(false);
    setDiffOpen(false);
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <header className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 ring-2 ring-primary/30 flex items-center justify-center">
            <ShieldCheck className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold">{t("Editor de explicações de ferramentas", "Tool explanations editor")}</h1>
            <p className="text-xs text-muted-foreground">
              {t("Apenas administradores · revê o diff antes de publicar.", "Admins only · review the diff before publishing.")}
            </p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <input
            ref={fileRef} type="file" accept="application/json" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) void importJson(f); e.target.value = ""; }}
          />
          <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4 mr-1.5" />{t("Importar JSON", "Import JSON")}
          </Button>
          <Button variant="outline" size="sm" onClick={exportJson}>
            <Download className="h-4 w-4 mr-1.5" />{t("Exportar JSON", "Export JSON")}
          </Button>
          <Button variant="outline" size="sm" onClick={createNew}>
            <FileJson className="h-4 w-4 mr-1.5" />{t("Nova entrada", "New entry")}
          </Button>
          <Button size="sm" onClick={() => setDiffOpen(true)} disabled={diff.length === 0}>
            <GitCompareArrows className="h-4 w-4 mr-1.5" />
            {t("Rever & publicar", "Review & publish")}
            {diff.length > 0 && <Badge variant="secondary" className="ml-2 h-5">{diff.length}</Badge>}
          </Button>
        </div>
      </header>

      <div className="grid lg:grid-cols-[280px_1fr] gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">{t("Entradas", "Entries")}</CardTitle>
            <CardDescription className="text-xs">{keys.length} {t("itens", "items")}</CardDescription>
            <div className="relative mt-2">
              <Search className="absolute left-2 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input placeholder={t("Filtrar…", "Filter…")} value={filter} onChange={(e) => setFilter(e.target.value)} className="pl-7 h-8 text-xs" />
            </div>
          </CardHeader>
          <CardContent className="max-h-[60vh] overflow-y-auto p-2 space-y-0.5">
            {keys.map((k) => {
              const changed = diff.find((d) => d.key === k);
              return (
                <button
                  key={k}
                  onClick={() => setActiveKey(k)}
                  className={`w-full text-left text-xs px-2 py-1.5 rounded font-mono hover:bg-secondary transition flex items-center justify-between gap-2 ${
                    activeKey === k ? "bg-primary/10 text-primary" : "text-foreground"
                  }`}
                >
                  <span className="truncate">{k}</span>
                  {changed && (
                    <span className={`text-[9px] uppercase tracking-wider px-1 rounded shrink-0 ${
                      changed.type === "added" ? "bg-primary/15 text-primary"
                      : changed.type === "removed" ? "bg-destructive/15 text-destructive"
                      : "bg-warning/15 text-warning"
                    }`}>{changed.type}</span>
                  )}
                </button>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <div>
              <CardTitle className="text-base font-mono">{activeKey || t("Selecciona uma entrada", "Pick an entry")}</CardTitle>
              {activeKey && <Badge variant="outline" className="mt-1 text-[10px]">tool_key</Badge>}
            </div>
            <Button onClick={save} disabled={!activeKey || busy} size="sm">
              {busy ? <Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> : <Save className="h-4 w-4 mr-1.5" />}
              {t("Guardar na BD", "Save to DB")}
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {!activeKey ? (
              <p className="text-sm text-muted-foreground py-12 text-center">
                {t("Escolhe uma entrada à esquerda ou cria uma nova.", "Pick an entry on the left or create a new one.")}
              </p>
            ) : (
              <>
                {(["what", "prevents", "howTo"] as const).map((sec) => (
                  <fieldset key={sec} className="border rounded-lg p-3 space-y-2">
                    <legend className="text-xs uppercase tracking-wider px-1 text-muted-foreground font-mono">
                      {sec === "what" ? t("O que faz", "What it does")
                        : sec === "prevents" ? t("O que previne", "What it prevents")
                        : t("Como prevenir", "How to prevent")}
                    </legend>
                    <div className="grid md:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label className="text-xs">PT</Label>
                        <Textarea value={draft[`${sec}Pt` as const] as string}
                          onChange={(e) => updateField(`${sec}Pt` as keyof ToolExplanation, e.target.value as never)}
                          rows={3} className="text-xs" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">EN</Label>
                        <Textarea value={draft[`${sec}En` as const] as string}
                          onChange={(e) => updateField(`${sec}En` as keyof ToolExplanation, e.target.value as never)}
                          rows={3} className="text-xs" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">{t("Bullets PT", "Bullets PT")}</Label>
                        <Textarea value={arrToLines(draft[`${sec}BulletsPt` as keyof ToolExplanation] as string[] | undefined)}
                          onChange={(e) => updateField(`${sec}BulletsPt` as keyof ToolExplanation, linesToArr(e.target.value) as never)}
                          rows={4} className="text-xs font-mono" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">{t("Bullets EN", "Bullets EN")}</Label>
                        <Textarea value={arrToLines(draft[`${sec}BulletsEn` as keyof ToolExplanation] as string[] | undefined)}
                          onChange={(e) => updateField(`${sec}BulletsEn` as keyof ToolExplanation, linesToArr(e.target.value) as never)}
                          rows={4} className="text-xs font-mono" />
                      </div>
                    </div>
                  </fieldset>
                ))}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={diffOpen} onOpenChange={setDiffOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{t("Diff vs. snapshot publicado", "Diff vs. published snapshot")}</DialogTitle>
          </DialogHeader>
          <div className="max-h-[50vh] overflow-y-auto space-y-1 font-mono text-xs">
            {diff.length === 0 ? (
              <p className="text-muted-foreground italic">{t("Sem alterações.", "No changes.")}</p>
            ) : diff.map((d) => (
              <div key={d.key} className="flex items-center justify-between border-b py-1">
                <span>{d.key}</span>
                <span className={`uppercase text-[10px] px-1.5 rounded ${
                  d.type === "added" ? "bg-primary/15 text-primary"
                  : d.type === "removed" ? "bg-destructive/15 text-destructive"
                  : "bg-warning/15 text-warning"
                }`}>{d.type}</span>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDiffOpen(false)}>{t("Cancelar", "Cancel", "Annuler")}</Button>
            <Button onClick={publish} disabled={publishing || diff.length === 0}>
              {publishing ? <Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> : <UploadCloud className="h-4 w-4 mr-1.5" />}
              {t("Publicar snapshot", "Publish snapshot")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
