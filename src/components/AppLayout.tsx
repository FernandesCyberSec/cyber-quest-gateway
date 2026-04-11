import { ReactNode, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Disclaimer } from "@/components/Disclaimer";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/contexts/LanguageContext";
import { RefreshCw, Sparkles, Download } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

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

export function AppLayout({ children }: { children: ReactNode }) {
  const { t } = useLang();
  const [updating, setUpdating] = useState(false);

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleUpdateContent = async () => {
    setUpdating(true);
    toast.info(t(
      "A atualizar todas as bases de dados…",
      "Updating all databases…"
    ));

    try {
      const bustParam = `?v=${Date.now()}`;
      const fetches = DATA_FILES.map(f =>
        fetch(f + bustParam).then(r => r.ok ? r.json() : null).catch(() => null)
      );
      await Promise.all(fetches);

      if ('caches' in window) {
        const names = await caches.keys();
        await Promise.all(names.map(n => caches.delete(n)));
      }

      toast.success(t(
        "Conteúdos atualizados com sucesso! A recarregar…",
        "Content updated successfully! Reloading…"
      ));
      setTimeout(() => window.location.reload(), 800);
    } catch {
      toast.error(t(
        "Erro ao atualizar conteúdos. Tenta novamente.",
        "Error updating content. Please try again."
      ));
      setUpdating(false);
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background watermark-shield">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          {/* Premium header */}
          <header className="h-14 flex items-center justify-between border-b border-border/50 px-3 md:px-5 glass sticky top-0 z-40">
            <div className="flex items-center gap-2 md:gap-3">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground transition-colors" />
              <div className="h-5 w-px bg-border/50 hidden sm:block" />
              <LanguageToggle />
              <div className="h-5 w-px bg-border/50 hidden sm:block" />
              <button
                onClick={handleUpdateContent}
                disabled={updating}
                className="flex items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/5 px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-primary/10 transition-all duration-200 disabled:opacity-50"
                title={t("Atualizar conteúdos", "Update content")}
              >
                <Sparkles className={`h-3.5 w-3.5 ${updating ? "animate-spin" : ""}`} />
                <span className="hidden sm:inline">{t("Atualizar", "Update")}</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <Link
                to="/install"
                className="flex items-center gap-1.5 rounded-lg border border-accent/20 bg-accent/5 px-2.5 py-1.5 text-xs font-medium text-accent hover:bg-accent/10 transition-all duration-200"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t("Instalar App", "Install App")}</span>
              </Link>
              <button
                onClick={handleRefresh}
                className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-secondary/50 px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-200"
                title={t("Recarregar", "Reload")}
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </header>

          <main className="flex-1 p-4 md:p-8 pb-16">
            {children}
          </main>

          <footer className="text-right px-4 py-2 text-[10px] text-muted-foreground/40 border-t border-border/30">
            Designed with 💙 by jpg.fernandes@gmail.com
          </footer>
        </div>
      </div>
      <Disclaimer />
    </SidebarProvider>
  );
}
