-- ============ security_scans ============
CREATE TABLE public.security_scans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  scan_run_at timestamptz NOT NULL DEFAULT now(),
  source text NOT NULL CHECK (source IN ('github_actions','agent_manual','manual')),
  scanner text NOT NULL DEFAULT 'composite',
  total_findings integer NOT NULL DEFAULT 0,
  by_severity jsonb NOT NULL DEFAULT '{}'::jsonb,
  findings jsonb NOT NULL DEFAULT '[]'::jsonb,
  diff_vs_previous jsonb NOT NULL DEFAULT '{"added":[],"removed":[],"persisted":[]}'::jsonb,
  raw jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX idx_security_scans_created_at ON public.security_scans (created_at DESC);

GRANT SELECT ON public.security_scans TO authenticated;
GRANT ALL    ON public.security_scans TO service_role;

ALTER TABLE public.security_scans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins read security_scans"
  ON public.security_scans FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

-- inserts/updates/deletes go through service_role only (no policy needed for those)

-- ============ security_memory_drafts ============
CREATE TABLE public.security_memory_drafts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  scan_id uuid REFERENCES public.security_scans(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','applied','dismissed')),
  reason text NOT NULL DEFAULT '',
  proposed_markdown text NOT NULL DEFAULT '',
  diff_summary jsonb NOT NULL DEFAULT '{}'::jsonb,
  reviewed_by uuid,
  reviewed_at timestamptz
);

CREATE INDEX idx_security_memory_drafts_status ON public.security_memory_drafts (status, created_at DESC);

GRANT SELECT, UPDATE ON public.security_memory_drafts TO authenticated;
GRANT ALL ON public.security_memory_drafts TO service_role;

ALTER TABLE public.security_memory_drafts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins read memory drafts"
  ON public.security_memory_drafts FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins update memory drafts"
  ON public.security_memory_drafts FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

-- updated_at trigger
CREATE TRIGGER trg_security_memory_drafts_updated_at
  BEFORE UPDATE ON public.security_memory_drafts
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
