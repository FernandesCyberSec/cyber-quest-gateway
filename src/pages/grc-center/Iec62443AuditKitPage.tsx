import { useCallback, useState } from "react";
import { Printer, FileText, ClipboardCheck } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";

type Row = { id: string; pt: string; en: string; refs: string };
type Block = { id: string; titlePt: string; titleEn: string; rows: Row[] };

const BLOCKS: Block[] = [
  {
    id: "fr",
    titlePt: "Foundational Requirements (62443-3-3)",
    titleEn: "Foundational Requirements (62443-3-3)",
    rows: [
      { id: "FR1", pt: "Identification & Authentication Control (IAC)", en: "Identification & Authentication Control (IAC)", refs: "SR 1.1–1.13" },
      { id: "FR2", pt: "Use Control (UC)",                              en: "Use Control (UC)",                              refs: "SR 2.1–2.12" },
      { id: "FR3", pt: "System Integrity (SI)",                         en: "System Integrity (SI)",                          refs: "SR 3.1–3.9" },
      { id: "FR4", pt: "Data Confidentiality (DC)",                     en: "Data Confidentiality (DC)",                      refs: "SR 4.1–4.3" },
      { id: "FR5", pt: "Restricted Data Flow (RDF)",                    en: "Restricted Data Flow (RDF)",                     refs: "SR 5.1–5.4" },
      { id: "FR6", pt: "Timely Response to Events (TRE)",               en: "Timely Response to Events (TRE)",                refs: "SR 6.1–6.2" },
      { id: "FR7", pt: "Resource Availability (RA)",                    en: "Resource Availability (RA)",                     refs: "SR 7.1–7.8" },
    ],
  },
  {
    id: "policy",
    titlePt: "Programa & Políticas (62443-2-x)",
    titleEn: "Programme & Policies (62443-2-x)",
    rows: [
      { id: "2-1.A", pt: "CSMS — escopo, governança e KPIs OT",          en: "CSMS — scope, governance and OT KPIs",            refs: "62443-2-1" },
      { id: "2-1.B", pt: "Inventário de ativos OT (passivo) e tiering",  en: "OT asset inventory (passive) and tiering",         refs: "62443-2-1 §4.2.3" },
      { id: "2-3.A", pt: "Patch management coordenado e janelas",        en: "Coordinated patch management and windows",         refs: "62443-2-3" },
      { id: "2-4.A", pt: "Capacidades de cibersegurança do integrador",  en: "Integrator cybersecurity capabilities",            refs: "62443-2-4" },
    ],
  },
  {
    id: "system",
    titlePt: "Sistema & Zonas (62443-3-2)",
    titleEn: "System & Zones (62443-3-2)",
    rows: [
      { id: "ZCR-1", pt: "Identificação do sistema sob consideração (SuC)", en: "Identification of System under Consideration (SuC)", refs: "ZCR 1" },
      { id: "ZCR-2", pt: "Identificação inicial de zonas/conduits",          en: "Initial zone/conduit identification",                refs: "ZCR 2" },
      { id: "ZCR-3", pt: "Avaliação de risco inicial",                       en: "Initial risk assessment",                            refs: "ZCR 3" },
      { id: "ZCR-4", pt: "Risco detalhado e atribuição de SL-T",             en: "Detailed risk and SL-T assignment",                  refs: "ZCR 4–5" },
    ],
  },
  {
    id: "component",
    titlePt: "Componente & SDL (62443-4-x)",
    titleEn: "Component & SDL (62443-4-x)",
    rows: [
      { id: "4-1.A", pt: "Secure Development Lifecycle do vendor", en: "Vendor Secure Development Lifecycle",      refs: "62443-4-1 SM/SR" },
      { id: "4-2.A", pt: "Component Requirements (CR) e SL-C",     en: "Component Requirements (CR) and SL-C",     refs: "62443-4-2" },
      { id: "4-2.B", pt: "Hardening por componente (PLC/HMI/SCADA)", en: "Per-component hardening (PLC/HMI/SCADA)", refs: "62443-4-2 CR 1–7" },
    ],
  },
];

const STATUS = [
  { v: "", pt: "— Estado —", en: "— Status —" },
  { v: "C", pt: "Conforme", en: "Conformant" },
  { v: "NC-MAJ", pt: "NC Maior", en: "Major NC" },
  { v: "NC-MIN", pt: "NC Menor", en: "Minor NC" },
  { v: "OFI", pt: "Oport. Melhoria", en: "Improvement Opp." },
  { v: "N/A", pt: "Não aplicável", en: "Not applicable" },
];

type RowState = { status: string; sl: string; evidence: string };

