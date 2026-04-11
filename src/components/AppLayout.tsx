import { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Disclaimer } from "@/components/Disclaimer";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLang } from "@/contexts/LanguageContext";
import { RefreshCw, Sparkles } from "lucide-react";
import { toast } from "sonner";

export function AppLayout({ children }: { children: ReactNode }) {
  const { t } = useLang();

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleAIUpdate = () => {
    toast.info(t(
      "A atualizar conteúdo com IA... Esta funcionalidade requer backend ativo.",
      "Updating content with AI... This feature requires an active backend."
    ));
    // For now just reload — real AI update requires Lovable Cloud
    setTimeout(() => window.location.reload(), 1500);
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
                onClick={handleAIUpdate}
                className="flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"
                title={t("Atualizar conteúdo com IA", "Update content with AI")}
              >
                <Sparkles className="h-3.5 w-3.5" />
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