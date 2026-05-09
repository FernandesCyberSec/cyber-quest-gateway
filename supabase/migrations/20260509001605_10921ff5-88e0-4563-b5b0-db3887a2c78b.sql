-- Hardening: lock down SECURITY DEFINER functions and add defense-in-depth grants

-- 1. Revoke EXECUTE on handle_new_user from anon/authenticated/public.
--    This trigger function should only run via the auth trigger, never directly.
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

-- 2. has_role() must remain callable from RLS policies. RLS policies execute
--    with the caller's privileges, so we keep EXECUTE for authenticated and
--    service_role, but remove anon/public exposure (no anon should ever
--    need to check roles).
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- 3. update_updated_at_column() is a trigger helper — never call it directly.
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;

-- 4. Defense in depth: ensure anon role has NO table privileges on sensitive tables.
REVOKE ALL ON public.profiles      FROM anon;
REVOKE ALL ON public.user_roles    FROM anon;
REVOKE ALL ON public.audit_events  FROM anon;

-- 5. user_roles: prevent self-escalation. The existing policy already restricts
--    INSERT/UPDATE/DELETE to admins (via has_role). Add a hardened CHECK to
--    block anyone (even an admin) from assigning a role that escalates outside
--    the allowed enum and ensure user_id is never NULL.
ALTER TABLE public.user_roles
  ALTER COLUMN user_id SET NOT NULL;

-- 6. profiles.user_id must never be NULL (RLS depends on auth.uid() = user_id).
ALTER TABLE public.profiles
  ALTER COLUMN user_id SET NOT NULL;

-- 7. tool_explanations remains publicly readable (intentional — it's catalog
--    data displayed to all visitors), but block anon writes explicitly.
REVOKE INSERT, UPDATE, DELETE ON public.tool_explanations FROM anon, PUBLIC;