export default function Iec62443AuditKitPage() {
  const { t, pick } = useLang();
  const [meta, setMeta] = useState({ org: "", auditor: "", date: new Date().toISOString().slice(0, 10) });
  const [state, setState] = useState<Record<string, RowState>>({});

  const setRow = useCallback((id: string, patch: Partial<RowState>) => {
    setState((s) => ({ ...s, [id]: Object.assign({ status: "", sl: "", evidence: "" }, s[id], patch) }));
  }, []);

  const print = useCallback(() => window.print(), []);

  const exportCsv = useCallback(() => {
    const head = ["block", "id", "control", "refs", "status", "SL", "evidence"];
    const lines = [head.join(",")];
    BLOCKS.forEach((b) => b.rows.forEach((r) => {
      const s = state[r.id] || { status: "", sl: "", evidence: "" };
      const row = [b.id, r.id, JSON.stringify(pick(r.pt, r.en)), r.refs, s.status, s.sl, JSON.stringify(s.evidence || "")];
      lines.push(row.join(","));
    }));
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `iec62443-audit-${meta.date}.csv`;
    a.click(); URL.revokeObjectURL(url);
  }, [state, meta.date, pick]);

  return (
    <GrcShell>
      <PageHeader
        eyebrow="ISA/IEC 62443 Audit Kit"
        title={t("Bloco do Auditor — ISA/IEC 62443", "Auditor's Notepad — ISA/IEC 62443")}
        description={t(
          "Checklist por Foundational Requirements, programa CSMS, Zonas/Conduits e Component Requirements. Exporta CSV ou imprime.",
          "Checklist by Foundational Requirements, CSMS programme, Zones/Conduits and Component Requirements. Export CSV or print.",
        )}
      />

      <Panel title={t("Identificação da Auditoria", "Audit Identification")} icon={<FileText className="h-4 w-4" />} className="mt-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <label className="text-xs text-muted-foreground">
            {t("Organização (Asset Owner)", "Organization (Asset Owner)")}
            <input value={meta.org} onChange={(e) => setMeta((m) => ({ ...m, org: e.target.value }))}
              className="mt-1 w-full rounded-md border border-border bg-background/60 px-2 py-1.5 text-sm" />
          </label>
          <label className="text-xs text-muted-foreground">
            {t("Auditor", "Auditor")}
            <input value={meta.auditor} onChange={(e) => setMeta((m) => ({ ...m, auditor: e.target.value }))}
              className="mt-1 w-full rounded-md border border-border bg-background/60 px-2 py-1.5 text-sm" />
          </label>
          <label className="text-xs text-muted-foreground">
            {t("Data", "Date")}
            <input type="date" value={meta.date} onChange={(e) => setMeta((m) => ({ ...m, date: e.target.value }))}
              className="mt-1 w-full rounded-md border border-border bg-background/60 px-2 py-1.5 text-sm" />
          </label>
        </div>
        <div className="mt-3 flex gap-2 no-print">
          <button onClick={print} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-3 py-1.5 text-xs font-mono hover:bg-secondary">
            <Printer className="h-3.5 w-3.5" /> {t("Imprimir", "Print")}
          </button>
          <button onClick={exportCsv} className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-mono text-cyan-300 hover:bg-cyan-500/20">
            <ClipboardCheck className="h-3.5 w-3.5" /> {t("Exportar CSV", "Export CSV")}
          </button>
        </div>
      </Panel>

      {BLOCKS.map((b) => (
        <Panel key={b.id} title={pick(b.titlePt, b.titleEn)} className="mt-4">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
                  <th className="py-2 pr-3">ID</th>
                  <th className="py-2 pr-3">{t("Controlo", "Control")}</th>
                  <th className="py-2 pr-3">Refs</th>
                  <th className="py-2 pr-3">{t("Estado", "Status")}</th>
                  <th className="py-2 pr-3">SL-T</th>
                  <th className="py-2 pr-3">{t("Evidência", "Evidence")}</th>
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r) => {
                  const s = state[r.id] || { status: "", sl: "", evidence: "" };
                  return (
                    <tr key={r.id} className="border-t border-border/40 align-top">
                      <td className="py-2 pr-3 font-mono text-violet-300">{r.id}</td>
                      <td className="py-2 pr-3">{pick(r.pt, r.en)}</td>
                      <td className="py-2 pr-3 text-xs text-muted-foreground font-mono">{r.refs}</td>
                      <td className="py-2 pr-3">
                        <select value={s.status} onChange={(e) => setRow(r.id, { status: e.target.value })}
                          className="rounded-md border border-border bg-background/60 px-2 py-1 text-xs">
                          {STATUS.map((o) => <option key={o.v} value={o.v}>{pick(o.pt, o.en)}</option>)}
                        </select>
                      </td>
                      <td className="py-2 pr-3">
                        <select value={s.sl} onChange={(e) => setRow(r.id, { sl: e.target.value })}
                          className="rounded-md border border-border bg-background/60 px-2 py-1 text-xs font-mono">
                          <option value="">—</option>
                          <option>SL0</option><option>SL1</option><option>SL2</option><option>SL3</option><option>SL4</option>
                        </select>
                      </td>
                      <td className="py-2 pr-3 min-w-[220px]">
                        <input value={s.evidence} onChange={(e) => setRow(r.id, { evidence: e.target.value })}
                          placeholder={t("ficheiro / link / nº ticket", "file / link / ticket #")}
                          className="w-full rounded-md border border-border bg-background/60 px-2 py-1 text-xs" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      ))}

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
