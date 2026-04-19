-- Enums
CREATE TYPE public.career_platform_kind AS ENUM ('tryhackme','hackthebox','letsdefend','blueteamlabs','other');
CREATE TYPE public.career_achievement_category AS ENUM ('pentest','osint','forensics','blueteam','grc','web','crypto','other');
CREATE TYPE public.career_difficulty AS ENUM ('easy','medium','hard','insane');
CREATE TYPE public.career_cert_status AS ENUM ('planned','studying','completed');
CREATE TYPE public.career_project_status AS ENUM ('in_progress','completed');
CREATE TYPE public.career_project_category AS ENUM ('secops','grc','osint','forensics','pentest','blueteam','dev','other');
CREATE TYPE public.career_education_status AS ENUM ('ongoing','completed');
CREATE TYPE public.career_experience_kind AS ENUM ('employment','internship','volunteer','freelance');
CREATE TYPE public.career_skill_category AS ENUM ('technical','framework','tool','soft','language');
CREATE TYPE public.career_skill_level AS ENUM ('beginner','basic','intermediate','advanced','expert');

-- Profile
CREATE TABLE public.career_profile (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  full_name TEXT,
  title TEXT,
  email TEXT,
  linkedin_url TEXT,
  github_url TEXT,
  location TEXT,
  bio TEXT CHECK (char_length(bio) <= 280),
  years_experience INTEGER NOT NULL DEFAULT 0,
  available_internship BOOLEAN NOT NULL DEFAULT false,
  available_junior BOOLEAN NOT NULL DEFAULT false,
  available_freelance BOOLEAN NOT NULL DEFAULT false,
  is_public BOOLEAN NOT NULL DEFAULT false,
  public_slug TEXT UNIQUE,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.career_profile ENABLE ROW LEVEL SECURITY;
CREATE POLICY "owner select profile" ON public.career_profile FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "public select profile" ON public.career_profile FOR SELECT TO anon, authenticated USING (is_public = true);
CREATE POLICY "owner insert profile" ON public.career_profile FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "owner update profile" ON public.career_profile FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "owner delete profile" ON public.career_profile FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE TRIGGER trg_career_profile_updated BEFORE UPDATE ON public.career_profile FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Platforms
CREATE TABLE public.career_platforms (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  kind public.career_platform_kind NOT NULL,
  username TEXT,
  rank TEXT,
  score INTEGER,
  rooms_completed INTEGER NOT NULL DEFAULT 0,
  badge TEXT,
  start_date DATE,
  profile_url TEXT,
  is_public BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.career_platforms ENABLE ROW LEVEL SECURITY;
CREATE POLICY "owner all platforms" ON public.career_platforms FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "public read platforms" ON public.career_platforms FOR SELECT TO anon, authenticated USING (is_public = true);
CREATE INDEX idx_career_platforms_user ON public.career_platforms(user_id);
CREATE TRIGGER trg_career_platforms_updated BEFORE UPDATE ON public.career_platforms FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Achievements
CREATE TABLE public.career_achievements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  platform_id UUID REFERENCES public.career_platforms(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  category public.career_achievement_category NOT NULL DEFAULT 'other',
  difficulty public.career_difficulty NOT NULL DEFAULT 'easy',
  completed_at DATE,
  notes TEXT,
  is_public BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.career_achievements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "owner all achievements" ON public.career_achievements FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "public read achievements" ON public.career_achievements FOR SELECT TO anon, authenticated USING (is_public = true);
CREATE INDEX idx_career_achievements_user ON public.career_achievements(user_id);
CREATE TRIGGER trg_career_achievements_updated BEFORE UPDATE ON public.career_achievements FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Certifications
CREATE TABLE public.career_certifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  issuer TEXT,
  status public.career_cert_status NOT NULL DEFAULT 'planned',
  completed_at DATE,
  badge_url TEXT,
  validity_years INTEGER,
  cpe_credits INTEGER,
  is_public BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.career_certifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "owner all certs" ON public.career_certifications FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "public read certs" ON public.career_certifications FOR SELECT TO anon, authenticated USING (is_public = true);
CREATE INDEX idx_career_certs_user ON public.career_certifications(user_id);
CREATE TRIGGER trg_career_certs_updated BEFORE UPDATE ON public.career_certifications FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Projects
CREATE TABLE public.career_projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category public.career_project_category NOT NULL DEFAULT 'secops',
  tools TEXT[] NOT NULL DEFAULT '{}',
  repo_url TEXT,
  demo_url TEXT,
  status public.career_project_status NOT NULL DEFAULT 'in_progress',
  project_date DATE,
  featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_public BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.career_projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "owner all projects" ON public.career_projects FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "public read projects" ON public.career_projects FOR SELECT TO anon, authenticated USING (is_public = true);
CREATE INDEX idx_career_projects_user ON public.career_projects(user_id);
CREATE TRIGGER trg_career_projects_updated BEFORE UPDATE ON public.career_projects FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Education
CREATE TABLE public.career_education (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  course TEXT NOT NULL,
  institution TEXT,
  area TEXT,
  status public.career_education_status NOT NULL DEFAULT 'ongoing',
  year_start INTEGER,
  year_end INTEGER,
  is_public BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.career_education ENABLE ROW LEVEL SECURITY;
CREATE POLICY "owner all education" ON public.career_education FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "public read education" ON public.career_education FOR SELECT TO anon, authenticated USING (is_public = true);
CREATE INDEX idx_career_education_user ON public.career_education(user_id);
CREATE TRIGGER trg_career_education_updated BEFORE UPDATE ON public.career_education FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Experience
CREATE TABLE public.career_experience (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  role_title TEXT NOT NULL,
  company TEXT,
  kind public.career_experience_kind NOT NULL DEFAULT 'employment',
  date_start DATE,
  date_end DATE,
  description TEXT,
  skills TEXT[] NOT NULL DEFAULT '{}',
  is_public BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.career_experience ENABLE ROW LEVEL SECURITY;
CREATE POLICY "owner all experience" ON public.career_experience FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "public read experience" ON public.career_experience FOR SELECT TO anon, authenticated USING (is_public = true);
CREATE INDEX idx_career_experience_user ON public.career_experience(user_id);
CREATE TRIGGER trg_career_experience_updated BEFORE UPDATE ON public.career_experience FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Skills
CREATE TABLE public.career_skills (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  category public.career_skill_category NOT NULL DEFAULT 'technical',
  level public.career_skill_level NOT NULL DEFAULT 'basic',
  is_public BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.career_skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "owner all skills" ON public.career_skills FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "public read skills" ON public.career_skills FOR SELECT TO anon, authenticated USING (is_public = true);
CREATE INDEX idx_career_skills_user ON public.career_skills(user_id);
CREATE TRIGGER trg_career_skills_updated BEFORE UPDATE ON public.career_skills FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();