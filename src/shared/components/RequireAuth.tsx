import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Loader2, ShieldOff } from "lucide-react";
import { useAuth } from "@/shared/hooks/useAuth";
import { useLang } from "@/contexts/LanguageContext";

interface Props {
  children: ReactNode;
  /** When true, requires the user to also have the `admin` role. */
  requireAdmin?: boolean;
}

/**
 * Route guard. Redirects unauthenticated users to /auth and shows a friendly
 * "forbidden" panel for non-admins. Owner/developer-only access must be
 * implemented via a server-side role in `user_roles` (enforced by RLS),
 * never via a hardcoded client-side email check.
 */
export function RequireAuth({ children, requireAdmin = false }: Props) {
  const { user, isAdmin, loading } = useAuth();
  const { t } = useLang();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]" role="status">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
  }

  if (requireAdmin && !isAdmin) {
    return (
      <div className="max-w-lg mx-auto py-12 text-center space-y-3">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-destructive/10 ring-2 ring-destructive/30 flex items-center justify-center">
          <ShieldOff className="h-7 w-7 text-destructive" />
        </div>
        <h1 className="text-xl font-semibold">{t("Acesso restrito", "Access restricted")}</h1>
        <p className="text-sm text-muted-foreground">
          {t(
            "Esta área é exclusiva para administradores. Contacta o autor do projecto se precisares de acesso.",
            "This area is admin-only. Contact the project author if you need access.",
          )}
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
