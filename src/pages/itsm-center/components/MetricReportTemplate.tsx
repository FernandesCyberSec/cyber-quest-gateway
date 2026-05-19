import { useMemo, useState } from "react";
import { Download, FileText, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { renderReportPdf } from "@/pages/reports/lib/renderReportPdf";
import { downloadCsv, recordAndTablesToCsv } from "@/shared/lib/csvExport";
import { useLang } from "@/contexts/LanguageContext";

export type TemplateField = {
  key: string;
  labelPt: string; labelEn: string;
  /** Instruction shown as placeholder + helper text. */
  hintPt: string; hintEn: string;
  type?: "text" | "textarea" | "date";
  rows?: number;
  full?: boolean;
};

export type TemplateTable = {
  key: string;
  labelPt: string; labelEn: string;
  addLabelPt: string; addLabelEn: string;
  columns: Array<{ key: string; labelPt: string; labelEn: string; hintPt?: string; hintEn?: string; width?: string }>;
  pdfWidths: number[];
};

export interface ReportTemplateSpec {
  filenameBase: string;          // e.g. "ir-sla-report"
  titlePt: string; titleEn: string;
  subtitlePt: string; subtitleEn: string;
  legalNotice: string;
  accent: [number, number, number];
  fields: TemplateField[];
  tables: TemplateTable[];
  pdfSections: Array<{
    headingPt: string; headingEn: string;
    fieldKeys?: string[]; tableKey?: string; bodyKey?: string;
  }>;
}

type Row = Record<string, string>;
type Data = Record<string, string | Row[]>;

function buildEmpty(spec: ReportTemplateSpec): Data {
  const d: Data = {};
  spec.fields.forEach((f) => (d[f.key] = ""));
  spec.tables.forEach((t) => (d[t.key] = []));
  return d;
}

export function MetricReportTemplate({ spec, accent }: { spec: ReportTemplateSpec; accent: string }) {
  const { t, pick } = useLang();
  const [data, setData] = useState<Data>(() => buildEmpty(spec));

  const set = (patch: Partial<Data>) => setData((d) => ({ ...d, ...patch } as Data));

  const hasContent = useMemo(
    () => Object.values(data).some((v) => (Array.isArray(v) ? v.length > 0 : (v as string).trim().length > 0)),
    [data],
  );

  const exportPdf = () => {
    const sections = spec.pdfSections.map((s) => {
      const heading = pick(s.headingPt, s.headingEn);
      if (s.tableKey) {
        const tbl = spec.tables.find((tt) => tt.key === s.tableKey);
        if (!tbl) return { heading, body: "" };
        return {
          heading,
          table: {
            headers: tbl.columns.map((c) => pick(c.labelPt, c.labelEn)),
            widths: tbl.pdfWidths,
            rows: ((data[tbl.key] as Row[]) ?? []).map((r) => tbl.columns.map((c) => r[c.key] ?? "")),
          },
        };
      }
      if (s.bodyKey) return { heading, body: (data[s.bodyKey] as string) ?? "" };
      return {
        heading,
        fields: (s.fieldKeys ?? []).map((k) => {
          const f = spec.fields.find((ff) => ff.key === k);
          return { label: pick(f?.labelPt ?? k, f?.labelEn ?? k), value: (data[k] as string) ?? "" };
        }),
      };
    });
    const doc = renderReportPdf({
      title: pick(spec.titlePt, spec.titleEn),
      subtitle: pick(spec.subtitlePt, spec.subtitleEn),
      legalLine: spec.legalNotice,
      accent: spec.accent,
      sections,
    });
    doc.save(`${spec.filenameBase}-${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  const exportCsv = () => {
    const meta: Record<string, string> = {};
    spec.fields.forEach((f) => { meta[pick(f.labelPt, f.labelEn)] = (data[f.key] as string) ?? ""; });
    const tables = spec.tables.map((tbl) => ({
      name: pick(tbl.labelPt, tbl.labelEn),
      headers: tbl.columns.map((c) => pick(c.labelPt, c.labelEn)),
      rows: ((data[tbl.key] as Row[]) ?? []).map((r) => tbl.columns.map((c) => r[c.key] ?? "")),
    }));
    downloadCsv(`${spec.filenameBase}-${new Date().toISOString().slice(0, 10)}.csv`, recordAndTablesToCsv(meta, tables));
  };

  return (
    <div className="rounded-xl border border-border/60 bg-card/60 p-5 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <FileText className="h-5 w-5 shrink-0 mt-0.5" style={{ color: accent }} />
          <div className="min-w-0">
            <h3 className="text-base font-semibold">{pick(spec.titlePt, spec.titleEn)}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{pick(spec.subtitlePt, spec.subtitleEn)}</p>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button size="sm" variant="outline" onClick={exportPdf} disabled={!hasContent}>
            <Download className="h-3.5 w-3.5 mr-1.5" />PDF
          </Button>
          <Button size="sm" variant="outline" onClick={exportCsv} disabled={!hasContent}>
            <Download className="h-3.5 w-3.5 mr-1.5" />CSV
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {spec.fields.map((f) => {
          const value = (data[f.key] as string) ?? "";
          const label = pick(f.labelPt, f.labelEn);
          const hint = pick(f.hintPt, f.hintEn);
          const wrap = f.full ? "md:col-span-2" : "";
          return (
            <div key={f.key} className={wrap}>
              <Label className="text-xs">{label}</Label>
              {f.type === "textarea" ? (
                <Textarea rows={f.rows ?? 3} value={value} placeholder={hint}
                          onChange={(e) => set({ [f.key]: e.target.value } as Partial<Data>)} />
              ) : (
                <Input type={f.type ?? "text"} value={value} placeholder={hint}
                       onChange={(e) => set({ [f.key]: e.target.value } as Partial<Data>)} />
              )}
              <p className="text-[10px] text-muted-foreground mt-0.5 italic">{hint}</p>
            </div>
          );
        })}
      </div>

      {spec.tables.map((tbl) => (
        <TableEditor key={tbl.key} tbl={tbl}
                     rows={(data[tbl.key] as Row[]) ?? []}
                     onChange={(rows) => set({ [tbl.key]: rows } as Partial<Data>)} />
      ))}

      <p className="text-[11px] text-muted-foreground italic">
        {t(
          "Cada campo tem instruções no rodapé/placeholder. Preenche, exporta em PDF ou CSV e arquiva como evidência.",
          "Each field has hints in the placeholder. Fill it in, export to PDF or CSV and archive as evidence.",
        )}
      </p>
    </div>
  );
}

function TableEditor({
  tbl, rows, onChange,
}: {
  tbl: TemplateTable;
  rows: Row[];
  onChange: (r: Row[]) => void;
}) {
  const { pick } = useLang();
  const empty: Row = Object.fromEntries(tbl.columns.map((c) => [c.key, ""]));
  const update = (i: number, k: string, v: string) => {
    const next = rows.slice();
    next[i] = { ...next[i], [k]: v };
    onChange(next);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-xs">{pick(tbl.labelPt, tbl.labelEn)}</Label>
        <Button type="button" size="sm" variant="outline" className="h-7 text-xs"
                onClick={() => onChange([...rows, { ...empty }])}>
          <Plus className="h-3 w-3 mr-1" />{pick(tbl.addLabelPt, tbl.addLabelEn)}
        </Button>
      </div>
      {rows.length === 0 ? (
        <p className="text-[11px] text-muted-foreground italic">— vazio —</p>
      ) : (
        <div className="space-y-2">
          {rows.map((row, i) => (
            <div key={i} className="grid gap-1.5 items-end p-2 rounded-md border border-border/60 bg-muted/30"
                 style={{ gridTemplateColumns: `${tbl.columns.map((c) => c.width || "1fr").join(" ")} auto` }}>
              {tbl.columns.map((c) => (
                <div key={c.key}>
                  {i === 0 && (
                    <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {pick(c.labelPt, c.labelEn)}
                    </Label>
                  )}
                  <Input value={row[c.key] ?? ""} placeholder={pick(c.hintPt ?? "", c.hintEn ?? "")}
                         onChange={(e) => update(i, c.key, e.target.value)} className="h-8 text-xs" />
                </div>
              ))}
              <Button type="button" size="icon" variant="ghost"
                      onClick={() => onChange(rows.filter((_, idx) => idx !== i))}
                      className="h-8 w-8 text-destructive">
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
