import { useCallback, useMemo, useState } from "react";
import {
  ShieldCheck, ClipboardList, Printer, FileDown, ChevronDown, ChevronRight, FileText,
} from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";

/* ───────────────────────── Data ───────────────────────── */

type Row = { id: string; pt: string; en: string; fr: string };
type Clause = { id: string; titlePt: string; titleEn: string; titleFr: string; rows: Row[]; subhead?: { afterId: string; pt: string; en: string; fr: string }[] };

const CLAUSES: Clause[] = [
  { id: "c4", titlePt: "4. Contexto da Organização", titleEn: "4. Context of the Organization", titleFr: "4. Contexte de l'Organisation",
    rows: [
      { id: "4.1", pt: "Entendimento da organização e seu contexto", en: "Understanding the organization and its context", fr: "Compréhension de l'organisation et de son contexte" },
      { id: "4.2", pt: "Partes interessadas",                          en: "Interested parties",                            fr: "Parties intéressées" },
      { id: "4.3", pt: "Escopo do SGSI",                                en: "ISMS scope",                                    fr: "Périmètre du SMSI" },
      { id: "4.4", pt: "Processos do SGSI",                             en: "ISMS processes",                                fr: "Processus du SMSI" },
    ] },
  { id: "c5", titlePt: "5. Liderança", titleEn: "5. Leadership", titleFr: "5. Leadership",
    rows: [
      { id: "5.1", pt: "Liderança e comprometimento", en: "Leadership and commitment", fr: "Leadership et engagement" },
      { id: "5.2", pt: "Política de SI",              en: "Information security policy", fr: "Politique de SSI" },
      { id: "5.3", pt: "Papéis e responsabilidades",  en: "Roles and responsibilities", fr: "Rôles et responsabilités" },
    ] },
  { id: "c6", titlePt: "6. Planeamento", titleEn: "6. Planning", titleFr: "6. Planification",
    rows: [
      { id: "6.1.1", pt: "Geral — riscos e oportunidades", en: "General — risks and opportunities", fr: "Général — risques et opportunités" },
      { id: "6.1.2", pt: "Avaliação de riscos de SI",       en: "Information security risk assessment", fr: "Appréciation des risques SSI" },
      { id: "6.1.3", pt: "Tratamento de riscos de SI",      en: "Information security risk treatment",   fr: "Traitement des risques SSI" },
      { id: "6.2",   pt: "Objetivos de SI e planeamento",   en: "ISMS objectives and planning",          fr: "Objectifs SSI et planification" },
    ],
    subhead: [{ afterId: "_top", pt: "6.1 Ações para abordar riscos e oportunidades", en: "6.1 Actions to address risks and opportunities", fr: "6.1 Actions face aux risques et opportunités" }] },
  { id: "c7", titlePt: "7. Apoio", titleEn: "7. Support", titleFr: "7. Support",
    rows: [
      { id: "7.1",   pt: "Recursos",                            en: "Resources",                            fr: "Ressources" },
      { id: "7.2",   pt: "Competência",                         en: "Competence",                           fr: "Compétence" },
      { id: "7.3",   pt: "Consciencialização",                  en: "Awareness",                            fr: "Sensibilisation" },
      { id: "7.4",   pt: "Comunicação",                         en: "Communication",                        fr: "Communication" },
      { id: "7.5.1", pt: "Geral — informação documentada",      en: "General — documented information",     fr: "Général — informations documentées" },
      { id: "7.5.2", pt: "Criação e atualização",               en: "Creating and updating",                fr: "Création et mise à jour" },
      { id: "7.5.3", pt: "Controlo de informação documentada",  en: "Control of documented information",    fr: "Maîtrise des informations documentées" },
    ],
    subhead: [{ afterId: "7.4", pt: "7.5 Informação Documentada", en: "7.5 Documented Information", fr: "7.5 Informations Documentées" }] },
  { id: "c8", titlePt: "8. Operação", titleEn: "8. Operation", titleFr: "8. Fonctionnement",
    rows: [
      { id: "8.1", pt: "Planeamento e controlo operacional", en: "Operational planning and control",  fr: "Planification et maîtrise opérationnelles" },
      { id: "8.2", pt: "Avaliação de riscos de SI",          en: "Information security risk assessment", fr: "Appréciation des risques SSI" },
      { id: "8.3", pt: "Tratamento de riscos de SI",         en: "Information security risk treatment",  fr: "Traitement des risques SSI" },
    ] },
  { id: "c9", titlePt: "9. Avaliação de Desempenho", titleEn: "9. Performance Evaluation", titleFr: "9. Évaluation des Performances",
    rows: [
      { id: "9.1",   pt: "Monitorização, medição, análise e avaliação", en: "Monitoring, measurement, analysis and evaluation", fr: "Surveillance, mesure, analyse et évaluation" },
      { id: "9.2.1", pt: "Auditoria interna — Geral",                    en: "Internal audit — General",                          fr: "Audit interne — Général" },
      { id: "9.2.2", pt: "Programa de auditoria interna",                en: "Internal audit programme",                          fr: "Programme d'audit interne" },
      { id: "9.3.1", pt: "Análise crítica pela gestão — Geral",          en: "Management review — General",                       fr: "Revue de direction — Général" },
      { id: "9.3.2", pt: "Entradas",                                     en: "Inputs",                                            fr: "Éléments d'entrée" },
      { id: "9.3.3", pt: "Saídas",                                       en: "Outputs",                                           fr: "Éléments de sortie" },
    ],
    subhead: [
      { afterId: "9.1",   pt: "9.2 Auditoria Interna",         en: "9.2 Internal Audit",  fr: "9.2 Audit Interne" },
      { afterId: "9.2.2", pt: "9.3 Análise Crítica pela Gestão", en: "9.3 Management Review", fr: "9.3 Revue de Direction" },
    ] },
  { id: "c10", titlePt: "10. Melhoria", titleEn: "10. Improvement", titleFr: "10. Amélioration",
    rows: [
      { id: "10.1", pt: "Melhoria contínua",                  en: "Continual improvement",          fr: "Amélioration continue" },
      { id: "10.2", pt: "Não conformidade e ação corretiva",  en: "Nonconformity and corrective action", fr: "Non-conformité et action corrective" },
    ] },
];

