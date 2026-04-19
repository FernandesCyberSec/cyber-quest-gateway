import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { z } from "zod";
import { useAuth } from "@/shared/hooks/useAuth";
import { useLang } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { getMyProfile, upsertMyProfile, type CareerProfile } from "@/shared/lib/career";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Loader2, ExternalLink, LogOut, Save, User2 } from "lucide-react";
import { toast } from "sonner";

const profileSchema = z.object({
  full_name: z.string().trim().max(120).optional().or(z.literal("")),
  title: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email().max(254).optional().or(z.literal("")),
  linkedin_url: z.string().trim().url().max(300).optional().or(z.literal("")),
  github_url: z.string().trim().url().max(300).optional().or(z.literal("")),
  location: z.string().trim().max(120).optional().or(z.literal("")),
  bio: z.string().trim().max(280).optional().or(z.literal("")),
  years_experience: z.coerce.number().int().min(0).max(60),
  available_internship: z.boolean(),
  available_junior: z.boolean(),
  available_freelance: z.boolean(),
  is_public: z.boolean(),
  public_slug: z.string().trim().toLowerCase().regex(/^[a-z0-9-]{3,40}$/u, "slug").optional().or(z.literal("")),
});

export default function CareerManagerPage() {
  const { user } = useAuth();
  const { t } = useLang();
  const [profile, setProfile] = useState<CareerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    void (async () => {
      const { data } = await getMyProfile(user.id);
      setProfile(data ?? null);
      setLoading(false);
    })();
  }, [user]);

  if (!user) return null;
  if (loading) {
    return <div className="flex items-center justify-center min-h-[40vh]"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  async function onSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = profileSchema.safeParse({
      ...raw,
      available_internship: fd.get("available_internship") === "on",
      available_junior: fd.get("available_junior") === "on",
      available_freelance: fd.get("available_freelance") === "on",
      is_public: fd.get("is_public") === "on",
    });
    if (!parsed.success) {
      toast.error(t("Verifica os campos do formulário", "Check the form fields"));
      return;
    }
    setSaving(true);
    const patch = Object.fromEntries(
      Object.entries(parsed.data).map(([k, v]) => [k, v === "" ? null : v]),
    ) as Partial<CareerProfile>;
    const { data, error } = await upsertMyProfile(user.id, patch);
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    setProfile(data);
    toast.success(t("Perfil guardado", "Profile saved"));
  }

  async function onSignOut() {
    await supabase.auth.signOut();
    toast.success(t("Sessão terminada", "Signed out"));
  }

  const p = profile;

  return (
    <div className="max-w-4xl mx-auto space-y-4" style={{ minHeight: 480 }}>
      <Helmet>
        <title>Career Manager — CyberStart</title>
        <meta name="description" content="Gestão do percurso em cibersegurança: perfil, plataformas, certificações, projetos e skills." />
      </Helmet>

      <header className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold inline-flex items-center gap-2"><User2 className="h-6 w-6 text-primary" /> Career Manager</h1>
          <p className="text-sm text-muted-foreground">{t("Gestão do meu percurso em Cibersegurança", "Managing my cybersecurity journey")}</p>
        </div>
        <div className="flex items-center gap-2">
          {p?.is_public && p.public_slug && (
            <Button variant="outline" size="sm" asChild>
              <Link to={`/carreira/publico/${p.public_slug}`} target="_blank" rel="noopener">
                <ExternalLink className="h-4 w-4 mr-1.5" />{t("Ver como recrutador", "View as recruiter")}
              </Link>
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onSignOut}><LogOut className="h-4 w-4 mr-1.5" />{t("Sair", "Sign out")}</Button>
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{t("Perfil profissional", "Professional profile")}</CardTitle>
          <CardDescription>
            {t(
              "Os teus dados ficam protegidos por proteção a nível da linha — só tu podes editar. A vista pública partilha apenas itens marcados como públicos.",
              "Your data is protected by row-level security — only you can edit. The public view only shares items marked as public.",
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSave} className="grid gap-3 sm:grid-cols-2">
            <Field name="full_name" label={t("Nome completo", "Full name")} defaultValue={p?.full_name ?? ""} />
            <Field name="title" label={t("Título profissional", "Title")} defaultValue={p?.title ?? "Estudante de Cibersegurança"} />
            <Field name="email" label="Email" type="email" defaultValue={p?.email ?? ""} />
            <Field name="location" label={t("Localização", "Location")} defaultValue={p?.location ?? "Portugal 🇵🇹"} />
            <Field name="linkedin_url" label="LinkedIn URL" type="url" defaultValue={p?.linkedin_url ?? ""} />
            <Field name="github_url" label="GitHub URL" type="url" defaultValue={p?.github_url ?? ""} />
            <Field name="years_experience" label={t("Anos de experiência", "Years of experience")} type="number" defaultValue={String(p?.years_experience ?? 0)} />
            <Field name="public_slug" label={t("Slug público (a-z, 0-9, -)", "Public slug (a-z, 0-9, -)")} defaultValue={p?.public_slug ?? ""} />
            <div className="sm:col-span-2 space-y-1.5">
              <Label htmlFor="bio">{t("Bio curta (máx 280)", "Short bio (max 280)")}</Label>
              <Textarea id="bio" name="bio" defaultValue={p?.bio ?? ""} maxLength={280} />
            </div>
            <Toggle name="available_internship" label={t("Disponível: Estágio", "Available: Internship")} defaultChecked={!!p?.available_internship} />
            <Toggle name="available_junior" label={t("Disponível: Júnior", "Available: Junior")} defaultChecked={!!p?.available_junior} />
            <Toggle name="available_freelance" label={t("Disponível: Freelance", "Available: Freelance")} defaultChecked={!!p?.available_freelance} />
            <Toggle name="is_public" label={t("Tornar perfil público (vista do recrutador)", "Make profile public (recruiter view)")} defaultChecked={!!p?.is_public} />
            <div className="sm:col-span-2">
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                {t("Guardar perfil", "Save profile")}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("Próximos módulos", "Next modules")}</CardTitle>
          <CardDescription>
            {t(
              "Plataformas (TryHackMe/HTB), certificações, projetos, formação, experiência e skills serão geridos a partir desta página em breve. Os dados já estão protegidos por proteção a nível da linha no backend.",
              "Platforms (TryHackMe/HTB), certifications, projects, education, experience and skills will be manageable here soon. The data store is already secured with row-level security in the backend.",
            )}
          </CardDescription>
        </CardHeader>
      </Card>

      <p className="text-[11px] text-muted-foreground italic">
        {t(
          "Aviso: dados pessoais são tratados em conformidade com o RGPD. Apenas os campos marcados como públicos ficam visíveis na vista do recrutador. Podes apagar a tua conta a qualquer momento.",
          "Notice: personal data is processed in compliance with GDPR. Only items marked as public appear in the recruiter view. You can delete your account at any time.",
        )}
      </p>
    </div>
  );
}

function Field({ name, label, type = "text", defaultValue }: { name: string; label: string; type?: string; defaultValue?: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} defaultValue={defaultValue} maxLength={300} />
    </div>
  );
}
function Toggle({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-md border border-border/60 px-3 py-2">
      <span className="text-sm">{label}</span>
      <Switch name={name} defaultChecked={defaultChecked} />
    </label>
  );
}
