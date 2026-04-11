import { ReactNode, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Disclaimer } from "@/components/Disclaimer";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/contexts/LanguageContext";
import { RefreshCw, Sparkles } from "lucide-react";
import { toast } from "sonner";

// All JSON data files that need cache-busting reload
const DATA_FILES = [
  // Quiz data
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
  // Command data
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
      "A atualizar todas as bases de dados de perguntas, comandos e links…",
      "Updating all question databases, commands and links…"
    ));

    try {
      // Cache-bust all JSON data files to force fresh reload
      const bustParam = `?v=${Date.now()}`;
      const fetches = DATA_FILES.map(f =>
        fetch(f + bustParam).then(r => r.ok ? r.json() : null).catch(() => null)
      );
      await Promise.all(fetches);

      // Clear service worker / browser caches if available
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
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b border-border px-4 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
              <LanguageToggle />
              <button
                onClick={handleUpdateContent}
                disabled={updating}
                className="flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/20 transition-colors disabled:opacity-50"
                title={t("Atualizar conteúdos", "Update content")}
              >
                <Sparkles className={`h-3.5 w-3.5 ${updating ? "animate-spin" : ""}`} />
                {t("Atualizar Conteúdos", "Update Content")}
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                className="flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground hover:bg-muted transition-colors"
                title={t("Atualizar conteúdo", "Refresh content")}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {t("Atualizar", "Refresh")}
              </button>
            </div>
          </header>
          <main className="flex-1 p-6 md:p-8 pb-16">
            {children}
          </main>
          <footer className="text-right px-4 py-2 text-[10px] text-muted-foreground/60">
            Designed with 💙 by jpg.fernandes@gmail.com
          </footer>
        </div>
      </div>
      <Disclaimer />
    </SidebarProvider>
  );
}