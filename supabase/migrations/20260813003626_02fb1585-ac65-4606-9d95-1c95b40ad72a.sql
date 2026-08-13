ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS area_interesse text,
  ADD COLUMN IF NOT EXISTS empresa_alvo text;

COMMENT ON COLUMN public.profiles.area_interesse IS 'Career interest area (e.g. SOC, GRC, Pentest, Blue Team, Red Team)';
COMMENT ON COLUMN public.profiles.empresa_alvo IS 'Target company type or name for career planning';
