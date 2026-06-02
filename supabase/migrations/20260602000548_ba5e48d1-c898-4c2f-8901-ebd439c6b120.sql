-- Harden SECURITY DEFINER functions: revoke EXECUTE from signed-in / public roles
-- on functions that are only ever called from RLS policies or auth triggers.
-- `log_audit_event` is intentionally callable by authenticated users (the app's
-- audit RPC), so it keeps its grant.

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;

-- Keep audit RPC callable only by signed-in users (no anon, no public).
REVOKE EXECUTE ON FUNCTION public.log_audit_event(text, text, audit_outcome, jsonb) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.log_audit_event(text, text, audit_outcome, jsonb) TO authenticated;