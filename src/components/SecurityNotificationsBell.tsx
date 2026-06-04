import { useEffect, useState, useCallback } from "react";
import { Bell, ShieldAlert, ExternalLink, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/shared/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";

interface NotifRow {
  id: string;
  scan_id: string | null;
  severity: string;
  finding_id: string;
  scanner: string;
  title: string;
  body: string;
  created_at: string;
}

/**
 * Admin-only bell that shows unread security findings in real time
 * (Postgres changes subscription on `security_notifications`).
 */
export function SecurityNotificationsBell() {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [items, setItems] = useState<NotifRow[]>([]);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) return;
    const [{ data: notifs }, { data: reads }] = await Promise.all([
      supabase
        .from("security_notifications")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(30),
      supabase
        .from("security_notification_reads")
        .select("notification_id")
        .eq("user_id", user.id),
    ]);
    setItems((notifs as NotifRow[]) ?? []);
    setReadIds(new Set((reads ?? []).map((r) => r.notification_id as string)));
  }, [user]);

  // Check admin role
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!user) { setIsAdmin(false); return; }
      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (!cancelled) setIsAdmin(!!data);
    })();
    return () => { cancelled = true; };
  }, [user]);

  // Initial load + realtime
  useEffect(() => {
    if (!isAdmin) return;
    refresh();
    const ch = supabase
      .channel("security_notifications_admin")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "security_notifications" },
        () => refresh(),
      )
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [isAdmin, refresh]);

  async function markAllRead() {
    if (!user) return;
    const unread = items.filter((i) => !readIds.has(i.id));
    if (unread.length === 0) return;
    const rows = unread.map((i) => ({ notification_id: i.id, user_id: user.id }));
    await supabase.from("security_notification_reads").upsert(rows, { onConflict: "notification_id,user_id" });
    setReadIds(new Set([...readIds, ...unread.map((u) => u.id)]));
  }

  if (!isAdmin) return null;

  const unreadCount = items.filter((i) => !readIds.has(i.id)).length;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className="relative flex items-center justify-center rounded-lg border border-border/60 bg-secondary/50 px-2 py-1.5 hover:bg-secondary transition-colors"
          aria-label={`Security notifications (${unreadCount} unread)`}
        >
          <Bell className="h-4 w-4 text-muted-foreground" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-semibold flex items-center justify-center">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[360px] p-0">
        <div className="flex items-center justify-between px-3 py-2 border-b">
          <div className="flex items-center gap-2 text-sm font-medium">
            <ShieldAlert className="h-4 w-4 text-primary" />
            Security findings
          </div>
          <div className="flex gap-1">
            {unreadCount > 0 && (
              <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={markAllRead}>
                <Check className="h-3 w-3 mr-1" /> Mark read
              </Button>
            )}
            <Link to="/admin/security-scans" onClick={() => setOpen(false)}>
              <Button size="sm" variant="ghost" className="h-7 text-xs">
                <ExternalLink className="h-3 w-3" />
              </Button>
            </Link>
          </div>
        </div>
        <ScrollArea className="max-h-[400px]">
          {items.length === 0 ? (
            <p className="text-sm text-muted-foreground p-4 text-center">No findings — all clear.</p>
          ) : (
            <ul className="divide-y">
              {items.map((n) => {
                const unread = !readIds.has(n.id);
                return (
                  <li key={n.id} className={`p-3 ${unread ? "bg-primary/5" : ""}`}>
                    <div className="flex items-start gap-2">
                      <Badge variant="outline" className="text-[10px] uppercase">{n.severity}</Badge>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate" title={n.title}>{n.title}</p>
                        <p className="text-[11px] text-muted-foreground font-mono truncate">
                          {n.scanner}/{n.finding_id}
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          {new Date(n.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </ScrollArea>
        <div className="border-t p-2">
          <Link to="/admin/security-alerts" onClick={() => setOpen(false)}>
            <Button size="sm" variant="ghost" className="w-full text-xs">
              Configure alerts →
            </Button>
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  );
}
