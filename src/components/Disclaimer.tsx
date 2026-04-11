import { useLang } from "@/contexts/LanguageContext";
import { Shield, X } from "lucide-react";
import { useState } from "react";

export function Disclaimer() {
  const { t } = useLang();
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-xs animate-fade-in">
      <div className="relative flex items-start gap-2.5 rounded-xl border border-border/50 glass px-4 py-3 text-xs text-muted-foreground shadow-lg shadow-black/20">
        <Shield className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
        <p className="leading-relaxed pr-4">
          {t(
            "Conteúdo exclusivamente para fins educativos. Em conformidade com os direitos de autor e legislação em vigor.",
            "Content for educational purposes only. In compliance with copyright law and current legislation."
          )}
        </p>
        <button
          onClick={() => setVisible(false)}
          className="absolute top-2 right-2 text-muted-foreground/50 hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
