import { ReactNode, useEffect, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";

import { LanguageToggle } from "@/components/LanguageToggle";
import { SkipLink, ThemeToggle } from "@/shared/components";
import { useLang } from "@/contexts/LanguageContext";
import { RefreshCw, Sparkles, Download } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { DATA_FILES } from "@/shared/lib/constants";
import { loadToolExplanations } from "@/shared/lib/toolExplanations";
import { GlobalFooter } from "@/components/GlobalFooter";
import { DisclaimerGate } from "@/components/DisclaimerGate";
import { KordelioWink } from "@/components/KordelioWink";
import { SecurityNotificationsBell } from "@/components/SecurityNotificationsBell";
import { RouteMeta } from "@/shared/components/RouteMeta";

export function AppLayout({ children }: { children: ReactNode }) {
  const { t } = useLang();
  const [updating, setUpdating] = useState(false);
  const [winkTrigger, setWinkTrigger] = useState(0);

  // Listen globally for "kordelio:correct" so any quiz can trigger the wink.
  useEffect(() => {
    const handler = () => setWinkTrigger((n) => n + 1);
    window.addEventListener("kordelio:correct", handler as EventListener);
    return () => window.removeEventListener("kordelio:correct", handler as EventListener);
  }, []);

  // Background refresh of the tool-explanations catalogue, deferred until the
  // browser is idle so it never competes with LCP-critical resources on slow networks.
  useEffect(() => {
    const run = () => { void loadToolExplanations(); };
    const w = window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
    if (typeof w.requestIdleCallback === "function") {
      w.requestIdleCallback(run, { timeout: 4000 });
    } else {
      const id = window.setTimeout(run, 3000);
      return () => window.clearTimeout(id);
    }
  }, []);

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleUpdateContent = async () => {
    setUpdating(true);
    toast.info(t("A atualizar todas as bases de dados…", "Updating all databases…"));

    try {
      const bustParam = `?v=${Date.now()}`;
      const fetches = DATA_FILES.map(f =>
        fetch(f + bustParam).then(r => r.ok ? r.json() : null).catch(() => null)
      );
      // Refresh the "About this tool" catalogue from /tool-explanations.json
      // alongside all other JSON databases.
      await Promise.all([...fetches, loadToolExplanations()]);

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
      <DisclaimerGate>
        <RouteMeta />
        <SkipLink />
        <div className="min-h-screen flex w-full bg-background watermark-shield">
          <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <header
            className="h-14 flex items-center justify-between border-b border-border/50 px-3 md:px-5 glass sticky top-0 z-40"
            role="banner"
          >
            <div className="flex items-center gap-2 md:gap-3">
              <SidebarTrigger
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label={t("Abrir/fechar menu lateral", "Toggle sidebar")}
              />
              <div className="h-5 w-px bg-border/50 hidden sm:block" aria-hidden="true" />
              <LanguageToggle />
              <div className="h-5 w-px bg-border/50 hidden sm:block" aria-hidden="true" />
              <ThemeToggle />
              <div className="h-5 w-px bg-border/50 hidden sm:block" aria-hidden="true" />
              <button
                onClick={handleUpdateContent}
                disabled={updating}
                className="flex items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/5 px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-primary/10 transition-all duration-200 disabled:opacity-50"
                title={t("Atualizar conteúdos", "Update content")}
                aria-label={t("Atualizar conteúdos", "Update content")}
              >
                <Sparkles className={`h-3.5 w-3.5 ${updating ? "animate-spin" : ""}`} aria-hidden="true" />
                <span className="hidden sm:inline">{t("Atualizar", "Update")}</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <SecurityNotificationsBell />
              <Link
                to="/install"
                className="flex items-center gap-1.5 rounded-lg border border-accent/20 bg-accent/5 px-2.5 py-1.5 text-xs font-medium text-accent hover:bg-accent/10 transition-all duration-200"
                aria-label={t("Instalar aplicação", "Install application")}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t("Instalar App", "Install App")}</span>
              </Link>
              <button
                onClick={handleRefresh}
                className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-secondary/50 px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-200"
                title={t("Recarregar", "Reload")}
                aria-label={t("Recarregar página", "Reload page")}
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </header>

          <main id="main-content" className="flex-1 p-4 md:p-8 pb-16" role="main">
            {children}
          </main>

          <GlobalFooter />
          <div className="text-right px-4 py-2 text-[10px] text-muted-foreground border-t border-border/30">
            Designed with <span aria-label="love">💙</span> by jpg.fernandes@gmail.com
          </div>
        </div>
        </div>
        <KordelioWink trigger={winkTrigger} />
      </DisclaimerGate>
    </SidebarProvider>
  );
}
