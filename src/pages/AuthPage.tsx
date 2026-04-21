import { useEffect, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/shared/hooks/useAuth";
import { useLang } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

const emailSchema = z.string().trim().email().max(254);
const passwordSchema = z.string().min(8).max(72);

/**
 * Login / Sign-up page used to gate the Career Manager.
 * Public reports remain accessible without authentication.
 */
export default function AuthPage() {
  const { user, loading } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const { t } = useLang();

  const from = (loc.state as { from?: string } | null)?.from ?? "/carreira";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) nav(from, { replace: true });
  }, [user, loading, from, nav]);

  async function onSubmit(mode: "signin" | "signup") {
    const eR = emailSchema.safeParse(email);
    const pR = passwordSchema.safeParse(password);
    if (!eR.success) return toast.error(t("Email inválido", "Invalid email"));
    if (!pR.success) return toast.error(t("Password mínima de 8 caracteres", "Password must be at least 8 characters"));

    setSubmitting(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email: eR.data, password: pR.data });
        if (error) {
          // Friendlier error mapping
          const msg = error.message.toLowerCase();
          if (msg.includes("invalid login")) {
            throw new Error(t("Email ou password incorretos. Se ainda não tens conta, cria uma no separador 'Criar conta'.",
              "Invalid email or password. If you don't have an account yet, create one in the 'Sign up' tab."));
          }
          if (msg.includes("email not confirmed")) {
            throw new Error(t("Confirma o teu email antes de entrar.", "Please confirm your email before signing in."));
          }
          throw error;
        }
        toast.success(t("Sessão iniciada", "Signed in"));
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: eR.data,
          password: pR.data,
          options: { emailRedirectTo: `${window.location.origin}/carreira` },
        });
        if (error) {
          const msg = error.message.toLowerCase();
          if (msg.includes("already registered") || msg.includes("user already")) {
            throw new Error(t("Este email já tem conta. Vai a 'Entrar'.", "This email is already registered. Go to 'Sign in'."));
          }
          if (msg.includes("pwned") || msg.includes("compromised")) {
            throw new Error(t("Esta password já apareceu em fugas de dados conhecidas. Escolhe outra.",
              "This password has appeared in known data breaches. Please choose another."));
          }
          throw error;
        }
        if (data.session) {
          toast.success(t("Conta criada — bem-vindo!", "Account created — welcome!"));
        } else {
          toast.success(t("Conta criada. Inicia sessão.", "Account created. Please sign in."));
        }
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-10" style={{ minHeight: 480 }}>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <CardTitle className="text-xl">{t("Acesso ao Career Manager", "Career Manager access")}</CardTitle>
          </div>
          <CardDescription>
            {t(
              "O Career Manager guarda dados pessoais com proteção por utilizador. Os relatórios continuam acessíveis sem login em ",
              "The Career Manager stores personal data with per-user protection. Reports remain accessible without login at ",
            )}
            <Link to="/reports" className="text-primary underline">/reports</Link>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="signin">{t("Entrar", "Sign in")}</TabsTrigger>
              <TabsTrigger value="signup">{t("Criar conta", "Sign up")}</TabsTrigger>
            </TabsList>
            {(["signin", "signup"] as const).map((mode) => (
              <TabsContent key={mode} value={mode} className="space-y-3 pt-4">
                <div className="space-y-1.5">
                  <Label htmlFor={`email-${mode}`}>Email</Label>
                  <Input id={`email-${mode}`} type="email" autoComplete="email" value={email}
                    onChange={(e) => setEmail(e.target.value)} disabled={submitting} maxLength={254} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor={`pw-${mode}`}>{t("Password", "Password")}</Label>
                  <Input id={`pw-${mode}`} type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"}
                    value={password} onChange={(e) => setPassword(e.target.value)} disabled={submitting} maxLength={72} />
                </div>
                <Button onClick={() => onSubmit(mode)} disabled={submitting} className="w-full">
                  {submitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  {mode === "signin" ? t("Entrar", "Sign in") : t("Criar conta", "Sign up")}
                </Button>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
