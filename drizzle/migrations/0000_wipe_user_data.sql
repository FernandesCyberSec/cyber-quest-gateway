DELETE FROM public.study_progress;
DELETE FROM public.security_notification_reads;
DELETE FROM public.audit_events;
DELETE FROM public.profiles;
DELETE FROM public.user_roles;
COMMENT ON TABLE public.study_progress IS 'DEPRECATED: app no longer stores user data';
COMMENT ON TABLE public.security_notification_reads IS 'DEPRECATED: app no longer stores user data';
COMMENT ON TABLE public.audit_events IS 'DEPRECATED: app no longer stores user data';
COMMENT ON TABLE public.profiles IS 'DEPRECATED: app no longer stores user data';