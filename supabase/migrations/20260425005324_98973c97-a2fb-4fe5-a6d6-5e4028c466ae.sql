-- Remove all career_* tables (Career Manager feature deprecated)
DROP VIEW IF EXISTS public.career_profile_public CASCADE;
DROP TABLE IF EXISTS public.career_skills CASCADE;
DROP TABLE IF EXISTS public.career_experience CASCADE;
DROP TABLE IF EXISTS public.career_education CASCADE;
DROP TABLE IF EXISTS public.career_projects CASCADE;
DROP TABLE IF EXISTS public.career_certifications CASCADE;
DROP TABLE IF EXISTS public.career_achievements CASCADE;
DROP TABLE IF EXISTS public.career_platforms CASCADE;
DROP TABLE IF EXISTS public.career_profile CASCADE;

-- Drop enums associated with career tables (if not used elsewhere)
DROP TYPE IF EXISTS public.career_difficulty CASCADE;
DROP TYPE IF EXISTS public.career_achievement_category CASCADE;
DROP TYPE IF EXISTS public.career_cert_status CASCADE;
DROP TYPE IF EXISTS public.career_education_status CASCADE;
DROP TYPE IF EXISTS public.career_experience_kind CASCADE;
DROP TYPE IF EXISTS public.career_project_status CASCADE;
DROP TYPE IF EXISTS public.career_project_category CASCADE;
DROP TYPE IF EXISTS public.career_skill_level CASCADE;
DROP TYPE IF EXISTS public.career_skill_category CASCADE;
DROP TYPE IF EXISTS public.career_platform_kind CASCADE;

-- Also drop report_drafts (no longer persisted; in-memory only)
DROP TABLE IF EXISTS public.report_drafts CASCADE;
DROP TYPE IF EXISTS public.report_template CASCADE;