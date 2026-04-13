import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema, type ResetPasswordFormData } from "@/shared/lib/schemas";
import { useAuth } from "@/hooks/useAuth";
import { useLang } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { Shield, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const { t } = useLang();
  const { resetPassword } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    setSubmitting(true);
    const { error } = await resetPassword(data.email);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success(t(
        "Email enviado! Verifica a tua caixa de entrada.",
        "Email sent! Check your inbox."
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
        <h1 className="text-2xl font-bold text-foreground">{t("Recuperar Password", "Reset Password")}</h1>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl><Input type="email" placeholder="email@exemplo.com" autoComplete="email" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              {t("Enviar Link", "Send Link")}
            </Button>
          </form>
        </Form>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          <Link to="/login" className="text-primary hover:underline">
            {t("Voltar ao login", "Back to sign in")}
          </Link>
        </p>
      </div>
    </div>
  );
}
