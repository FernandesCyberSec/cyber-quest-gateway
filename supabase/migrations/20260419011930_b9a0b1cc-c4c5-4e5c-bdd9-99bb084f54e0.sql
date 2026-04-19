-- ============================================================
-- 1. tool_explanations table (admin-editable educational content)
-- ============================================================
CREATE TABLE public.tool_explanations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tool_key TEXT NOT NULL UNIQUE,
  what_pt TEXT NOT NULL DEFAULT '',
  what_en TEXT NOT NULL DEFAULT '',
  what_bullets_pt JSONB NOT NULL DEFAULT '[]'::jsonb,
  what_bullets_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  prevents_pt TEXT NOT NULL DEFAULT '',
  prevents_en TEXT NOT NULL DEFAULT '',
  prevents_bullets_pt JSONB NOT NULL DEFAULT '[]'::jsonb,
  prevents_bullets_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  how_to_pt TEXT NOT NULL DEFAULT '',
  how_to_en TEXT NOT NULL DEFAULT '',
  how_to_bullets_pt JSONB NOT NULL DEFAULT '[]'::jsonb,
  how_to_bullets_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_tool_explanations_key ON public.tool_explanations(tool_key);

ALTER TABLE public.tool_explanations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read tool explanations"
  ON public.tool_explanations FOR SELECT
  USING (true);

CREATE POLICY "Admins can insert tool explanations"
  ON public.tool_explanations FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update tool explanations"
  ON public.tool_explanations FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete tool explanations"
  ON public.tool_explanations FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_tool_explanations_updated_at
  BEFORE UPDATE ON public.tool_explanations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================
-- 2. report_drafts table (cloud-saved compliance report drafts)
-- ============================================================
CREATE TYPE public.report_template AS ENUM (
  'rgpd_dpia',
  'iso27001_soa',
  'nis2_incident',
  'bia',
  'incident_response',
  'vulnerability_assessment',
  'threat_hunt',
  'pentest_engagement'
);

CREATE TABLE public.report_drafts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  template public.report_template NOT NULL,
  title TEXT NOT NULL DEFAULT 'Untitled draft',
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_report_drafts_user ON public.report_drafts(user_id);
CREATE INDEX idx_report_drafts_template ON public.report_drafts(template);

ALTER TABLE public.report_drafts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own drafts"
  ON public.report_drafts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all drafts"
  ON public.report_drafts FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can insert their own drafts"
  ON public.report_drafts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own drafts"
  ON public.report_drafts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own drafts"
  ON public.report_drafts FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE TRIGGER trg_report_drafts_updated_at
  BEFORE UPDATE ON public.report_drafts
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================
-- 3. Public storage bucket for tool-explanations JSON snapshot
-- ============================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('tool-explanations', 'tool-explanations', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read tool-explanations bucket"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'tool-explanations');

CREATE POLICY "Admins can upload tool-explanations"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'tool-explanations' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update tool-explanations"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'tool-explanations' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete tool-explanations"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'tool-explanations' AND public.has_role(auth.uid(), 'admin'));