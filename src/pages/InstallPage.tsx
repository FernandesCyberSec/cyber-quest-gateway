import { useLang } from "@/contexts/LanguageContext";
import { Download, Smartphone, Monitor, Chrome, Globe, Shield } from "lucide-react";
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

  const browsers = [
    {
      title: "Android / Chrome",
      icon: <Chrome className="h-5 w-5 text-accent" />,
      steps: [
        t("Abre no Chrome", "Open in Chrome"),
        t("Toca no menu ⋮", "Tap menu ⋮"),
        t("Seleciona 'Instalar app'", "Select 'Install app'"),
      ],
    },
    {
      title: "Android / Firefox",
      icon: <Globe className="h-5 w-5 text-accent" />,
      steps: [
        t("Abre no Firefox", "Open in Firefox"),
        t("Toca no menu ⋮", "Tap menu ⋮"),
        t("Seleciona 'Instalar'", "Select 'Install'"),
      ],
    },
    {
      title: "Android / Brave",
      icon: <Shield className="h-5 w-5 text-accent" />,
      steps: [
        t("Abre no Brave", "Open in Brave"),
        t("Toca no menu ⋮", "Tap menu ⋮"),
        t("Seleciona 'Instalar app'", "Select 'Install app'"),
      ],
    },
    {
      title: "iPhone / iPad (Safari)",
      icon: <Smartphone className="h-5 w-5 text-accent" />,
      steps: [
        t("Abre no Safari", "Open in Safari"),
        t("Toca em Partilhar ↑", "Tap Share ↑"),
        t("Seleciona 'Ecrã principal'", "Select 'Add to Home Screen'"),
      ],
    },
    {
      title: t("Desktop — Chrome / Edge", "Desktop — Chrome / Edge"),
      icon: <Monitor className="h-5 w-5 text-accent" />,
      steps: [
        t("Clica no ícone de instalação na barra de endereço", "Click the install icon in the address bar"),
        t("Confirma a instalação", "Confirm installation"),
        t("A app abre como programa nativo", "The app opens as a native program"),
      ],
    },
    {
      title: t("Desktop — Firefox", "Desktop — Firefox"),
      icon: <Globe className="h-5 w-5 text-accent" />,
      steps: [
        t("O Firefox não suporta instalação PWA nativamente", "Firefox doesn't natively support PWA installation"),
        t("Instala a extensão 'PWA for Firefox' (progressive-web-apps)", "Install the 'PWA for Firefox' extension (progressive-web-apps)"),
        t("Após instalar a extensão, clica no ícone e seleciona 'Instalar'", "After installing the extension, click the icon and select 'Install'"),
      ],
    },
    {
      title: t("Desktop — Brave", "Desktop — Brave"),
      icon: <Shield className="h-5 w-5 text-accent" />,
      steps: [
        t("Clica no ícone de instalação na barra de endereço", "Click the install icon in the address bar"),
        t("Ou vai a Menu → 'Instalar CyberStart Student…'", "Or go to Menu → 'Install CyberStart Student…'"),
        t("Confirma a instalação", "Confirm installation"),
      ],
    },
  ];

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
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
        <div className="text-center mb-8">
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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {browsers.map((b) => (
            <div key={b.title} className="rounded-xl border border-border/50 bg-card p-5">
              <div className="flex items-center gap-2 mb-3">
                {b.icon}
                <h3 className="font-semibold text-foreground text-sm">{b.title}</h3>
              </div>
              <ol className="text-sm text-muted-foreground space-y-1.5 list-decimal list-inside">
                {b.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>
          ))}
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
