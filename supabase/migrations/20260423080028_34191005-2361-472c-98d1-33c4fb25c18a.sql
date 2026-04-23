
-- 1) Public career profile view (excludes email)
CREATE OR REPLACE VIEW public.career_profile_public
WITH (security_invoker = true) AS
SELECT
  id, user_id, full_name, title, linkedin_url, github_url, location, bio,
  years_experience, available_internship, available_junior, available_freelance,
  is_public, public_slug, avatar_url, created_at, updated_at
FROM public.career_profile
WHERE is_public = true;

GRANT SELECT ON public.career_profile_public TO anon, authenticated;

-- 2) Remove the public-read policy that exposed the email column
DROP POLICY IF EXISTS "public select profile" ON public.career_profile;

-- 3) Make the tool-explanations bucket private
UPDATE storage.buckets SET public = false WHERE id = 'tool-explanations';

-- Allow public read of catalog.json via signed URLs (signed URLs bypass RLS,
-- but we also keep an explicit policy so authenticated reads of catalog.json work).
DROP POLICY IF EXISTS "Public can read tool-explanations catalog" ON storage.objects;
CREATE POLICY "Public can read tool-explanations catalog"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'tool-explanations' AND name = 'catalog.json');