const ANNEX_CATS = [
  { prefix: "A.5", count: 37, pt: "Organizacionais",  en: "Organizational",  fr: "Organisationnels" },
  { prefix: "A.6", count: 8,  pt: "Pessoas",          en: "People",          fr: "Personnes" },
  { prefix: "A.7", count: 14, pt: "Físicos",          en: "Physical",        fr: "Physiques" },
  { prefix: "A.8", count: 34, pt: "Tecnológicos",     en: "Technological",   fr: "Technologiques" },
];

const AUDIT_OPTIONS = [
  { v: "",        pt: "— Estado —",                en: "— Status —",                  fr: "— Statut —" },
  { v: "C",       pt: "Conforme",                  en: "Conformant",                  fr: "Conforme" },
  { v: "NC-MAJ",  pt: "Não Conformidade Maior",    en: "Major Nonconformity",         fr: "Non-conformité Majeure" },
  { v: "NC-MIN",  pt: "Não Conformidade Menor",    en: "Minor Nonconformity",         fr: "Non-conformité Mineure" },
  { v: "OFI",     pt: "Oportunidade de Melhoria",  en: "Opportunity for Improvement", fr: "Opportunité d'Amélioration" },
  { v: "SENS",    pt: "Área Sensível",             en: "Sensitive Area",              fr: "Zone Sensible" },
];

const USAGE_OPTIONS = [
  { v: "",     pt: "— Uso —",         en: "— Usage —",         fr: "— Usage —" },
  { v: "OK",   pt: "Cumpre",          en: "Compliant",          fr: "Conforme" },
  { v: "NOK",  pt: "Não Cumpre",      en: "Non-Compliant",      fr: "Non Conforme" },
  { v: "OOS",  pt: "Fora de Âmbito",  en: "Out of Scope",       fr: "Hors Périmètre" },
];

/* ───────────────────────── Component ───────────────────────── */

type RowState = { status: string; evidence: string };
type AnnexState = { usage: string; status: string; comment: string };

