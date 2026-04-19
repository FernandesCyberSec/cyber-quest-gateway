import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Loader2, ShieldCheck, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useLang } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/shared/hooks/useAuth";

const credsSchema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(8).max(72),
});

const signupSchema = credsSchema.extend({
  displayName: z.string().trim().min(1).max(80),
});

export default function AuthPage() {
  const { t } = useLang();
  const { toast } = useToast();
  const nav = useNavigate();
  const { user, loading } = useAuth();
  const [busy, setBusy] = useState(false);

  // If already signed in, send them to the home page.
  useEffect(() => {
    if (!loading && user) nav("/", { replace: true });
  }, [user, loading, nav]);

  async function onLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = credsSchema.safeParse({
      email: fd.get("email"),
      password: fd.get("password"),
    });
    if (!parsed.success) {
      toast({ title: t("Dados inválidos", "Invalid input"), description: parsed.error.issues[0].message, variant: "destructive" });
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword(parsed.data);
    setBusy(false);
    if (error) {
      toast({ title: t("Erro de login", "Login error"), description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: t("Sessão iniciada", "Signed in") });
    nav("/", { replace: true });
  }

  async function onSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = signupSchema.safeParse({
      email: fd.get("email"),
      password: fd.get("password"),
      displayName: fd.get("displayName"),
    });
    if (!parsed.success) {
      toast({ title: t("Dados inválidos", "Invalid input"), description: parsed.error.issues[0].message, variant: "destructive" });
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
        data: { display_name: parsed.data.displayName },
      },
    });
    setBusy(false);
    if (error) {
      toast({ title: t("Erro de registo", "Signup error"), description: error.message, variant: "destructive" });
      return;
    }
    toast({
      title: t("Conta criada", "Account created"),
      description: t("Verifica o teu email para confirmar a conta.", "Check your email to confirm your account."),
    });
  }

  return (
    <div className="max-w-md mx-auto py-10">
      <Card className="border-primary/20">
        <CardHeader className="text-center">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center ring-2 ring-primary/30 mb-2">
            <ShieldCheck className="h-6 w-6 text-primary" />
          </div>
          <CardTitle>{t("Acesso à conta", "Account access")}</CardTitle>
          <CardDescription>
            {t(
              "Entra ou cria uma conta para guardar rascunhos de relatórios na cloud.",
              "Sign in or create an account to save report drafts in the cloud.",
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login"><LogIn className="h-4 w-4 mr-1.5" />{t("Entrar", "Sign in")}</TabsTrigger>
              <TabsTrigger value="signup"><UserPlus className="h-4 w-4 mr-1.5" />{t("Registar", "Sign up")}</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={onLogin} className="space-y-3 mt-2">
                <div className="space-y-1">
                  <Label htmlFor="login-email">Email</Label>
                  <Input id="login-email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="login-password">{t("Palavra-passe", "Password")}</Label>
                  <Input id="login-password" name="password" type="password" autoComplete="current-password" required minLength={8} />
                </div>
                <Button type="submit" className="w-full" disabled={busy}>
                  {busy ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <LogIn className="h-4 w-4 mr-2" />}
                  {t("Entrar", "Sign in")}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form onSubmit={onSignup} className="space-y-3 mt-2">
                <div className="space-y-1">
                  <Label htmlFor="signup-name">{t("Nome a apresentar", "Display name")}</Label>
                  <Input id="signup-name" name="displayName" required maxLength={80} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input id="signup-email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="signup-password">{t("Palavra-passe (mín. 8)", "Password (min. 8)")}</Label>
                  <Input id="signup-password" name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
                </div>
                <Button type="submit" className="w-full" disabled={busy}>
                  {busy ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <UserPlus className="h-4 w-4 mr-2" />}
                  {t("Criar conta", "Create account")}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <p className="mt-4 text-[11px] text-muted-foreground text-center">
            {t("Ao continuar aceitas o uso educativo do CyberStart Student.", "By continuing you accept the educational use of CyberStart Student.")}{" "}
            <Link to="/" className="underline hover:text-foreground">{t("Voltar ao início", "Back to home")}</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
