import { ReactNode, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  ChevronDown, Search, Globe, Server, Users, Mail, ShieldAlert,
  FileSearch, Radar, FileBarChart, Activity, Network, Database,
} from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

type Sub = { to: string; labelPt: string; labelEn: string; icon: typeof Activity };
type Group = { id: string; labelPt: string; labelEn: string; icon: typeof Activity; subs: Sub[] };

const GROUPS: Group[] = [
  {
    id: "recon", labelPt: "Reconhecimento", labelEn: "Reconnaissance", icon: Globe,
    subs: [
      { to: "/osint-center/dns",       labelPt: "DNS & WHOIS",       labelEn: "DNS & WHOIS",       icon: Globe },
      { to: "/osint-center/subdomains",labelPt: "Subdomínios",       labelEn: "Subdomains",        icon: Network },
      { to: "/osint-center/ssl",       labelPt: "Certificados SSL",  labelEn: "SSL Certificates",  icon: ShieldAlert },
      { to: "/osint-center/asn",       labelPt: "ASN & BGP",         labelEn: "ASN & BGP",         icon: Server },
    ],
  },
  {
    id: "people", labelPt: "Pessoas & Organizações", labelEn: "People & Orgs", icon: Users,
    subs: [
      { to: "/osint-center/social",    labelPt: "Redes Sociais",     labelEn: "Social Networks",   icon: Users },
      { to: "/osint-center/email",     labelPt: "Email Harvesting",  labelEn: "Email Harvesting",  icon: Mail },
      { to: "/osint-center/breach",    labelPt: "Breach Data",       labelEn: "Breach Data",       icon: ShieldAlert },
    ],
  },
  {
    id: "infra", labelPt: "Infraestrutura", labelEn: "Infrastructure", icon: Server,
    subs: [
      { to: "/osint-center/shodan",    labelPt: "Shodan",            labelEn: "Shodan",            icon: Server },
      { to: "/osint-center/dorks",     labelPt: "Google Dorks",      labelEn: "Google Dorks",      icon: Search },
      { to: "/osint-center/metadata",  labelPt: "Metadados",         labelEn: "Metadata",          icon: FileSearch },
    ],
  },
  {
    id: "ti", labelPt: "Threat Intelligence", labelEn: "Threat Intelligence", icon: Radar,
    subs: [
      { to: "/osint-center/ioc",       labelPt: "IOC Analysis",      labelEn: "IOC Analysis",      icon: Radar },
      { to: "/osint-center/misp",      labelPt: "MISP Feeds",        labelEn: "MISP Feeds",        icon: Database },
      { to: "/osint-center/mitre",     labelPt: "MITRE ATT&CK",      labelEn: "MITRE ATT&CK",      icon: ShieldAlert },
    ],
  },
  {
    id: "report", labelPt: "Relatórios", labelEn: "Reports", icon: FileBarChart,
    subs: [
      { to: "/osint-center/report",    labelPt: "Relatório OSINT",   labelEn: "OSINT Report",      icon: FileBarChart },
      { to: "/osint-center/exposure",  labelPt: "Mapa de Exposição", labelEn: "Exposure Map",      icon: Activity },
      { to: "/osint-center/exec",      labelPt: "Executive Summary", labelEn: "Executive Summary", icon: FileBarChart },
    ],
  },
];

function GroupItem({ group, isOpen, onToggle }: { group: Group; isOpen: boolean; onToggle: () => void }) {
  const { lang } = useLang();
  const Icon = group.icon;
  return (
    <div className="select-none">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-foreground/80 hover:text-foreground hover:bg-secondary/50 transition-colors"
        aria-expanded={isOpen}
      >
        <Icon className="h-4 w-4 text-amber-400" aria-hidden="true" />
        <span className="flex-1 text-left">{lang === "pt" ? group.labelPt : group.labelEn}</span>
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
                      ? "bg-amber-500/15 text-amber-300 border-l-2 -ml-[2px] border-amber-400"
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

export function OsintShell({ children }: { children?: ReactNode }) {
  const { t } = useLang();
  const path = typeof window !== "undefined" ? window.location.pathname : "";
  const activeId =
    GROUPS.find((g) => g.subs.some((s) => path.startsWith(s.to)))?.id ?? "recon";
  const [openId, setOpenId] = useState<string | null>(activeId);
  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <aside
        className="rounded-xl border border-border/60 bg-card/40 backdrop-blur p-3 lg:sticky lg:top-20 lg:self-start"
        style={{ minHeight: 480 }}
        aria-label={t("Navegação OSINT", "OSINT navigation")}
      >
        <div className="px-2 pb-3 mb-2 border-b border-border/50">
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">OSINT</div>
          <h2 className="text-sm font-semibold text-foreground">Open Source Intelligence</h2>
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
