
-- 1) Singleton config
CREATE TABLE public.security_alert_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  singleton boolean NOT NULL DEFAULT true UNIQUE,
  email_enabled boolean NOT NULL DEFAULT false,
  inapp_enabled boolean NOT NULL DEFAULT true,
  webhook_enabled boolean NOT NULL DEFAULT false,
  recipients text[] NOT NULL DEFAULT '{}',
  frequency text NOT NULL DEFAULT 'immediate' CHECK (frequency IN ('immediate','daily','weekly')),
  min_severity text NOT NULL DEFAULT 'warn' CHECK (min_severity IN ('info','low','warn','high','critical')),
  updated_by uuid,
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.security_alert_config TO authenticated;
GRANT ALL ON public.security_alert_config TO service_role;
ALTER TABLE public.security_alert_config ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read alert config" ON public.security_alert_config
  FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins insert alert config" ON public.security_alert_config
  FOR INSERT TO authenticated WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins update alert config" ON public.security_alert_config
  FOR UPDATE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

INSERT INTO public.security_alert_config (singleton) VALUES (true) ON CONFLICT DO NOTHING;

-- 2) Webhook endpoints
CREATE TABLE public.security_alert_webhooks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  url text NOT NULL,
  secret text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  min_severity text NOT NULL DEFAULT 'warn' CHECK (min_severity IN ('info','low','warn','high','critical')),
  last_delivered_at timestamptz,
  last_status int,
  last_error text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.security_alert_webhooks TO authenticated;
GRANT ALL ON public.security_alert_webhooks TO service_role;
ALTER TABLE public.security_alert_webhooks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage webhooks" ON public.security_alert_webhooks
  FOR ALL TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- 3) In-app notifications (one row per finding event)
CREATE TABLE public.security_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scan_id uuid,
  severity text NOT NULL,
  finding_id text NOT NULL,
  scanner text NOT NULL,
  title text NOT NULL,
  body text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.security_notifications TO authenticated;
GRANT ALL ON public.security_notifications TO service_role;
ALTER TABLE public.security_notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read notifications" ON public.security_notifications
  FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- Per-admin read state
CREATE TABLE public.security_notification_reads (
  notification_id uuid NOT NULL REFERENCES public.security_notifications(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  read_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (notification_id, user_id)
);
GRANT SELECT, INSERT, DELETE ON public.security_notification_reads TO authenticated;
GRANT ALL ON public.security_notification_reads TO service_role;
ALTER TABLE public.security_notification_reads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read own read-state" ON public.security_notification_reads
  FOR SELECT TO authenticated USING (auth.uid() = user_id AND has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins mark notifications read" ON public.security_notification_reads
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id AND has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins unmark notifications" ON public.security_notification_reads
  FOR DELETE TO authenticated USING (auth.uid() = user_id AND has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER set_alert_config_updated_at BEFORE UPDATE ON public.security_alert_config
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER set_alert_webhooks_updated_at BEFORE UPDATE ON public.security_alert_webhooks
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
