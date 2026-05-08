-- handle_new_user is invoked only by an auth trigger; no API caller should run it.
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;