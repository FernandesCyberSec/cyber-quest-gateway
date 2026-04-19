import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useLang } from "@/contexts/LanguageContext";
import { getPublicProfileBySlug, listPublicByUser, type CareerProfile } from "@/shared/lib/career";
import { Loader2, Github, Linkedin, Mail, MapPin } from "lucide-react";

/**
 * Public (recruiter) view of a career portfolio.
 * Reads only items marked as public, via RLS policies.
 */
export default function CareerPublicPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLang();
  const [profile, setProfile] = useState<CareerProfile | null>(null);
  const [certs, setCerts] = useState<{ name: string; issuer: string | null }[]>([]);
  const [projects, setProjects] = useState<{ id: string; title: string; description: string | null; demo_url: string | null; repo_url: string | null }[]>([]);
  const [skills, setSkills] = useState<{ name: string; category: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    void (async () => {
      const { data } = await getPublicProfileBySlug(slug);
      if (!data) { setNotFound(true); setLoading(false); return; }
      setProfile(data);
      document.title = `${data.full_name ?? "Portfolio"} — Cybersecurity`;
      const [c, p, s] = await Promise.all([
        listPublicByUser("career_certifications", data.user_id),
        listPublicByUser("career_projects", data.user_id),
        listPublicByUser("career_skills", data.user_id),
      ]);
      const cRows = (c.data ?? []) as Array<{ name: string; issuer: string | null }>;
      const pRows = (p.data ?? []) as Array<{ id: string; title: string; description: string | null; demo_url: string | null; repo_url: string | null }>;
      const sRows = (s.data ?? []) as Array<{ name: string; category: string }>;
      setCerts(cRows.map((r) => ({ name: r.name, issuer: r.issuer })));
      setProjects(pRows.map((r) => ({ id: r.id, title: r.title, description: r.description, demo_url: r.demo_url, repo_url: r.repo_url })));
      setSkills(sRows.map((r) => ({ name: r.name, category: r.category })));
      setLoading(false);
    })();
  }, [slug]);

  if (loading) return <div className="flex items-center justify-center min-h-[40vh]"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (notFound || !profile) return <div className="max-w-md mx-auto py-10 text-center text-muted-foreground">{t("Portfolio não encontrado.", "Portfolio not found.")}</div>;

  return (
    <article className="max-w-3xl mx-auto py-6 space-y-6" style={{ minHeight: 480 }}>
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{profile.full_name ?? "—"}</h1>
        {profile.title && <p className="text-lg text-muted-foreground">{profile.title}</p>}
        {profile.bio && <p className="text-sm">{profile.bio}</p>}
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          {profile.location && <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{profile.location}</span>}
          {profile.email && <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1 hover:text-primary"><Mail className="h-4 w-4" />{profile.email}</a>}
          {profile.linkedin_url && <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-primary"><Linkedin className="h-4 w-4" />LinkedIn</a>}
          {profile.github_url && <a href={profile.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-primary"><Github className="h-4 w-4" />GitHub</a>}
        </div>
      </header>

      {certs.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-2">{t("Certificações", "Certifications")}</h2>
          <ul className="flex flex-wrap gap-2">
            {certs.map((c, i) => (
              <li key={i} className="text-xs px-2.5 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary">
                {c.name}{c.issuer ? ` · ${c.issuer}` : ""}
              </li>
            ))}
          </ul>
        </section>
      )}

      {projects.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-2">{t("Projetos", "Projects")}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {projects.slice(0, 6).map((p) => (
              <article key={p.id} className="rounded-lg border border-border/60 p-3">
                <h3 className="font-medium">{p.title}</h3>
                {p.description && <p className="text-sm text-muted-foreground mt-1">{p.description}</p>}
                <div className="flex gap-3 mt-2 text-xs">
                  {p.demo_url && <a href={p.demo_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Demo</a>}
                  {p.repo_url && <a href={p.repo_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Repo</a>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-2">{t("Skills", "Skills")}</h2>
          <ul className="flex flex-wrap gap-2">
            {skills.map((s, i) => (
              <li key={i} className="text-xs px-2 py-1 rounded border border-border/60">{s.name}</li>
            ))}
          </ul>
        </section>
      )}

      <footer className="text-[11px] text-muted-foreground italic pt-6 border-t border-border/40">
        {t(
          "Vista pública do CyberStart. Apenas itens marcados como públicos pelo titular. Dados tratados conforme RGPD.",
          "CyberStart public view. Only items marked as public by the owner. Data processed under GDPR.",
        )}
      </footer>
    </article>
  );
}
