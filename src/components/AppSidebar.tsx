import { Home, GraduationCap, ShieldCheck, ClipboardCheck, Search, BookOpen, Shield, Code, Terminal, Laptop, Wifi, Award, Wrench, FileText, Activity, Settings2, LayoutGrid, Briefcase, Building2, Server, Database, ShieldAlert, Target, Scale, LifeBuoy, ClipboardList } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLang } from "@/contexts/LanguageContext";
import { ContactAuthorDialog } from "@/components/ContactAuthorDialog";
import { prefetchRoute } from "@/shared/lib/routePrefetch";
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

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { t } = useLang();

  // Primary nav: Home | SecOps | SOC | GRC | OSINT | Reports
  const primary = [
    { title: t("Início", "Home", "Accueil"), url: "/", icon: Home, end: true },
    { title: "SecOps", url: "/portfolio", icon: ShieldCheck, end: true },
    { title: t("Junior Edge", "Junior Edge"), url: "/portfolio/junior-edge", icon: Briefcase },
    { title: t("Carreira", "Career"), url: "/carreira", icon: Briefcase },
    { title: t("Smart Cities", "Smart Cities"), url: "/portfolio/smart-cities", icon: Building2 },
    { title: "SOC Dashboard", url: "/soc", icon: Activity },
    { title: "GRC", url: "/grc-center", icon: ClipboardCheck },
    { title: "OSINT", url: "/osint-center", icon: Search },
    { title: t("Relatórios", "Reports", "Rapports"), url: "/reports", icon: FileText },
    { title: "ITSM Center", url: "/itsm-center", icon: LayoutGrid },
    { title: "CyberShield DFIR", url: "/projetos/cybershield-dfir", icon: ShieldCheck },
    { title: "Wazuh", url: "/wazuh", icon: LayoutGrid },
    { title: "Elastic Stack", url: "/elastic", icon: Database },
    { title: "Suricata", url: "/suricata", icon: ShieldAlert },
    { title: "Kibana", url: "/kibana", icon: Activity },
    { title: "OpenVAS", url: "/openvas", icon: ShieldAlert },
    { title: "OWASP ZAP", url: "/zap", icon: Target },
    { title: t("Gestão de Risco", "Risk Management"), url: "/gestao-risco", icon: Scale },
    { title: t("Continuidade de Negócio", "Business Continuity"), url: "/continuidade-negocio", icon: LifeBuoy },
    { title: t("Auditoria & Resposta", "Audit & Response"), url: "/auditoria", icon: ClipboardList },
    { title: t("ITSM - Gestão de Serviços de TI", "ITSM - IT Service Management", "ITSM - Gestion des Services IT"), url: "/itsm", icon: Settings2 },
  ];

  // "Recursos" — Cursos, Certificações, Ferramentas Gratuitas
  const recursos = [
    { title: t("Cursos Gratuitos", "Free Courses", "Cours Gratuits"), url: "/cursos", icon: GraduationCap },
    { title: t("Certificações", "Certifications", "Certifications"), url: "/certificacoes", icon: Award },
    { title: t("Ferramentas Gratuitas", "Free Tools", "Outils Gratuits"), url: "/ferramentas-gratuitas", icon: Wrench },
  ];

  // Ferramentas e referências
  const tools = [
    { title: t("Legislação", "Legislation", "Législation"), url: "/legislacao", icon: BookOpen },
    { title: "EDR/XDR/SIEM", url: "/siem", icon: Shield },
    { title: t("Programação", "Programming", "Programmation"), url: "/programacao", icon: Code },
    { title: t("Ferramentas", "Tools", "Outils"), url: "/ferramentas", icon: Terminal },
    { title: "Kali & Parrot", url: "/kali-parrot", icon: Laptop },
    { title: t("Redes", "Networks", "Réseaux"), url: "/redes", icon: Wifi },
    { title: t("Windows Server", "Windows Server", "Windows Server"), url: "/windows-server", icon: Server },
    { title: t("OSINT Ferramentas", "OSINT Tools", "Outils OSINT"), url: "/osint", icon: Search },
    { title: t("GRC Ferramentas", "GRC Tools", "Outils GRC"), url: "/grc", icon: ClipboardCheck },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarContent style={{ minHeight: 480 }}>
        {/* Header (logo removed per user request) */}
        {!collapsed && (
          <div className="p-4 border-b border-sidebar-border" style={{ minHeight: 56 }}>
            <div className="text-sm font-bold text-gradient-cyber leading-tight">CyberPro</div>
            <div className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase">Student</div>
          </div>
        )}

        {/* Primary navigation (always visible) */}
        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
              {t("Principal", "Main", "Principal")}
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
                      onMouseEnter={() => prefetchRoute(item.url)}
                      onFocus={() => prefetchRoute(item.url)}
                      className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150"
                      activeClassName="bg-primary/10 text-primary border-l-2 border-primary"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {/* Kordelio */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink
                    to="/kordelio"
                    className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150"
                    activeClassName="bg-accent/10 text-accent border-l-2 border-accent"
                  >
                    <img src="/icons/kordelio-helmet-48.webp" alt="" width={16} height={16} className="h-4 w-4 shrink-0" loading="lazy" decoding="async" />
                    {!collapsed && <span>Kordelio</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Recursos — flat/always visible (no toggle) */}
        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
              {t("Recursos", "Resources", "Ressources")}
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              {recursos.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      onMouseEnter={() => prefetchRoute(item.url)}
                      onFocus={() => prefetchRoute(item.url)}
                      className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150"
                      activeClassName="bg-primary/10 text-primary border-l-2 border-primary"
                      title={item.title}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Ferramentas e referências — flat/always visible (no toggle) */}
        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
              {t("Ferramentas & Referências", "Tools & References", "Outils & Références")}
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              {tools.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      onMouseEnter={() => prefetchRoute(item.url)}
                      onFocus={() => prefetchRoute(item.url)}
                      className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150"
                      activeClassName="bg-primary/10 text-primary border-l-2 border-primary"
                      title={item.title}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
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