export default function Iso27001AuditKitPage() {
  const { t, pick } = useLang();
  const [active, setActive] = useState<string>("c4");
  const [rowState, setRowState] = useState<Record<string, RowState>>({});
  const [annexState, setAnnexState] = useState<Record<string, AnnexState>>({});
  const [openCat, setOpenCat] = useState<string | null>("A.5");
  const [auditMeta, setAuditMeta] = useState({ org: "", auditor: "", date: new Date().toISOString().slice(0, 10) });

  const setRow = useCallback((id: string, patch: Partial<RowState>) => {
    setRowState((s) => ({ ...s, [id]: { status: "", evidence: "", ...s[id], ...patch } }));
  }, []);
  const setAnnex = useCallback((id: string, patch: Partial<AnnexState>) => {
    setAnnexState((s) => ({ ...s, [id]: { usage: "", status: "", comment: "", ...s[id], ...patch } }));
  }, []);

  const printAll = useCallback((mode: "single" | "all", target?: string) => {
    if (mode === "single" && target) {
      document.body.dataset.printTarget = target;
      document.body.classList.add("audit-print-single");
    } else {
      document.body.classList.add("audit-print-all");
    }
    window.print();
    setTimeout(() => {
      document.body.classList.remove("audit-print-single", "audit-print-all");
      delete document.body.dataset.printTarget;
    }, 300);
  }, []);

  const annexRows = useMemo(() => {
    return ANNEX_CATS.map((cat) => ({
      ...cat,
      items: Array.from({ length: cat.count }, (_, i) => `${cat.prefix}.${i + 1}`),
    }));
  }, []);

  const navItems: { id: string; label: string }[] = [
    ...CLAUSES.map((c) => ({ id: c.id, label: pick(c.titlePt, c.titleEn, c.titleFr) })),
    { id: "anexoa", label: t("Anexo A: 93 Controlos", "Annex A: 93 Controls", "Annexe A : 93 Contrôles") },
  ];

  return (
    <GrcShell>
      <PageHeader
        eyebrow="ISO 27001 Audit Kit"
        title={t("Bloco do Auditor — ISO/IEC 27001:2022", "Auditor's Notepad — ISO/IEC 27001:2022", "Carnet de l'Auditeur — ISO/IEC 27001:2022")}
        description={t(
          "Ferramenta de auditoria interna alinhada com as cláusulas 4–10 e os 93 controlos do Anexo A. Exporta para relatório imprimível em formato profissional.",
          "Internal-audit tool aligned with clauses 4–10 and the 93 Annex A controls. Exports to a print-ready professional report.",
          "Outil d'audit interne aligné sur les clauses 4–10 et les 93 contrôles de l'Annexe A. Exporte vers un rapport imprimable professionnel.",
        )}
      />

      {/* Print-only header & cover */}
      <div className="print-only print-cover">
        <h1>ISO/IEC 27001:2022 — {t("Relatório de Auditoria Interna", "Internal Audit Report", "Rapport d'Audit Interne")}</h1>
        <table className="print-meta">
          <tbody>
            <tr><th>{t("Organização", "Organization", "Organisation")}</th><td>{auditMeta.org || "—"}</td></tr>
            <tr><th>{t("Auditor", "Auditor", "Auditeur")}</th><td>{auditMeta.auditor || "—"}</td></tr>
            <tr><th>{t("Data", "Date", "Date")}</th><td>{auditMeta.date}</td></tr>
          </tbody>
        </table>
        <p className="print-classification">CONFIDENTIAL — INTERNAL USE ONLY</p>
      </div>

      {/* Audit metadata */}
      <Panel title={t("Identificação da Auditoria", "Audit Identification", "Identification de l'Audit")} icon={<FileText className="h-4 w-4" />} className="mt-4 no-print">
        <div className="grid sm:grid-cols-3 gap-3">
          <label className="text-xs text-muted-foreground">
            {t("Organização", "Organization", "Organisation")}
            <input
              type="text"
              value={auditMeta.org}
              onChange={(e) => setAuditMeta((m) => ({ ...m, org: e.target.value }))}
              className="mt-1 w-full rounded-md border border-border bg-background/60 px-2 py-1.5 text-sm text-foreground focus:border-primary outline-none"
            />
          </label>
          <label className="text-xs text-muted-foreground">
            {t("Auditor", "Auditor", "Auditeur")}
            <input
              type="text"
              value={auditMeta.auditor}
              onChange={(e) => setAuditMeta((m) => ({ ...m, auditor: e.target.value }))}
              className="mt-1 w-full rounded-md border border-border bg-background/60 px-2 py-1.5 text-sm text-foreground focus:border-primary outline-none"
            />
          </label>
          <label className="text-xs text-muted-foreground">
            {t("Data", "Date", "Date")}
            <input
              type="date"
              value={auditMeta.date}
              onChange={(e) => setAuditMeta((m) => ({ ...m, date: e.target.value }))}
              className="mt-1 w-full rounded-md border border-border bg-background/60 px-2 py-1.5 text-sm text-foreground focus:border-primary outline-none"
            />
          </label>
        </div>
      </Panel>

      <div className="grid lg:grid-cols-[220px_1fr] gap-4 mt-4 no-print">
        {/* Inner nav */}
        <nav className="rounded-xl border border-border/60 bg-card/40 backdrop-blur p-2 self-start lg:sticky lg:top-20"
             aria-label={t("Cláusulas da norma", "Standard clauses", "Clauses de la norme")}>
          <div className="px-2 py-1.5 text-[10px] uppercase tracking-[0.18em] text-primary/80 border-b border-border/50 mb-1">
            <ShieldCheck className="inline h-3 w-3 mr-1" /> ISO 27001
          </div>
          {navItems.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setActive(n.id)}
              className={`w-full text-left px-2.5 py-1.5 text-[12px] rounded-md transition-colors ${
                active === n.id
                  ? "bg-primary/15 text-primary border-l-2 border-primary -ml-[2px]"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
              }`}
            >
              {n.label}
            </button>
          ))}
          <div className="mt-3 pt-3 border-t border-border/50 space-y-1.5">
            <button
              type="button"
              onClick={() => printAll("single", active)}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-primary/40 bg-primary/10 hover:bg-primary/20 px-2 py-1.5 text-[11px] font-medium text-primary transition-colors"
            >
              <Printer className="h-3 w-3" /> {t("Imprimir secção", "Print section", "Imprimer section")}
            </button>
            <button
              type="button"
              onClick={() => printAll("all")}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-accent/50 bg-accent/15 hover:bg-accent/25 px-2 py-1.5 text-[11px] font-bold text-accent-foreground transition-colors"
            >
              <FileDown className="h-3 w-3" /> {t("Relatório Completo", "Full Report", "Rapport Complet")}
            </button>
          </div>
        </nav>

        {/* Active section */}
        <div className="space-y-4">
          {CLAUSES.map((c) => (
            <section
              key={c.id}
              data-print-section={c.id}
              className={`audit-section ${active === c.id ? "block" : "hidden"}`}
            >
              <Panel title={pick(c.titlePt, c.titleEn, c.titleFr)} icon={<ClipboardList className="h-4 w-4" />}>
                {c.subhead?.find((s) => s.afterId === "_top") && (
                  <div className="audit-subhead">{pick(
                    c.subhead.find((s) => s.afterId === "_top")!.pt,
                    c.subhead.find((s) => s.afterId === "_top")!.en,
                    c.subhead.find((s) => s.afterId === "_top")!.fr,
                  )}</div>
                )}
                <div className="space-y-3">
                  {c.rows.map((r) => (
                    <div key={r.id}>
                      <AuditRow
                        id={r.id}
                        label={pick(r.pt, r.en, r.fr)}
                        state={rowState[r.id]}
                        onChange={(p) => setRow(r.id, p)}
                      />
                      {c.subhead?.find((s) => s.afterId === r.id) && (
                        <div className="audit-subhead mt-3">{pick(
                          c.subhead.find((s) => s.afterId === r.id)!.pt,
                          c.subhead.find((s) => s.afterId === r.id)!.en,
                          c.subhead.find((s) => s.afterId === r.id)!.fr,
                        )}</div>
                      )}
                    </div>
                  ))}
                </div>
              </Panel>
            </section>
          ))}

          {/* Annex A */}
          <section
            data-print-section="anexoa"
            className={`audit-section ${active === "anexoa" ? "block" : "hidden"}`}
          >
            <Panel title={t("Anexo A — 93 Controlos (ISO 27001:2022)", "Annex A — 93 Controls (ISO 27001:2022)", "Annexe A — 93 Contrôles (ISO 27001:2022)")}
                   icon={<ShieldCheck className="h-4 w-4" />}>
              <div className="space-y-2">
                {annexRows.map((cat) => {
                  const open = openCat === cat.prefix;
                  return (
                    <div key={cat.prefix} className="rounded-lg border border-border/60 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenCat(open ? null : cat.prefix)}
                        className="w-full flex items-center justify-between px-3 py-2 bg-secondary/40 hover:bg-secondary/60 text-left"
                      >
                        <span className="text-sm font-semibold text-foreground">
                          {cat.prefix} · {pick(cat.pt, cat.en, cat.fr)}
                          <span className="text-muted-foreground font-normal"> ({cat.count})</span>
                        </span>
                        {open ? <ChevronDown className="h-4 w-4 text-primary" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                      </button>
                      <div className={`annex-group ${open ? "block" : "hidden"} p-3 space-y-2`}>
                        {cat.items.map((id) => (
                          <AnnexRow
                            key={id}
                            id={id}
                            state={annexState[id]}
                            onChange={(p) => setAnnex(id, p)}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Panel>
          </section>
        </div>
      </div>

      {/* Print signatures */}
      <div className="print-only print-signatures">
        <p><strong>{t("Data de Emissão", "Issue Date", "Date d'Émission")}:</strong> ____ / ____ / ______</p>
        <div className="sig-grid">
          <div className="sig-line">{t("Responsável Auditoria", "Audit Lead", "Responsable d'Audit")}</div>
          <div className="sig-line">{t("Técnico Responsável", "Lead Technician", "Technicien Responsable")}</div>
          <div className="sig-line">{t("Representante da Organização", "Organization Representative", "Représentant de l'Organisation")}</div>
        </div>
      </div>

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}

/* ───────────────────────── Sub-components ───────────────────────── */

function AuditRow({ id, label, state, onChange }:{
  id: string; label: string; state: RowState | undefined; onChange: (p: Partial<RowState>) => void;
}) {
  const { pick, t } = useLang();
  return (
    <div className="audit-row rounded-md border border-border/40 bg-background/30 p-2.5">
      <div className="grid grid-cols-[60px_1fr_180px] gap-3 items-center">
        <span className="font-mono text-[11px] text-primary">{id}</span>
        <span className="text-sm text-foreground">{label}</span>
        <select
          value={state?.status ?? ""}
          onChange={(e) => onChange({ status: e.target.value })}
          className="rounded-md border border-border bg-background/60 px-2 py-1 text-xs text-foreground focus:border-primary outline-none"
          aria-label={`${t("Estado", "Status", "Statut")} ${id}`}
        >
          {AUDIT_OPTIONS.map((o) => <option key={o.v} value={o.v}>{pick(o.pt, o.en, o.fr)}</option>)}
        </select>
      </div>
      <textarea
        value={state?.evidence ?? ""}
        onChange={(e) => onChange({ evidence: e.target.value })}
        placeholder={t("Evidências, observações, refs. de documentos…", "Evidence, observations, doc refs…", "Preuves, observations, réf. documents…")}
        className="audit-evidence mt-2 w-full min-h-[56px] rounded-md border border-border bg-background/40 px-2 py-1.5 text-[12px] text-emerald-300 font-mono resize-y focus:border-primary outline-none"
      />
    </div>
  );
}

function AnnexRow({ id, state, onChange }:{
  id: string; state: AnnexState | undefined; onChange: (p: Partial<AnnexState>) => void;
}) {
  const { pick, t } = useLang();
  return (
    <div className="audit-row rounded-md border border-border/40 bg-background/30 p-2.5">
      <div className="grid grid-cols-[70px_1fr_140px_140px] gap-2 items-center">
        <span className="font-mono text-[11px] text-primary">{id}</span>
        <span className="text-[12px] text-foreground">{t(`Controlo de Segurança ${id}`, `Security Control ${id}`, `Contrôle de Sécurité ${id}`)}</span>
        <select
          value={state?.usage ?? ""}
          onChange={(e) => onChange({ usage: e.target.value })}
          className="rounded-md border border-border bg-background/60 px-1.5 py-1 text-[11px] text-foreground focus:border-primary outline-none"
          aria-label={`${t("Uso", "Usage", "Usage")} ${id}`}
        >
          {USAGE_OPTIONS.map((o) => <option key={o.v} value={o.v}>{pick(o.pt, o.en, o.fr)}</option>)}
        </select>
        <select
          value={state?.status ?? ""}
          onChange={(e) => onChange({ status: e.target.value })}
          className="rounded-md border border-border bg-background/60 px-1.5 py-1 text-[11px] text-foreground focus:border-primary outline-none"
          aria-label={`${t("Estado", "Status", "Statut")} ${id}`}
        >
          {AUDIT_OPTIONS.map((o) => <option key={o.v} value={o.v}>{pick(o.pt, o.en, o.fr)}</option>)}
        </select>
      </div>
      <textarea
        value={state?.comment ?? ""}
        onChange={(e) => onChange({ comment: e.target.value })}
        placeholder={t(`Comentários para ${id}…`, `Comments for ${id}…`, `Commentaires pour ${id}…`)}
        className="audit-evidence mt-2 w-full min-h-[44px] rounded-md border border-border bg-background/40 px-2 py-1.5 text-[12px] text-emerald-300 font-mono resize-y focus:border-primary outline-none"
      />
    </div>
  );
}
