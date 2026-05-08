-- Defense-in-depth: revoke direct table access from anon role.
-- RLS still gates everything, but this adds a second layer.
REVOKE ALL ON public.profiles      FROM anon;
REVOKE ALL ON public.user_roles    FROM anon;
REVOKE ALL ON public.audit_events  FROM anon;

-- tool_explanations: keep public SELECT (public catalog) but block anon writes
REVOKE INSERT, UPDATE, DELETE ON public.tool_explanations FROM anon;

-- Ensure authenticated has the privileges its RLS policies expect
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles      TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_roles    TO authenticated;
GRANT SELECT, INSERT, DELETE        ON public.audit_events   TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.tool_explanations TO authenticated;

-- Lock down has_role(): only callable by authenticated users / service role
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- Force RLS even for table owners (extra paranoia)
ALTER TABLE public.profiles      FORCE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles    FORCE ROW LEVEL SECURITY;
ALTER TABLE public.audit_events  FORCE ROW LEVEL SECURITY;
ALTER TABLE public.tool_explanations FORCE ROW LEVEL SECURITY;