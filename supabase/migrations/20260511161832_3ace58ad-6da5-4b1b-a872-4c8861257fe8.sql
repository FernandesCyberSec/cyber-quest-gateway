-- 1) Lock down audit_events: remove client-side INSERT policy
DROP POLICY IF EXISTS "Users can insert their own audit events" ON public.audit_events;

-- Provide a controlled SECURITY DEFINER RPC that forces user_id/actor server-side
CREATE OR REPLACE FUNCTION public.log_audit_event(
  _action  text,
  _target  text,
  _outcome public.audit_outcome DEFAULT 'success',
  _metadata jsonb DEFAULT '{}'::jsonb
) RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid   uuid := auth.uid();
  v_email text;
  v_id    uuid;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'not authenticated';
  END IF;

  -- Length / shape guards to avoid abuse of the audit trail
  IF _action IS NULL OR length(_action) = 0 OR length(_action) > 120 THEN
    RAISE EXCEPTION 'invalid action';
  END IF;
  IF _target IS NULL OR length(_target) = 0 OR length(_target) > 200 THEN
    RAISE EXCEPTION 'invalid target';
  END IF;
  IF _metadata IS NULL OR jsonb_typeof(_metadata) <> 'object' THEN
    _metadata := '{}'::jsonb;
  END IF;
  IF length(_metadata::text) > 4096 THEN
    RAISE EXCEPTION 'metadata too large';
  END IF;

  SELECT email INTO v_email FROM auth.users WHERE id = v_uid;

  INSERT INTO public.audit_events (user_id, actor, action, target, outcome, metadata)
  VALUES (v_uid, COALESCE(v_email, v_uid::text), _action, _target, _outcome, _metadata)
  RETURNING id INTO v_id;

  RETURN v_id;
END;
$$;

-- Restrict execution to authenticated users (no anon)
REVOKE ALL ON FUNCTION public.log_audit_event(text, text, public.audit_outcome, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.log_audit_event(text, text, public.audit_outcome, jsonb) TO authenticated;

-- 2) has_role is only used inside RLS policies — revoke direct execution
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;

-- 3) Remove duplicate public SELECT policy on storage.objects (tool-explanations)
DROP POLICY IF EXISTS "Public can read tool-explanations catalog" ON storage.objects;
