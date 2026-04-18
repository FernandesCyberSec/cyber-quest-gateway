-- Outcome enum for audit events
DO $$ BEGIN
  CREATE TYPE public.audit_outcome AS ENUM ('success', 'warning', 'failure');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE public.audit_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT NOT NULL,
  outcome public.audit_outcome NOT NULL DEFAULT 'success',
  ip TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_audit_events_user_created
  ON public.audit_events (user_id, created_at DESC);

ALTER TABLE public.audit_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own audit events"
  ON public.audit_events FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own audit events"
  ON public.audit_events FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all audit events"
  ON public.audit_events FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Only admins can delete audit events"
  ON public.audit_events FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
-- No UPDATE policy on purpose: events are immutable once written.