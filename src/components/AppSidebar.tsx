import { Home, GraduationCap, ShieldCheck, ClipboardCheck, Search, BookOpen, Shield, Code, Terminal, Laptop, Wifi } from "lucide-react";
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

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { t } = useLang();

  // Primary nav: Home | Cursos | SecOps | GRC | OSINT | Kordelio
  const primary = [
    { title: t("Início", "Home"), url: "/", icon: Home, end: true },
    { title: t("Cursos", "Courses"), url: "/cursos", icon: GraduationCap },
    { title: "SecOps", url: "/portfolio", icon: ShieldCheck },
    { title: "GRC", url: "/grc-center", icon: ClipboardCheck },
    { title: "OSINT", url: "/osint", icon: Search },
  ];

  // Secondary nav: outros recursos
  const secondary = [
    { title: t("Legislação", "Legislation"), url: "/legislacao", icon: BookOpen },
    { title: "EDR/XDR/SIEM", url: "/siem", icon: Shield },
    { title: t("Programação", "Programming"), url: "/programacao", icon: Code },
    { title: t("Ferramentas", "Tools"), url: "/ferramentas", icon: Terminal },
    { title: "Kali & Parrot", url: "/kali-parrot", icon: Laptop },
    { title: t("Redes", "Networks"), url: "/redes", icon: Wifi },
    { title: t("GRC (ferramentas)", "GRC (tools)"), url: "/grc", icon: ClipboardCheck },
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

        {/* Primary navigation */}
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
              {/* Kordelio — placed BELOW OSINT (after primary group) */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink
                    to="/kordelio"
                    className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150"
                    activeClassName="bg-accent/10 text-accent border-l-2 border-accent"
                  >
                    <img
                      src="/icons/kordelio-helmet.png"
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 shrink-0"
                      loading="lazy"
                      decoding="async"
                    />
                    {!collapsed && <span>Kordelio</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Secondary resources */}
        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
              {t("Recursos", "Resources")}
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              {secondary.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-150"
                      activeClassName="bg-primary/10 text-primary border-l-2 border-primary"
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
