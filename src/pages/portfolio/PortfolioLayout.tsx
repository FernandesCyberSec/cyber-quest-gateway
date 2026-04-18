import { ReactNode, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Activity, ShieldAlert, Network, Cable, Lock,
  Search, FileSearch, Wrench, ScrollText, ChevronDown,
} from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

type Sub = { to: string; labelPt: string; labelEn: string; icon: typeof Activity };
type Group = { id: string; labelPt: string; labelEn: string; icon: typeof Activity; subs: Sub[] };

const GROUPS: Group[] = [
  {
    id: "edr", labelPt: "Monitorização (EDR/XDR)", labelEn: "Monitoring (EDR/XDR)", icon: ShieldAlert,
    subs: [
      { to: "/portfolio/edr/workflow", labelPt: "Workflow de Resposta", labelEn: "Response Workflow", icon: Activity },
      { to: "/portfolio/edr/threats", labelPt: "Deteção de Ameaças", labelEn: "Threat Detection", icon: ShieldAlert },
    ],
  },
  {
    id: "net", labelPt: "Segurança de Redes", labelEn: "Network Security", icon: Network,
    subs: [
      { to: "/portfolio/network/cli", labelPt: "Configuração de Router/Switch", labelEn: "Router/Switch Config", icon: Cable },
      { to: "/portfolio/network/vlans", labelPt: "VLANs & Subnets", labelEn: "VLANs & Subnets", icon: Network },
      { to: "/portfolio/network/portsec", labelPt: "Hardening de Portas", labelEn: "Port Hardening", icon: Lock },
    ],
  },
  {
    id: "osint", labelPt: "Ferramentas OSINT", labelEn: "OSINT Tools", icon: Search,
    subs: [
      { to: "/portfolio/osint/domains", labelPt: "Investigação de Domínios", labelEn: "Domain Investigation", icon: Search },
      { to: "/portfolio/osint/metadata", labelPt: "Análise de Metadados", labelEn: "Metadata Analysis", icon: FileSearch },
    ],
  },
  {
    id: "arsenal", labelPt: "Arsenal de Ferramentas", labelEn: "Tool Arsenal", icon: Wrench,
    subs: [
      { to: "/portfolio/arsenal/pentest", labelPt: "Penetration Testing", labelEn: "Penetration Testing", icon: Wrench },
      { to: "/portfolio/arsenal/logs", labelPt: "Análise de Logs", labelEn: "Log Analysis", icon: ScrollText },
    ],
  },
];

function GroupItem({ group, defaultOpen }: { group: Group; defaultOpen: boolean }) {
  const { lang } = useLang();
  const [open, setOpen] = useState(defaultOpen);
  const Icon = group.icon;
  return (
    <div className="select-none">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-foreground/80 hover:text-foreground hover:bg-secondary/50 transition"
        aria-expanded={open}
      >
        <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
        <span className="flex-1 text-left">{lang === "pt" ? group.labelPt : group.labelEn}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="ml-3 mt-1 mb-1 border-l border-border/60 pl-2 space-y-0.5">
          {group.subs.map((s) => {
            const SI = s.icon;
            return (
              <NavLink
                key={s.to}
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
}

export function PortfolioShell({ children }: { children?: ReactNode }) {
  const { t } = useLang();
  const path = typeof window !== "undefined" ? window.location.pathname : "";
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <aside
        className="rounded-xl border border-border/60 bg-card/40 backdrop-blur p-3 h-fit lg:sticky lg:top-20"
        aria-label={t("Navegação do portfólio", "Portfolio navigation")}
      >
        <div className="px-2 pb-3 mb-2 border-b border-border/50">
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Portfolio</div>
          <h2 className="text-sm font-semibold text-foreground">Security Operations</h2>
        </div>
        <nav className="space-y-1">
          {GROUPS.map(g => (
            <GroupItem key={g.id} group={g} defaultOpen={path.includes(`/portfolio/${g.id}`) || g.id === "edr"} />
          ))}
        </nav>
      </aside>
      <section className="min-w-0">{children ?? <Outlet />}</section>
    </div>
  );
}
