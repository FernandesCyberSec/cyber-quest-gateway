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
    if (window.matchMedia("(display-mode: standalone)").matches) setIsInstalled(true);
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
        t("Abre a app no Google Chrome no teu telemóvel Android", "Open the app in Google Chrome on your Android phone"),
        t("Toca no menu ⋮ (três pontos verticais) no canto superior direito", "Tap the ⋮ menu (three vertical dots) in the top right corner"),
        t("Seleciona 'Instalar app' ou 'Adicionar ao ecrã principal'", "Select 'Install app' or 'Add to Home screen'"),
        t("Confirma tocando em 'Instalar' na janela que aparece", "Confirm by tapping 'Install' in the popup"),
        t("A app aparece no ecrã principal como uma app nativa", "The app appears on the home screen as a native app"),
      ],
    },
    {
      title: "Android / Firefox",
      icon: <Globe className="h-5 w-5 text-accent" />,
      steps: [
        t("Abre a app no Firefox para Android", "Open the app in Firefox for Android"),
        t("Toca no menu ⋮ (três pontos) no canto inferior ou superior direito", "Tap the ⋮ menu (three dots) in the bottom or top right corner"),
        t("Seleciona 'Instalar' no menu que aparece", "Select 'Install' from the menu"),
        t("Se não vires 'Instalar', seleciona 'Adicionar ao ecrã principal'", "If you don't see 'Install', select 'Add to Home screen'"),
        t("Confirma a instalação e a app fica disponível no launcher", "Confirm installation and the app becomes available in the launcher"),
      ],
    },
    {
      title: "Android / Brave",
      icon: <Shield className="h-5 w-5 text-accent" />,
      steps: [
        t("Abre a app no Brave Browser para Android", "Open the app in Brave Browser for Android"),
        t("Toca no menu ⋮ (três pontos) no canto inferior direito", "Tap the ⋮ menu (three dots) in the bottom right corner"),
        t("Seleciona 'Instalar app' no menu", "Select 'Install app' from the menu"),
        t("Confirma a instalação na janela de diálogo", "Confirm installation in the dialog window"),
        t("A app aparece no ecrã principal com ícone próprio", "The app appears on the home screen with its own icon"),
      ],
    },
    {
      title: "iPhone / iPad (Safari)",
      icon: <Smartphone className="h-5 w-5 text-accent" />,
      steps: [
        t("Abre a app no Safari (obrigatório no iOS)", "Open the app in Safari (required on iOS)"),
        t("Toca no botão de partilha ↑ (quadrado com seta) na barra inferior", "Tap the share button ↑ (square with arrow) in the bottom bar"),
        t("Desliza para baixo e seleciona 'Adicionar ao Ecrã principal'", "Scroll down and select 'Add to Home Screen'"),
        t("Podes editar o nome da app antes de confirmar", "You can edit the app name before confirming"),
        t("Toca em 'Adicionar' no canto superior direito", "Tap 'Add' in the top right corner"),
        t("A app abre em modo ecrã completo sem barras do Safari", "The app opens in full screen mode without Safari bars"),
      ],
    },
    {
      title: t("Desktop — Chrome / Edge", "Desktop — Chrome / Edge"),
      icon: <Monitor className="h-5 w-5 text-accent" />,
      steps: [
        t("Abre a app no Google Chrome ou Microsoft Edge no computador", "Open the app in Google Chrome or Microsoft Edge on your computer"),
        t("Procura o ícone de instalação (⊕) na barra de endereço à direita", "Look for the install icon (⊕) in the address bar on the right"),
        t("Clica no ícone e seleciona 'Instalar'", "Click the icon and select 'Install'"),
        t("Em alternativa: Menu ⋮ → 'Instalar CyberStart Student…'", "Alternatively: Menu ⋮ → 'Install CyberStart Student…'"),
        t("A app abre numa janela dedicada como um programa nativo", "The app opens in a dedicated window like a native program"),
        t("Podes criar atalho no ambiente de trabalho durante a instalação", "You can create a desktop shortcut during installation"),
      ],
    },
    {
      title: t("Desktop — Firefox", "Desktop — Firefox"),
      icon: <Globe className="h-5 w-5 text-accent" />,
      steps: [
        t("O Firefox não suporta instalação PWA nativamente no desktop", "Firefox doesn't natively support PWA installation on desktop"),
        t("Opção 1: Instala a extensão 'Progressive Web Apps for Firefox'", "Option 1: Install the 'Progressive Web Apps for Firefox' extension"),
        t("Após instalar a extensão, aparece um ícone na barra de ferramentas", "After installing the extension, an icon appears in the toolbar"),
        t("Clica no ícone da extensão e seleciona 'Instalar site atual como app'", "Click the extension icon and select 'Install current site as app'"),
        t("Opção 2: Usa o Chrome ou Edge para instalar e depois usa normalmente", "Option 2: Use Chrome or Edge to install and then use normally"),
      ],
    },
    {
      title: t("Desktop — Brave", "Desktop — Brave"),
      icon: <Shield className="h-5 w-5 text-accent" />,
      steps: [
        t("Abre a app no Brave Browser no computador", "Open the app in Brave Browser on your computer"),
        t("Procura o ícone de instalação (⊕) na barra de endereço", "Look for the install icon (⊕) in the address bar"),
        t("Clica no ícone e confirma 'Instalar'", "Click the icon and confirm 'Install'"),
        t("Em alternativa: Menu → 'Mais ferramentas' → 'Instalar CyberStart Student…'", "Alternatively: Menu → 'More tools' → 'Install CyberStart Student…'"),
        t("A app instala-se como programa independente com janela própria", "The app installs as an independent program with its own window"),
      ],
    },
  ];

  return (
    <div className="max-w-3xl mx-auto">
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
            <div key={b.title} className="rounded-xl border border-border/50 bg-card p-5 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                {b.icon}
                <h3 className="font-semibold text-foreground text-sm">{b.title}</h3>
              </div>
              <ol className="text-sm text-muted-foreground space-y-1.5 list-decimal list-inside flex-1">
                {b.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              {deferredPrompt && (
                <button
                  onClick={handleInstall}
                  className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:brightness-110 transition-all w-full"
                >
                  <Download className="h-4 w-4" />
                  {t("Instalar Automaticamente", "Install Automatically")}
                </button>
              )}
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
