import { ReactNode, memo, useCallback, useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  ChevronDown, Settings2, Wrench, BookOpen, FileText, GraduationCap, ClipboardList, Activity,
  Gauge, BarChart3, LineChart, ShieldAlert, Database, Target,
} from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

type Sub = { to: string; labelPt: string; labelEn: string; icon: typeof Activity };
type Group = { id: string; labelPt: string; labelEn: string; icon: typeof Activity; subs: Sub[] };

const GROUPS: Group[] = [
  {
    id: "overview", labelPt: "Visão Geral", labelEn: "Overview", icon: Settings2,
    subs: [
      { to: "/itsm-center", labelPt: "Dashboard ITSM", labelEn: "ITSM Dashboard", icon: Settings2 },
      { to: "/itsm", labelPt: "Ferramentas Open-Source", labelEn: "Open-Source Tools", icon: Wrench },
    ],
  },
  {
    id: "frameworks", labelPt: "Normas & Frameworks", labelEn: "Standards & Frameworks", icon: BookOpen,
    subs: [
      { to: "/itsm-center/iso20000", labelPt: "ISO/IEC 20000", labelEn: "ISO/IEC 20000", icon: BookOpen },
      { to: "/itsm-center/itil5",    labelPt: "ITIL 5",        labelEn: "ITIL 5",        icon: BookOpen },
      { to: "/itsm-center/cobit",    labelPt: "COBIT",         labelEn: "COBIT",         icon: BookOpen },
      { to: "/itsm-center/fitsm",    labelPt: "FitSM",         labelEn: "FitSM",         icon: BookOpen },
    ],
  },
  {
    id: "metrics", labelPt: "SLA & KPIs", labelEn: "SLA & KPIs", icon: Gauge,
    subs: [
      { to: "/itsm-center/sla-tools", labelPt: "Ferramentas de SLA", labelEn: "SLA Tools", icon: Gauge },
      { to: "/itsm-center/kpi-tools", labelPt: "Ferramentas de KPI", labelEn: "KPI Tools", icon: BarChart3 },
      { to: "/itsm-center/soc-dashboard", labelPt: "Dashboard SOC (KPIs)", labelEn: "SOC Dashboard (KPIs)", icon: LineChart },
    ],
  },
  {
    id: "monitoring", labelPt: "Monitorização", labelEn: "Monitoring", icon: Activity,
    subs: [
      { to: "/itsm-center/zabbix",  labelPt: "Zabbix",  labelEn: "Zabbix",  icon: Activity },
      { to: "/itsm-center/wazuh",   labelPt: "Wazuh",   labelEn: "Wazuh",   icon: ShieldAlert },
      { to: "/wazuh",               labelPt: "Wazuh — Separador completo", labelEn: "Wazuh — Full section", icon: ShieldAlert },
      { to: "/elastic",             labelPt: "Elastic Stack — Separador completo", labelEn: "Elastic Stack — Full section", icon: Database },
      { to: "/openvas",             labelPt: "OpenVAS — Separador completo", labelEn: "OpenVAS — Full section", icon: ShieldAlert },
      { to: "/zap",                 labelPt: "OWASP ZAP — Separador completo", labelEn: "OWASP ZAP — Full section", icon: Target },
      { to: "/itsm-center/grafana", labelPt: "Grafana", labelEn: "Grafana", icon: LineChart },
    ],
  },
  {
    id: "study", labelPt: "Estudo", labelEn: "Study", icon: GraduationCap,
    subs: [
      { to: "/itsm-center/quizzes",    labelPt: "Quizzes",    labelEn: "Quizzes",    icon: ClipboardList },
      { to: "/itsm-center/flashcards", labelPt: "Flashcards", labelEn: "Flashcards", icon: ClipboardList },
    ],
  },
  {
    id: "reports", labelPt: "Relatórios", labelEn: "Reports", icon: FileText,
    subs: [
      { to: "/reports", labelPt: "Hub de Relatórios", labelEn: "Reports Hub", icon: FileText },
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
        <Icon className="h-4 w-4 text-cyan-400" aria-hidden="true" />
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
                end={s.to === "/itsm-center"}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${
                    isActive
                      ? "bg-cyan-500/15 text-cyan-300 border-l-2 -ml-[2px] border-cyan-400"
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

export function ItsmShell({ children }: { children?: ReactNode }) {
  const { t } = useLang();
  const { pathname } = useLocation();

  const activeId = useMemo(
    () => GROUPS.find((g) => g.subs.some((s) => pathname === s.to || (s.to !== "/itsm-center" && pathname.startsWith(s.to))))?.id ?? "overview",
    [pathname],
  );

  const [openId, setOpenId] = useState<string | null>(activeId);
  useEffect(() => { setOpenId(activeId); }, [activeId]);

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
        aria-label={t("Navegação ITSM", "ITSM navigation")}
      >
        <div className="px-2 pb-3 mb-2 border-b border-border/50">
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">ITSM</div>
          <h2 className="text-sm font-semibold text-foreground">IT Service Management</h2>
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
