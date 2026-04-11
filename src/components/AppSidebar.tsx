import { BookOpen, Shield, Terminal, Code, Laptop, GraduationCap, Home, Wifi, Search, ClipboardCheck } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLang } from "@/contexts/LanguageContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { t } = useLang();

  const items = [
    { title: t("Início", "Home"), url: "/", icon: Home },
    { title: t("Legislação", "Legislation"), url: "/legislacao", icon: BookOpen },
    { title: t("EDR/XDR/SIEM/SOAR", "EDR/XDR/SIEM/SOAR"), url: "/siem", icon: Shield },
    { title: "OSINT", url: "/osint", icon: Search },
    { title: t("Programação", "Programming"), url: "/programacao", icon: Code },
    { title: t("Ferramentas", "Tools"), url: "/ferramentas", icon: Terminal },
    { title: "Kali & Parrot", url: "/kali-parrot", icon: Laptop },
    { title: t("Seg. Redes", "Net Security"), url: "/redes", icon: Wifi },
    { title: "GRC", url: "/grc", icon: ClipboardCheck },
    { title: t("Cursos", "Courses"), url: "/cursos", icon: GraduationCap },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <div className="p-4">
          {!collapsed && (
            <div className="font-mono text-sm font-bold text-gradient-cyber">
              CyberStart Student
            </div>
          )}
          {collapsed && (
            <div className="font-mono text-lg font-bold text-primary text-center">C</div>
          )}
        </div>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end={item.url === "/"} className="hover:bg-muted/50" activeClassName="bg-muted text-primary font-medium">
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
