import { useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

/**
 * Reactive auth state. Subscribes to Supabase auth changes BEFORE the initial
 * getSession() call, per Supabase guidelines, to avoid missing the first event.
 *
 * Also resolves whether the current user has the `admin` role, by reading the
 * RLS-protected `user_roles` table (each user can only see their own rows).
 */
export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Set up listener FIRST.
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, s) => {
      setSession(s);
      setUser(s?.user ?? null);
      // Defer Supabase calls (avoid deadlock inside the auth callback).
      if (s?.user) {
        setTimeout(() => { void checkAdmin(s.user!.id); }, 0);
      } else {
        setIsAdmin(false);
      }
    });

    // 2. THEN read the existing session.
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) void checkAdmin(data.session.user.id);
      setLoading(false);
    });

    async function checkAdmin(userId: string) {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();
      setIsAdmin(!error && !!data);
    }

    return () => sub.subscription.unsubscribe();
  }, []);

  return { session, user, isAdmin, loading };
}
