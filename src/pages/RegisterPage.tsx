import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterFormData } from "@/shared/lib/schemas";
import { useAuth } from "@/hooks/useAuth";
import { useLang } from "@/contexts/LanguageContext";
import { Link, Navigate } from "react-router-dom";
import { Shield, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { toast } from "sonner";

export default function RegisterPage() {
  const { t } = useLang();
  const { signUp, session, loading: authLoading } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  if (authLoading) return null;
  if (session) return <Navigate to="/" replace />;

  const onSubmit = async (data: RegisterFormData) => {
    setSubmitting(true);
    const { error } = await signUp(data.email, data.password, data.name);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success(t(
        "Conta criada! Verifica o teu email para confirmar.",
        "Account created! Check your email to confirm."
      ));
    }
    setSubmitting(false);
  };

  return (
    <div className="max-w-md mx-auto mt-16 animate-fade-in">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary/10 mb-4">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">{t("Criar Conta", "Create Account")}</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {t("Junta-te ao CyberStart Student", "Join CyberStart Student")}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Nome", "Name")}</FormLabel>
                <FormControl><Input placeholder={t("O teu nome", "Your name")} autoComplete="name" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl><Input type="email" placeholder="email@exemplo.com" autoComplete="email" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={form.control} name="password" render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl><Input type="password" placeholder="••••••••" autoComplete="new-password" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={form.control} name="confirmPassword" render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Confirmar Password", "Confirm Password")}</FormLabel>
                <FormControl><Input type="password" placeholder="••••••••" autoComplete="new-password" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              {t("Criar Conta", "Create Account")}
            </Button>
          </form>
        </Form>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          {t("Já tens conta?", "Already have an account?")}{" "}
          <Link to="/login" className="text-primary hover:underline">
            {t("Iniciar sessão", "Sign in")}
          </Link>
        </p>
      </div>
    </div>
  );
}
