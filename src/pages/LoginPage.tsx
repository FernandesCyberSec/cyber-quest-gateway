import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData } from "@/shared/lib/schemas";
import { useAuth } from "@/hooks/useAuth";
import { useLang } from "@/contexts/LanguageContext";
import { Link, Navigate } from "react-router-dom";
import { Shield, Loader2, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

export default function LoginPage() {
  const { t } = useLang();
  const { signIn, session, loading: authLoading } = useAuth();
  const [attempts, setAttempts] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  if (authLoading) return null;
  if (session) return <Navigate to="/" replace />;

  const onSubmit = async (data: LoginFormData) => {
    if (blocked) return;
    setSubmitting(true);
    setError(null);

    const { error: authError } = await signIn(data.email, data.password);

    if (authError) {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setError(t("Email ou password incorretos.", "Invalid email or password."));

      if (newAttempts >= MAX_ATTEMPTS) {
        setBlocked(true);
        setTimeout(() => {
          setBlocked(false);
          setAttempts(0);
        }, LOCKOUT_MS);
      }
    }

    setSubmitting(false);
  };

  return (
    <div className="max-w-md mx-auto mt-16 animate-fade-in">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary/10 mb-4">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">{t("Iniciar Sessão", "Sign In")}</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {t("Acede à tua conta CyberStart", "Access your CyberStart account")}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        {blocked && (
          <div className="flex items-center gap-2 rounded-lg bg-destructive/10 border border-destructive/20 p-3 mb-4 text-sm text-destructive">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {t("Demasiadas tentativas. Tenta novamente em 15 minutos.", "Too many attempts. Try again in 15 minutes.")}
          </div>
        )}

        {error && !blocked && (
          <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 mb-4 text-sm text-destructive">
            {error}
          </div>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="email@exemplo.com" autoComplete="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" autoComplete="current-password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={submitting || blocked}>
              {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              {t("Entrar", "Sign In")}
            </Button>
          </form>
        </Form>

        <div className="mt-4 text-center text-sm space-y-2">
          <Link to="/forgot-password" className="text-primary hover:underline block">
            {t("Esqueci a password", "Forgot password")}
          </Link>
          <p className="text-muted-foreground">
            {t("Não tens conta?", "Don't have an account?")}{" "}
            <Link to="/register" className="text-primary hover:underline">
              {t("Criar conta", "Sign up")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
