import { useEffect, useState } from "react";
import { Loader2, Plus, Trash2, Send, ShieldAlert, KeyRound, Webhook, Mail, Bell } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Severity = "info" | "low" | "warn" | "high" | "critical";
type Frequency = "immediate" | "daily" | "weekly";

interface AlertConfig {
  id: string;
  email_enabled: boolean;
  inapp_enabled: boolean;
  webhook_enabled: boolean;
  recipients: string[];
  frequency: Frequency;
  min_severity: Severity;
}

interface Webhook {
  id: string;
  label: string;
  url: string;
  secret: string;
  active: boolean;
  min_severity: Severity;
  last_delivered_at: string | null;
  last_status: number | null;
  last_error: string | null;
}

const SEVERITIES: Severity[] = ["info", "low", "warn", "high", "critical"];

function randomSecret(): string {
  const b = new Uint8Array(32);
  crypto.getRandomValues(b);
  return Array.from(b).map((x) => x.toString(16).padStart(2, "0")).join("");
}

export default function AdminSecurityAlertsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [cfg, setCfg] = useState<AlertConfig | null>(null);
  const [recipientInput, setRecipientInput] = useState("");
  const [hooks, setHooks] = useState<Webhook[]>([]);
  const [newHook, setNewHook] = useState({ label: "", url: "", min_severity: "warn" as Severity });

  async function load() {
    setLoading(true);
    const [{ data: c }, { data: h }] = await Promise.all([
      supabase.from("security_alert_config").select("*").eq("singleton", true).maybeSingle(),
      supabase.from("security_alert_webhooks").select("*").order("created_at", { ascending: false }),
    ]);
    setCfg((c as AlertConfig) ?? null);
    setHooks((h as Webhook[]) ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function saveConfig(next: Partial<AlertConfig>) {
    if (!cfg) return;
    setSaving(true);
    const merged = { ...cfg, ...next };
    const { error } = await supabase
      .from("security_alert_config")
      .update({
        email_enabled: merged.email_enabled,
        inapp_enabled: merged.inapp_enabled,
        webhook_enabled: merged.webhook_enabled,
        recipients: merged.recipients,
        frequency: merged.frequency,
        min_severity: merged.min_severity,
      })
      .eq("id", cfg.id);
    setSaving(false);
    if (error) {
      toast({ title: "Save failed", description: error.message, variant: "destructive" });
    } else {
      setCfg(merged);
      toast({ title: "Settings saved" });
    }
  }

  function addRecipient() {
    const email = recipientInput.trim().toLowerCase();
    if (!cfg || !email) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: "Invalid email", variant: "destructive" });
      return;
    }
    if (cfg.recipients.includes(email)) return;
    saveConfig({ recipients: [...cfg.recipients, email] });
    setRecipientInput("");
  }

  function removeRecipient(email: string) {
    if (!cfg) return;
    saveConfig({ recipients: cfg.recipients.filter((r) => r !== email) });
  }

  async function addWebhook() {
    if (!newHook.label || !newHook.url) {
      toast({ title: "Label and URL required", variant: "destructive" });
      return;
    }
    try { new URL(newHook.url); } catch {
      toast({ title: "Invalid URL", variant: "destructive" });
      return;
    }
    const { error } = await supabase.from("security_alert_webhooks").insert({
      label: newHook.label,
      url: newHook.url,
      secret: randomSecret(),
      min_severity: newHook.min_severity,
      active: true,
    });
    if (error) {
      toast({ title: "Add failed", description: error.message, variant: "destructive" });
      return;
    }
    setNewHook({ label: "", url: "", min_severity: "warn" });
    toast({ title: "Webhook added" });
    load();
  }

  async function toggleHook(h: Webhook) {
    const { error } = await supabase
      .from("security_alert_webhooks")
      .update({ active: !h.active })
      .eq("id", h.id);
    if (error) toast({ title: "Update failed", description: error.message, variant: "destructive" });
    else load();
  }

  async function deleteHook(id: string) {
    const { error } = await supabase.from("security_alert_webhooks").delete().eq("id", id);
    if (error) toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Webhook deleted" }); load(); }
  }

  async function testHook(h: Webhook) {
    // Sends a synthetic POST directly from the browser (admin only) so the user
    // can confirm their endpoint accepts the payload shape. Production deliveries
    // come from the edge function and are HMAC-signed there.
    toast({ title: "Sending test ping…" });
    try {
      const r = await fetch(h.url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Webhook-Test": "1" },
        body: JSON.stringify({
          type: "security.scan.test_ping",
          message: "Test from CyberProStudent admin",
          timestamp: new Date().toISOString(),
        }),
      });
      toast({ title: `Test sent — HTTP ${r.status}` });
    } catch (e) {
      toast({
        title: "Test failed",
        description: e instanceof Error ? e.message : String(e),
        variant: "destructive",
      });
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!cfg) {
    return <div className="p-6 text-muted-foreground">Failed to load alert configuration.</div>;
  }

  return (
    <div className="container mx-auto max-w-5xl py-6 space-y-6">
      <div className="flex items-center gap-3">
        <ShieldAlert className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Security Alerts</h1>
          <p className="text-sm text-muted-foreground">
            Configure how you get notified when a security scan finds new issues.
          </p>
        </div>
      </div>

      {/* Channels & filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bell className="h-4 w-4" /> Channels & filters
          </CardTitle>
          <CardDescription>
            Alerts fire only for findings at or above the minimum severity.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="flex items-center justify-between rounded-md border p-3">
              <div>
                <Label className="font-medium">In-app</Label>
                <p className="text-xs text-muted-foreground">Bell + notifications page</p>
              </div>
              <Switch
                checked={cfg.inapp_enabled}
                onCheckedChange={(v) => saveConfig({ inapp_enabled: v })}
                disabled={saving}
              />
            </div>
            <div className="flex items-center justify-between rounded-md border p-3">
              <div>
                <Label className="font-medium">Email</Label>
                <p className="text-xs text-muted-foreground">Requires a verified sender domain</p>
              </div>
              <Switch
                checked={cfg.email_enabled}
                onCheckedChange={(v) => saveConfig({ email_enabled: v })}
                disabled={saving}
              />
            </div>
            <div className="flex items-center justify-between rounded-md border p-3">
              <div>
                <Label className="font-medium">Webhooks</Label>
                <p className="text-xs text-muted-foreground">HMAC-signed POSTs</p>
              </div>
              <Switch
                checked={cfg.webhook_enabled}
                onCheckedChange={(v) => saveConfig({ webhook_enabled: v })}
                disabled={saving}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs">Minimum severity</Label>
              <Select
                value={cfg.min_severity}
                onValueChange={(v) => saveConfig({ min_severity: v as Severity })}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {SEVERITIES.map((s) => (
                    <SelectItem key={s} value={s}>{s.toUpperCase()}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Email frequency</Label>
              <Select
                value={cfg.frequency}
                onValueChange={(v) => saveConfig({ frequency: v as Frequency })}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Immediate</SelectItem>
                  <SelectItem value="daily">Daily digest</SelectItem>
                  <SelectItem value="weekly">Weekly digest</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-[11px] text-muted-foreground mt-1">
                Digest scheduling runs from the daily security-scan cron job.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recipients */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Mail className="h-4 w-4" /> Email recipients
          </CardTitle>
          <CardDescription>
            Who receives the email alerts when email is enabled.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Input
              type="email"
              placeholder="alerts@example.com"
              value={recipientInput}
              onChange={(e) => setRecipientInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addRecipient(); } }}
            />
            <Button onClick={addRecipient} disabled={saving}>
              <Plus className="h-4 w-4 mr-1" /> Add
            </Button>
          </div>
          {cfg.recipients.length === 0 ? (
            <p className="text-sm text-muted-foreground">No recipients yet.</p>
          ) : (
            <ul className="divide-y rounded-md border">
              {cfg.recipients.map((r) => (
                <li key={r} className="flex items-center justify-between p-2.5 text-sm">
                  <span className="font-mono">{r}</span>
                  <Button size="sm" variant="ghost" onClick={() => removeRecipient(r)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Webhooks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Webhook className="h-4 w-4" /> Outbound webhooks
          </CardTitle>
          <CardDescription>
            Each endpoint receives an HMAC-SHA256 signed POST. Verify with the
            <code className="mx-1 px-1 rounded bg-muted">X-Webhook-Signature: sha256=&lt;hex&gt;</code>
            header against the per-endpoint secret.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-[1fr_2fr_160px_auto] gap-2 items-end">
            <div>
              <Label className="text-xs">Label</Label>
              <Input
                value={newHook.label}
                onChange={(e) => setNewHook({ ...newHook, label: e.target.value })}
                placeholder="Slack #sec-alerts"
              />
            </div>
            <div>
              <Label className="text-xs">URL</Label>
              <Input
                value={newHook.url}
                onChange={(e) => setNewHook({ ...newHook, url: e.target.value })}
                placeholder="https://hooks.example.com/security"
              />
            </div>
            <div>
              <Label className="text-xs">Min severity</Label>
              <Select
                value={newHook.min_severity}
                onValueChange={(v) => setNewHook({ ...newHook, min_severity: v as Severity })}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {SEVERITIES.map((s) => (
                    <SelectItem key={s} value={s}>{s.toUpperCase()}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={addWebhook}>
              <Plus className="h-4 w-4 mr-1" /> Add
            </Button>
          </div>

          {hooks.length === 0 ? (
            <p className="text-sm text-muted-foreground">No webhooks configured.</p>
          ) : (
            <div className="rounded-md border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Label</TableHead>
                    <TableHead>URL</TableHead>
                    <TableHead>Min sev</TableHead>
                    <TableHead>Secret</TableHead>
                    <TableHead>Last</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hooks.map((h) => (
                    <TableRow key={h.id}>
                      <TableCell className="font-medium">{h.label}</TableCell>
                      <TableCell className="font-mono text-xs max-w-[260px] truncate" title={h.url}>
                        {h.url}
                      </TableCell>
                      <TableCell><Badge variant="outline">{h.min_severity}</Badge></TableCell>
                      <TableCell>
                        <button
                          className="font-mono text-[11px] text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                          onClick={() => {
                            navigator.clipboard.writeText(h.secret);
                            toast({ title: "Secret copied" });
                          }}
                          title="Click to copy"
                        >
                          <KeyRound className="h-3 w-3" />
                          {h.secret.slice(0, 8)}…
                        </button>
                      </TableCell>
                      <TableCell className="text-xs">
                        {h.last_delivered_at
                          ? <span className={h.last_error ? "text-destructive" : "text-muted-foreground"}>
                              {h.last_status ?? "—"} · {new Date(h.last_delivered_at).toLocaleString()}
                            </span>
                          : <span className="text-muted-foreground">never</span>}
                      </TableCell>
                      <TableCell className="text-right space-x-1">
                        <Switch checked={h.active} onCheckedChange={() => toggleHook(h)} />
                        <Button size="sm" variant="ghost" onClick={() => testHook(h)} title="Send test ping">
                          <Send className="h-3.5 w-3.5" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => deleteHook(h.id)}>
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
