import { ReportShell } from "./ReportShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DynamicRows } from "./components/DynamicRows";
import { renderReportPdf } from "./lib/renderReportPdf";
import { downloadCsv, recordAndTablesToCsv } from "@/shared/lib/csvExport";

type PdfSection = {
  heading: string;
  body?: string;
  bullets?: string[];
  fields?: Array<{ label: string; value: string }>;
  table?: { headers: string[]; rows: string[][]; widths?: number[] };
};
import { useLang } from "@/contexts/LanguageContext";
import { translateAnyToFr } from "@/contexts/enToFrDictionary";
import type { ReportTemplate } from "@/shared/lib/reportDrafts";

export interface SimpleField {
  key: string;
  labelPt: string;
  labelEn: string;
  type?: "text" | "textarea" | "date";
  placeholder?: string;
  full?: boolean; // takes full row
  rows?: number;
}

export interface SimpleTable {
  key: string;
  labelPt: string;
  labelEn: string;
  addLabelPt: string;
  addLabelEn: string;
  columns: Array<{ key: string; labelPt: string; labelEn: string; width?: string; placeholder?: string }>;
  pdfWidths: number[];
}

export interface SimpleReportConfig {
  template: ReportTemplate;
  titlePt: string;
  titleEn: string;
  legalNotice: string;
  pdfSubtitle: string;
  accent: [number, number, number];
  /** Which field key holds the org/author for the PDF header */
  orgKey?: string;
  authorKey?: string;
  /** Section groups (linear in the form) */
  fields: SimpleField[];
  tables?: SimpleTable[];
  /** Order of sections in the PDF: a list of headings + which fields/tables to include */
  pdfSections: Array<{
    heading: string;
    fieldKeys?: string[];
    tableKey?: string;
    bodyKey?: string;
  }>;
}

type Row = Record<string, string>;
type Data = Record<string, string | Row[]>;

function buildEmpty(cfg: SimpleReportConfig): Data {
  const d: Data = {};
  cfg.fields.forEach((f) => (d[f.key] = ""));
  cfg.tables?.forEach((t) => (d[t.key] = []));
  return d;
}

export default function SimpleReportPage({ config }: { config: SimpleReportConfig }) {
  const { t, pick, lang } = useLang();
  const empty = buildEmpty(config);

  return (
    <ReportShell<Data>
      template={config.template}
      titlePt={config.titlePt}
      titleEn={config.titleEn}
      legalNotice={config.legalNotice}
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-3">
            {config.fields.map((f) => {
              const value = (d[f.key] as string) ?? "";
              const label = pick(f.labelPt, f.labelEn);
              const wrap = f.full ? "md:col-span-2" : "";
              const ph = f.placeholder ? pick(f.placeholder, f.placeholder) : undefined;
              if (f.type === "textarea") {
                return (
                  <div key={f.key} className={wrap}>
                    <Label className="text-xs">{label}</Label>
                    <Textarea
                      rows={f.rows ?? 3}
                      value={value}
                      onChange={(e) => set({ [f.key]: e.target.value } as Partial<Data>)}
                      placeholder={ph}
                    />
                  </div>
                );
              }
              return (
                <div key={f.key} className={wrap}>
                  <Label className="text-xs">{label}</Label>
                  <Input
                    type={f.type ?? "text"}
                    value={value}
                    onChange={(e) => set({ [f.key]: e.target.value } as Partial<Data>)}
                    placeholder={ph}
                  />
                </div>
              );
            })}
          </div>

          {config.tables?.map((tbl) => {
            const rows = (d[tbl.key] as Row[]) ?? [];
            const emptyRow: Row = Object.fromEntries(tbl.columns.map((c) => [c.key, ""]));
            return (
              <DynamicRows<Row>
                key={tbl.key}
                label={pick(tbl.labelPt, tbl.labelEn)}
                rows={rows}
                empty={emptyRow}
                onChange={(r) => set({ [tbl.key]: r } as Partial<Data>)}
                addLabel={pick(tbl.addLabelPt, tbl.addLabelEn)}
                fields={tbl.columns.map((c) => ({
                  key: c.key,
                  label: pick(c.labelPt, c.labelEn),
                  placeholder: c.placeholder ? pick(c.placeholder, c.placeholder) : undefined,
                  width: c.width,
                }))}
              />
            );
          })}
        </div>
      )}
      generatePdf={async (d, title) => {
        const sections: PdfSection[] = config.pdfSections.map((s) => {
          const localizedHeading = lang === "fr" ? translateAnyToFr(s.heading) : s.heading;
          if (s.tableKey) {
            const tbl = config.tables?.find((tt) => tt.key === s.tableKey);
            if (!tbl) return { heading: localizedHeading, body: "" };
            return {
              heading: localizedHeading,
              table: {
                headers: tbl.columns.map((c) => lang === "fr" ? translateAnyToFr(c.labelEn) : c.labelEn),
                widths: tbl.pdfWidths,
                rows: ((d[tbl.key] as Row[]) ?? []).map((r) => tbl.columns.map((c) => r[c.key] ?? "")),
              },
            };
          }
          if (s.bodyKey) {
            return { heading: localizedHeading, body: (d[s.bodyKey] as string) ?? "" };
          }
          return {
            heading: localizedHeading,
            fields: (s.fieldKeys ?? []).map((k) => {
              const f = config.fields.find((ff) => ff.key === k);
              const label = f?.labelEn ?? k;
              return { label: lang === "fr" ? translateAnyToFr(label) : label, value: (d[k] as string) ?? "" };
            }),
          };
        });
        const doc = renderReportPdf({
          title,
          subtitle: lang === "fr" ? translateAnyToFr(config.pdfSubtitle) : config.pdfSubtitle,
          legalLine: lang === "fr" ? translateAnyToFr(config.legalNotice) : config.legalNotice,
          org: config.orgKey ? ((d[config.orgKey] as string) ?? "") : undefined,
          author: config.authorKey ? ((d[config.authorKey] as string) ?? "") : undefined,
          accent: config.accent,
          sections,
        });
        doc.save(`${config.template}-${new Date().toISOString().slice(0, 10)}.pdf`);
        // satisfy unused-var in non-pt builds
        void t;
      }}
      generateCsv={(d) => {
        const meta: Record<string, string> = {};
        config.fields.forEach((f) => {
          meta[f.labelEn] = (d[f.key] as string) ?? "";
        });
        const tables = (config.tables ?? []).map((tbl) => ({
          name: tbl.labelEn,
          headers: tbl.columns.map((c) => c.labelEn),
          rows: ((d[tbl.key] as Row[]) ?? []).map((r) => tbl.columns.map((c) => r[c.key] ?? "")),
        }));
        const csv = recordAndTablesToCsv(meta, tables);
        downloadCsv(`${config.template}-${new Date().toISOString().slice(0, 10)}.csv`, csv);
      }}
    />
  );
}
