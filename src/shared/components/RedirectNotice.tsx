import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

interface RedirectNoticeProps {
  to: string;
  centerPt: string;
  centerEn: string;
}

/**
 * Lightweight redirect component. Replaces duplicated tools that were moved
 * from the Portfolio (SecOps Center) to dedicated GRC/OSINT centers.
 * Uses replace navigation so the back button works as expected.
 */
export default function RedirectNotice({ to, centerPt, centerEn }: RedirectNoticeProps) {
  const { t } = useLang();

  useEffect(() => {
    document.title = t(`A redirecionar para ${centerPt}…`, `Redirecting to ${centerEn}…`);
  }, [t, centerPt, centerEn]);

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center gap-3 py-16 text-center"
      >
        <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
        <p className="text-sm text-muted-foreground">
          {t(`Esta ferramenta foi movida para o ${centerPt}.`,
             `This tool has moved to the ${centerEn}.`)}
        </p>
      </div>
      <Navigate to={to} replace />
    </>
  );
}
