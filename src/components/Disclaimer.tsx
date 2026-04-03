import { useLang } from "@/contexts/LanguageContext";
import { Shield } from "lucide-react";

export function Disclaimer() {
  const { t } = useLang();
  return (
    <div className="fixed top-3 right-3 z-50 max-w-xs">
      <div className="flex items-start gap-2 rounded-md border border-border bg-card/95 backdrop-blur-sm px-3 py-2 text-xs text-muted-foreground">
        <Shield className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
        <p>
          {t(
            "Conteúdo exclusivamente para fins educativos. Em conformidade com os direitos de autor e legislação em vigor.",
            "Content for educational purposes only. In compliance with copyright law and current legislation."
          )}
        </p>
      </div>
    </div>
  );
}
