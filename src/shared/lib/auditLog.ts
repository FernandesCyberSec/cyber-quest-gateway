import { supabase } from "@/integrations/supabase/client";

export type AuditOutcome = "success" | "warning" | "failure";

export interface AuditEventInput {
  action: string;
  target: string;
  outcome?: AuditOutcome;
  metadata?: Record<string, unknown>;
}

export interface AuditEventRow {
  id: string;
  user_id: string;
  actor: string;
  action: string;
  target: string;
  outcome: AuditOutcome;
  ip: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

/**
 * Log an action performed by the currently authenticated user.
 * Silently no-ops when the user is not authenticated.
 *
 * RLS guarantees the row can only be inserted with `user_id = auth.uid()`.
 */
export async function logAuditEvent(input: AuditEventInput): Promise<void> {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth?.user) return;

  // Server-side SECURITY DEFINER RPC enforces user_id/actor and validates inputs,
  // preventing forged audit rows attributed to other users.
  const { error } = await supabase.rpc("log_audit_event", {
    _action: input.action,
    _target: input.target,
    _outcome: input.outcome ?? "success",
    _metadata: (input.metadata ?? {}) as never,
  });

  if (error && import.meta.env.DEV) {
    console.warn("[audit] failed to log event:", error.message);
  }
}

/**
 * Fetch the most recent audit events visible to the current user.
 * Admins see everything; regular users see only their own (enforced by RLS).
 */
export async function fetchAuditEvents(limit = 200): Promise<AuditEventRow[]> {
  const { data, error } = await supabase
    .from("audit_events")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data ?? []) as AuditEventRow[];
}
