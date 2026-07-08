import { ReactNode, memo, useCallback, useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  ChevronDown, ShieldCheck, ClipboardCheck, FileBarChart, Grid3x3,
  Workflow, Scale, Building2, Recycle, BookOpen, FileText, Activity, Sparkles,
} from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

type Sub = { to: string; labelPt: string; labelEn: string; icon: typeof Activity };
type Group = { id: string; labelPt: string; labelEn: string; icon: typeof Activity; subs: Sub[] };

const GROUPS: Group[] = [
  {
    id: "frameworks", labelPt: "Frameworks", labelEn: "Frameworks", icon: ShieldCheck,
    subs: [
      { to: "/grc-center/iso27001", labelPt: "ISO 27001",      labelEn: "ISO 27001",    icon: ShieldCheck },
      { to: "/grc-center/nist",     labelPt: "NIST CSF 2.0",   labelEn: "NIST CSF 2.0", icon: ClipboardCheck },
      { to: "/grc-center/cis",      labelPt: "CIS Controls",   labelEn: "CIS Controls", icon: Grid3x3 },
      { to: "/grc-center/iec62443", labelPt: "ISA/IEC 62443 (OT)", labelEn: "ISA/IEC 62443 (OT)", icon: ShieldCheck },
    ],
  },
  {
    id: "risk", labelPt: "Risk Management", labelEn: "Risk Management", icon: FileBarChart,
    subs: [
      { to: "/grc-center/risk-register", labelPt: "Risk Register",        labelEn: "Risk Register",   icon: FileBarChart },
      { to: "/grc-center/risk-matrix",   labelPt: "Matriz de Risco 5×5",  labelEn: "5×5 Risk Matrix", icon: Grid3x3 },
      { to: "/grc-center/treatment",     labelPt: "Tratamento de Riscos", labelEn: "Risk Treatment",  icon: Workflow },
    ],
  },
  {
    id: "compliance", labelPt: "Compliance", labelEn: "Compliance", icon: Scale,
    subs: [
      { to: "/grc-center/gdpr",      labelPt: "RGPD / CNPD",        labelEn: "GDPR / CNPD",        icon: Scale },
      { to: "/grc-center/nis2",      labelPt: "NIS2 Directive",     labelEn: "NIS2 Directive",     icon: BookOpen },
      { to: "/grc-center/nis2-lead-implementer", labelPt: "NIS2 Lead Implementer (Sebenta)", labelEn: "NIS2 Lead Implementer (Study Guide)", icon: Sparkles },
      { to: "/grc-center/cybercrime",labelPt: "Lei do Cibercrime",  labelEn: "Cybercrime Law",     icon: BookOpen },
    ],
  },
  {
    id: "bcm", labelPt: "Business Continuity", labelEn: "Business Continuity", icon: Building2,
    subs: [
      { to: "/grc-center/bia",     labelPt: "BIA",          labelEn: "BIA",           icon: Building2 },
      { to: "/grc-center/drp",     labelPt: "DRP",          labelEn: "DRP",           icon: Recycle },
      { to: "/grc-center/iso22301",labelPt: "ISO 22301",    labelEn: "ISO 22301",     icon: ShieldCheck },
    ],
  },
  {
    id: "reporting", labelPt: "Reporting", labelEn: "Reporting", icon: FileText,
    subs: [
      { to: "/grc-center/executive", labelPt: "Executive Dashboard", labelEn: "Executive Dashboard", icon: Activity },
      { to: "/grc-center/audit",     labelPt: "Audit Trail",         labelEn: "Audit Trail",         icon: FileText },
      { to: "/grc-center/report",    labelPt: "Gerar Relatório PDF", labelEn: "Generate PDF Report", icon: FileText },
    ],
  },
  {
    id: "master-auditor", labelPt: "Master Auditor", labelEn: "Master Auditor", icon: Sparkles,
    subs: [
      { to: "/grc-center/iso27001-audit-kit", labelPt: "ISO 27001 Audit Kit", labelEn: "ISO 27001 Audit Kit", icon: ClipboardCheck },
      { to: "/grc-center/iec62443-audit-kit", labelPt: "IEC 62443 Audit Kit", labelEn: "IEC 62443 Audit Kit", icon: ClipboardCheck },
      { to: "/grc-center/master-auditor",     labelPt: "10 Ferramentas GRC",  labelEn: "10 GRC Tools",        icon: Sparkles },
    ],
  },
];

const GroupItem = memo(function GroupItem({
  group, isOpen, onToggle,
}: { group: Group; isOpen: boolean; onToggle: () => void }) {
  const { lang, pick } = useLang();
  const Icon = group.icon;
  return (
    <div className="select-none">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-foreground/80 hover:text-foreground hover:bg-secondary/50 transition-colors"
        aria-expanded={isOpen}
      >
        <Icon className="h-4 w-4 text-violet-400" aria-hidden="true" />
        <span className="flex-1 text-left">{pick(group.labelPt, group.labelEn)}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {isOpen && (
        <div className="ml-3 mt-1 mb-1 border-l border-border/60 pl-2 space-y-0.5">
          {group.subs.map((s) => {
            const SI = s.icon;
            return (
              <NavLink
                key={s.to}
                to={s.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${
                    isActive
                      ? "bg-violet-500/15 text-violet-300 border-l-2 -ml-[2px] border-violet-400"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                  }`
                }
              >
                <SI className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{pick(s.labelPt, s.labelEn)}</span>
              </NavLink>
            );
          })}
        </div>
      )}
    </div>
  );
});

export function GrcShell({ children }: { children?: ReactNode }) {
  const { t } = useLang();
  const { pathname } = useLocation();

  // Determine which group contains the active route — recomputed on navigation
  const activeId = useMemo(
    () => GROUPS.find((g) => g.subs.some((s) => pathname.startsWith(s.to)))?.id ?? "frameworks",
    [pathname],
  );

  // Single-open accordion — auto-opens the active group when route changes
  const [openId, setOpenId] = useState<string | null>(activeId);
  useEffect(() => {
    setOpenId(activeId);
  }, [activeId]);

  // Stable per-group toggle handler (useCallback factory) so memoized
  // GroupItem children don't re-render when `openId` changes elsewhere.
  const makeToggle = useCallback(
    (id: string) => () => setOpenId((prev) => (prev === id ? null : id)),
    [],
  );
  const toggles = useMemo(
    () => Object.fromEntries(GROUPS.map((g) => [g.id, makeToggle(g.id)])) as Record<string, () => void>,
    [makeToggle],
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <aside
        className="rounded-xl border border-border/60 bg-card/40 backdrop-blur p-3 lg:sticky lg:top-20 lg:self-start"
        style={{ minHeight: 480 }}
        aria-label={t("Navegação GRC", "GRC navigation")}
      >
        <div className="px-2 pb-3 mb-2 border-b border-border/50">
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">GRC</div>
          <h2 className="text-sm font-semibold text-foreground">Governance · Risk · Compliance</h2>
        </div>
        <nav className="space-y-1">
          {GROUPS.map((g) => (
            <GroupItem key={g.id} group={g} isOpen={openId === g.id} onToggle={toggles[g.id]} />
          ))}
        </nav>
      </aside>
      <section className="min-w-0">{children ?? <Outlet />}</section>
    </div>
  );
}
