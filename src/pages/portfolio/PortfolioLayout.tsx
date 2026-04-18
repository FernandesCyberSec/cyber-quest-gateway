import { ReactNode, useCallback, useMemo, useState, memo } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Activity, ShieldAlert, Network, Cable, Lock,
  Search, FileSearch, Wrench, ScrollText, ChevronDown,
  Radar, Bug, ClipboardCheck, FileBarChart, ShieldCheck,
  Database, Clock, Crosshair, Swords, Skull, FileCode2,
} from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

type Sub = { to: string; labelPt: string; labelEn: string; icon: typeof Activity };
type Group = { id: string; labelPt: string; labelEn: string; icon: typeof Activity; subs: Sub[] };

const GROUPS: Group[] = [
  {
    id: "monitoring", labelPt: "Monitorização", labelEn: "Monitoring", icon: ShieldAlert,
    subs: [
      { to: "/portfolio/edr/dashboard",    labelPt: "EDR/XDR Dashboard",  labelEn: "EDR/XDR Dashboard",  icon: Activity },
      { to: "/portfolio/edr/workflow",     labelPt: "Workflow de Resposta", labelEn: "Response Workflow", icon: Activity },
      { to: "/portfolio/edr/threats",      labelPt: "Deteção de Ameaças", labelEn: "Threat Detection",   icon: ShieldAlert },
      { to: "/portfolio/siem/dashboard",   labelPt: "SIEM Dashboard",     labelEn: "SIEM Dashboard",     icon: Database },
      { to: "/portfolio/ir/timeline",      labelPt: "Timeline de IR",     labelEn: "IR Timeline",        icon: Clock },
    ],
  },
  {
    id: "infra", labelPt: "Infraestrutura", labelEn: "Infrastructure", icon: Network,
    subs: [
      { to: "/portfolio/network/cli",      labelPt: "Segurança de Redes", labelEn: "Network Security", icon: Cable },
      { to: "/portfolio/network/vlans",    labelPt: "VLANs & Subnets",    labelEn: "VLANs & Subnets",  icon: Network },
      { to: "/portfolio/network/portsec",  labelPt: "Hardening",          labelEn: "Hardening",        icon: Lock },
    ],
  },
  {
    id: "recon", labelPt: "Reconhecimento", labelEn: "Reconnaissance", icon: Search,
    subs: [
      { to: "/portfolio/osint/domains",       labelPt: "Ferramentas OSINT",     labelEn: "OSINT Tools",          icon: Search },
      { to: "/portfolio/osint/metadata",      labelPt: "Análise de Metadados",  labelEn: "Metadata Analysis",    icon: FileSearch },
      { to: "/portfolio/recon/threat-intel",  labelPt: "Threat Intelligence",   labelEn: "Threat Intelligence",  icon: Radar },
    ],
  },
  {
    // PT cyber community commonly says "OffSec" / "Pentest" / "Red Team"
    id: "offsec", labelPt: "OffSec & Pentest", labelEn: "Offensive Security", icon: Swords,
    subs: [
      { to: "/portfolio/arsenal/pentest",  labelPt: "Arsenal de Pentest",     labelEn: "Pentest Arsenal",      icon: Crosshair },
      { to: "/portfolio/arsenal/cve-lab",  labelPt: "Laboratório de CVEs",    labelEn: "CVE Lab",              icon: Skull },
      { to: "/portfolio/vulnmgmt",         labelPt: "Gestão de Vulnerabilidades", labelEn: "Vulnerability Mgmt", icon: Bug },
      { to: "/portfolio/arsenal/logs",     labelPt: "Análise de Logs",        labelEn: "Log Analysis",         icon: ScrollText },
    ],
  },
  {
    id: "grc", labelPt: "GRC", labelEn: "GRC", icon: ClipboardCheck,
    subs: [
      { to: "/portfolio/grc/iso27001",     labelPt: "ISO 27001",     labelEn: "ISO 27001",       icon: ShieldCheck },
      { to: "/portfolio/grc/nist",         labelPt: "NIST Framework", labelEn: "NIST Framework", icon: ClipboardCheck },
      { to: "/portfolio/grc/risk-register", labelPt: "Risk Register", labelEn: "Risk Register",  icon: FileBarChart },
    ],
  },
];

const GroupItem = memo(function GroupItem({
  group, isOpen, onToggle,
}: { group: Group; isOpen: boolean; onToggle: () => void }) {
  const { lang } = useLang();
  const Icon = group.icon;
  return (
    <div className="select-none">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-foreground/80 hover:text-foreground hover:bg-secondary/50 transition"
        aria-expanded={isOpen}
      >
        <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
        <span className="flex-1 text-left">{lang === "pt" ? group.labelPt : group.labelEn}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {isOpen && (
        <div className="ml-3 mt-1 mb-1 border-l border-border/60 pl-2 space-y-0.5">
          {group.subs.map((s) => {
            const SI = s.icon;
            return (
              <NavLink
                key={`${s.to}-${s.labelEn}`}
                to={s.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px] transition ${
                    isActive
                      ? "bg-primary/15 text-primary border-l-2 -ml-[2px] border-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                  }`
                }
              >
                <SI className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === "pt" ? s.labelPt : s.labelEn}</span>
              </NavLink>
            );
          })}
        </div>
      )}
    </div>
  );
});

export function PortfolioShell({ children }: { children?: ReactNode }) {
  const { t } = useLang();
  const { pathname } = useLocation();

  const activeId = useMemo(() => {
    return (
      GROUPS.find((g) =>
        (g.id === "monitoring" && (pathname.includes("/portfolio/edr") || pathname.includes("/portfolio/siem") || pathname.includes("/portfolio/ir"))) ||
        (g.id === "infra" && pathname.includes("/portfolio/network")) ||
        (g.id === "recon" && (pathname.includes("/portfolio/osint") || pathname.includes("/portfolio/recon"))) ||
        (g.id === "offsec" && (pathname.includes("/portfolio/arsenal") || pathname.includes("/portfolio/vulnmgmt"))) ||
        (g.id === "grc" && pathname.includes("/portfolio/grc")),
      )?.id ?? "monitoring"
    );
  }, [pathname]);

  const [openId, setOpenId] = useState<string | null>(activeId);
  const toggle = useCallback(
    (id: string) => setOpenId((prev) => (prev === id ? null : id)),
    [],
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <aside
        className="rounded-xl border border-border/60 bg-card/40 backdrop-blur p-3 lg:sticky lg:top-20 lg:self-start"
        style={{ minHeight: 480 }}
        aria-label={t("Navegação do portfólio", "Portfolio navigation")}
      >
        <div className="px-2 pb-3 mb-2 border-b border-border/50">
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Portfolio</div>
          <h2 className="text-sm font-semibold text-foreground">Security Operations</h2>
        </div>
        <nav className="space-y-1">
          {GROUPS.map((g) => (
            <GroupItem key={g.id} group={g} isOpen={openId === g.id} onToggle={() => toggle(g.id)} />
          ))}
        </nav>
      </aside>
      <section className="min-w-0">{children ?? <Outlet />}</section>
    </div>
  );
}
