import { useState } from "react";
import { Home, GraduationCap, ShieldCheck, ClipboardCheck, Search, BookOpen, Shield, Code, Terminal, Laptop, Wifi, Award, Wrench, ChevronDown } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLang } from "@/contexts/LanguageContext";
import { ContactAuthorDialog } from "@/components/ContactAuthorDialog";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

type CollapsibleId = "resources" | "tools" | null;

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { t } = useLang();

  // Single-open accordion state — only one collapsible group open at a time
  const [openMenu, setOpenMenu] = useState<CollapsibleId>("resources");
  const toggle = (id: Exclude<CollapsibleId, null>) =>
    setOpenMenu((prev) => (prev === id ? null : id));

  // Primary nav: Home | SecOps | GRC | OSINT Center
  const primary = [
    { title: t("Início", "Home"), url: "/", icon: Home, end: true },
    { title: "SecOps", url: "/portfolio", icon: ShieldCheck },
    { title: "GRC", url: "/grc-center", icon: ClipboardCheck },
    { title: "OSINT", url: "/osint-center", icon: Search },
  ];

  // "Recursos" — Cursos lives here now (moved out of primary nav)
  const recursos = [
    { title: t("Cursos", "Courses"), url: "/cursos", icon: GraduationCap },
    { title: t("Certificações", "Certifications"), url: "/certificacoes", icon: Award },
    { title: t("Ferramentas Gratuitas", "Free Tools"), url: "/ferramentas-gratuitas", icon: Wrench },
  ];

  // Other tooling pages grouped together
  const tools = [
    { title: t("Legislação", "Legislation"), url: "/legislacao", icon: BookOpen },
    { title: "EDR/XDR/SIEM", url: "/siem", icon: Shield },
    { title: t("Programação", "Programming"), url: "/programacao", icon: Code },
    { title: t("Ferramentas", "Tools"), url: "/ferramentas", icon: Terminal },
    { title: "Kali & Parrot", url: "/kali-parrot", icon: Laptop },
    { title: t("Redes", "Networks"), url: "/redes", icon: Wifi },
    { title: t("OSINT ferramentas", "OSINT tools"), url: "/osint", icon: Search },
    { title: t("GRC ferramentas", "GRC tools"), url: "/grc", icon: ClipboardCheck },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarContent style={{ minHeight: 480 }}>
        {/* Logo */}
        <div className="p-4 border-b border-sidebar-border" style={{ minHeight: 64 }}>
          {!collapsed ? (
            <div className="flex items-center gap-2">
              <img src="/icons/icon-192.png" alt="CyberStart" width={28} height={28} className="h-7 w-7 rounded-lg" loading="lazy" decoding="async" />
              <div>
                <div className="text-sm font-bold text-gradient-cyber leading-tight">CyberStart</div>
                <div className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase">Student</div>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <img src="/icons/icon-192.png" alt="CyberStart" width={28} height={28} className="h-7 w-7 rounded-lg" loading="lazy" decoding="async" />
            </div>
          )}
        </div>

        {/* Primary navigation (always visible) */}
        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
              {t("Principal", "Main")}
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              {primary.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.end}
                      className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150"
                      activeClassName="bg-primary/10 text-primary border-l-2 border-primary"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {/* Kordelio — placed BELOW OSINT */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink
                    to="/kordelio"
                    className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150"
                    activeClassName="bg-accent/10 text-accent border-l-2 border-accent"
                  >
                    <img src="/icons/kordelio-helmet.png" alt="" width={16} height={16} className="h-4 w-4 shrink-0" loading="lazy" decoding="async" />
                    {!collapsed && <span>Kordelio</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Recursos — collapsible, single-open */}
        <CollapsibleGroup
          id="resources"
          label={t("Recursos", "Resources")}
          icon={GraduationCap}
          items={recursos}
          collapsed={collapsed}
          openId={openMenu}
          onToggle={toggle}
        />

        {/* Ferramentas e referências — collapsible, single-open */}
        <CollapsibleGroup
          id="tools"
          label={t("Ferramentas & Referências", "Tools & References")}
          icon={Terminal}
          items={tools}
          collapsed={collapsed}
          openId={openMenu}
          onToggle={toggle}
        />
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-2 space-y-1">
        <SidebarMenu>
          <SidebarMenuItem>
            <ContactAuthorDialog collapsed={collapsed} />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

/* ---------------------- Collapsible group ---------------------- */
type Item = { title: string; url: string; icon: typeof Home };

function CollapsibleGroup({
  id, label, icon: GroupIcon, items, collapsed, openId, onToggle,
}: {
  id: Exclude<CollapsibleId, null>;
  label: string;
  icon: typeof Home;
  items: Item[];
  collapsed: boolean;
  openId: CollapsibleId;
  onToggle: (id: Exclude<CollapsibleId, null>) => void;
}) {
  const open = openId === id;

  // When sidebar is icon-collapsed, render a flat list (no toggle UI)
  if (collapsed) {
    return (
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton asChild>
                  <NavLink
                    to={item.url}
                    className="group flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150"
                    activeClassName="bg-primary/10 text-primary"
                    title={item.title}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  }

  return (
    <SidebarGroup>
      <button
        type="button"
        onClick={() => onToggle(id)}
        className="w-full flex items-center gap-2 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70 hover:text-foreground transition-colors"
        aria-expanded={open}
        aria-controls={`group-${id}`}
      >
        <GroupIcon className="h-3 w-3" aria-hidden="true" />
        <span className="flex-1 text-left">{label}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <SidebarGroupContent id={`group-${id}`}>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton asChild>
                  <NavLink
                    to={item.url}
                    className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150"
                    activeClassName="bg-primary/10 text-primary border-l-2 border-primary"
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span>{item.title}</span>
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      )}
    </SidebarGroup>
  );
}
