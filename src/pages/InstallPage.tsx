import { useLang } from "@/contexts/LanguageContext";
import { Download, Smartphone, Monitor, Apple, Chrome } from "lucide-react";
import { useState, useEffect } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}

export default function InstallPage() {
  const { t } = useLang();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);

    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
    }

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") setIsInstalled(true);
    setDeferredPrompt(null);
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary/10 mb-4">
          <Download className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {t("Instalar CyberStart Student", "Install CyberStart Student")}
        </h1>
        <p className="text-muted-foreground">
          {t(
            "Instala a app no teu dispositivo para acesso offline rápido.",
            "Install the app on your device for quick offline access."
          )}
        </p>
      </div>

      {isInstalled ? (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 text-center">
          <p className="text-primary font-semibold">
            ✅ {t("A app já está instalada!", "The app is already installed!")}
          </p>
        </div>
      ) : deferredPrompt ? (
        <div className="text-center">
          <button
            onClick={handleInstall}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground hover:brightness-110 transition-all shadow-lg shadow-primary/20"
          >
            <Download className="h-5 w-5" />
            {t("Instalar Agora", "Install Now")}
          </button>
        </div>
      ) : null}

      <div className="mt-10 space-y-4">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          {t("Como instalar manualmente", "How to install manually")}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Android / Chrome */}
          <div className="rounded-xl border border-border/50 bg-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Chrome className="h-5 w-5 text-accent" />
              <h3 className="font-semibold text-foreground text-sm">Android / Chrome</h3>
            </div>
            <ol className="text-sm text-muted-foreground space-y-1.5 list-decimal list-inside">
              <li>{t("Abre no Chrome", "Open in Chrome")}</li>
              <li>{t("Toca no menu ⋮", "Tap menu ⋮")}</li>
              <li>{t("Seleciona 'Instalar app'", "Select 'Install app'")}</li>
            </ol>
          </div>

          {/* iOS / Safari */}
          <div className="rounded-xl border border-border/50 bg-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Apple className="h-5 w-5 text-accent" />
              <h3 className="font-semibold text-foreground text-sm">iPhone / iPad</h3>
            </div>
            <ol className="text-sm text-muted-foreground space-y-1.5 list-decimal list-inside">
              <li>{t("Abre no Safari", "Open in Safari")}</li>
              <li>{t("Toca em Partilhar ↑", "Tap Share ↑")}</li>
              <li>{t("Seleciona 'Ecrã principal'", "Select 'Add to Home Screen'")}</li>
            </ol>
          </div>

          {/* Desktop */}
          <div className="rounded-xl border border-border/50 bg-card p-5 sm:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <Monitor className="h-5 w-5 text-accent" />
              <h3 className="font-semibold text-foreground text-sm">{t("Computador", "Desktop")}</h3>
            </div>
            <ol className="text-sm text-muted-foreground space-y-1.5 list-decimal list-inside">
              <li>{t("No Chrome/Edge, clica no ícone de instalação na barra de endereço", "In Chrome/Edge, click the install icon in the address bar")}</li>
              <li>{t("Confirma a instalação", "Confirm installation")}</li>
              <li>{t("A app abre como programa nativo", "The app opens as a native program")}</li>
            </ol>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-border/30 bg-muted/30 p-4 mt-6">
          <Smartphone className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            {t(
              "A app funciona offline depois de instalada. Todos os quizzes, comandos e flashcards ficam disponíveis sem internet.",
              "The app works offline after installation. All quizzes, commands and flashcards are available without internet."
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
