DROP POLICY IF EXISTS "Anyone can read tool explanations" ON public.tool_explanations;
CREATE POLICY "Admins can read tool explanations" ON public.tool_explanations
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::app_role));
REVOKE SELECT ON public.tool_explanations FROM anon;
DROP POLICY IF EXISTS "Public read tool-explanations catalog file" ON storage.objects;
CREATE POLICY "Admins read tool-explanations files" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'tool-explanations' AND public.has_role(auth.uid(), 'admin'::app_role));