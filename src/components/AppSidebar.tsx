import { BookOpen, Shield, Terminal, Code, Laptop, GraduationCap, Home, Wifi, Search, ClipboardCheck, Download, Sparkles, LogIn, LogOut, User } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLang } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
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

const DATA_FILES = [
  "/quiz-data/osint.json", "/quiz-data/grc.json", "/quiz-data/bash.json",
  "/quiz-data/burpsuite.json", "/quiz-data/cortex-xdr.json", "/quiz-data/crowdstrike.json",
  "/quiz-data/defender-xdr.json", "/quiz-data/dora.json", "/quiz-data/elastic.json",
  "/quiz-data/fidelis.json", "/quiz-data/ferramentas.json", "/quiz-data/hashcat.json",
  "/quiz-data/iso27001.json", "/quiz-data/kali-parrot.json", "/quiz-data/legislacao.json",
  "/quiz-data/metasploit.json", "/quiz-data/n8n.json", "/quiz-data/nis2.json",
  "/quiz-data/nmap.json", "/quiz-data/ossec.json", "/quiz-data/powershell.json",
  "/quiz-data/python.json", "/quiz-data/qradar.json", "/quiz-data/redes.json",
  "/quiz-data/rust.json", "/quiz-data/sentinelone.json", "/quiz-data/siem.json",
  "/quiz-data/splunk.json", "/quiz-data/sql.json", "/quiz-data/thehive.json",
  "/quiz-data/trendmicro.json", "/quiz-data/wazuh.json", "/quiz-data/wireshark.json",
  "/commands/bash.json", "/commands/burpsuite.json", "/commands/ciso-assistant.json",
  "/commands/cortex-xdr.json", "/commands/crowdstrike.json", "/commands/defectdojo.json",
  "/commands/defender-xdr.json", "/commands/elastic.json", "/commands/elastic-security.json",
  "/commands/eramba.json", "/commands/fidelis.json", "/commands/hashcat.json",
  "/commands/linux-cli.json", "/commands/maltego.json", "/commands/metasploit.json",
  "/commands/n8n.json", "/commands/network.json", "/commands/nmap.json",
  "/commands/openrmf.json", "/commands/openxdr.json", "/commands/ossec.json",
  "/commands/powershell.json", "/commands/python.json", "/commands/qradar.json",
  "/commands/recon-ng.json", "/commands/rust.json", "/commands/sentinelone.json",
  "/commands/shodan.json", "/commands/simplerisk.json", "/commands/spiderfoot.json",
  "/commands/splunk.json", "/commands/sql.json", "/commands/theharvester.json",
  "/commands/thehive.json", "/commands/trendmicro.json", "/commands/wazuh.json",
  "/commands/wireshark.json",
  "/flashcard-data/programacao.json", "/flashcard-data/ferramentas.json",
  "/flashcard-data/grc.json", "/flashcard-data/osint.json",
  "/flashcard-data/legislacao.json", "/flashcard-data/siem.json",
  "/flashcard-data/redes.json", "/flashcard-data/kali-parrot.json",
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { t } = useLang();
  const [updating, setUpdating] = useState(false);
  const { user, signOut } = useAuth();

  const items = [
    { title: t("Início", "Home"), url: "/", icon: Home },
    { title: t("Legislação", "Legislation"), url: "/legislacao", icon: BookOpen },
    { title: "EDR/XDR/SIEM", url: "/siem", icon: Shield },
    { title: "OSINT", url: "/osint", icon: Search },
    { title: t("Programação", "Programming"), url: "/programacao", icon: Code },
    { title: t("Ferramentas", "Tools"), url: "/ferramentas", icon: Terminal },
    { title: "Kali & Parrot", url: "/kali-parrot", icon: Laptop },
    { title: t("Redes", "Networks"), url: "/redes", icon: Wifi },
    { title: "GRC", url: "/grc", icon: ClipboardCheck },
    { title: t("Cursos", "Courses"), url: "/cursos", icon: GraduationCap },
  ];

  const handleUpdateContent = async () => {
    setUpdating(true);
    toast.info(t("A atualizar todas as bases de dados…", "Updating all databases…"));
    try {
      const bustParam = `?v=${Date.now()}`;
      await Promise.all(
        DATA_FILES.map(f => fetch(f + bustParam).then(r => r.ok ? r.json() : null).catch(() => null))
      );
      if ('caches' in window) {
        const names = await caches.keys();
        await Promise.all(names.map(n => caches.delete(n)));
      }
      toast.success(t("Conteúdos atualizados com sucesso! A recarregar…", "Content updated successfully! Reloading…"));
      setTimeout(() => window.location.reload(), 800);
    } catch {
      toast.error(t("Erro ao atualizar conteúdos. Tenta novamente.", "Error updating content. Please try again."));
      setUpdating(false);
    }
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        {/* Logo */}
        <div className="p-4 border-b border-sidebar-border">
          {!collapsed ? (
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-sm font-bold text-gradient-cyber leading-tight">CyberStart</div>
                <div className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase">Student</div>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="h-4 w-4 text-primary" />
              </div>
            </div>
          )}
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200"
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
            <SidebarMenuButton
              onClick={handleUpdateContent}
              disabled={updating}
              tooltip={t("Atualizar Conteúdos", "Update Content")}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-all duration-200"
            >
              <Sparkles className={`h-4 w-4 shrink-0 ${updating ? "animate-spin" : ""}`} />
              {!collapsed && <span>{t("Atualizar", "Update")}</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={t("Instalar App", "Install App")}>
              <Link
                to="/install"
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-accent hover:bg-accent/10 transition-all duration-200"
              >
                <Download className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{t("Instalar", "Install")}</span>}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            {user ? (
              <SidebarMenuButton
                onClick={() => signOut()}
                tooltip={t("Sair", "Sign Out")}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-200"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{t("Sair", "Sign Out")}</span>}
              </SidebarMenuButton>
            ) : (
              <SidebarMenuButton asChild tooltip={t("Entrar", "Sign In")}>
                <Link
                  to="/login"
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-all duration-200"
                >
                  <LogIn className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{t("Entrar", "Sign In")}</span>}
                </Link>
              </SidebarMenuButton>
            )}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
