import { useEffect, useMemo, useState } from "react";
import { Loader2, ShieldCheck, History, GitCompareArrows, CheckCircle2, XCircle, RefreshCw, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/shared/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Severity = "info" | "low" | "warn" | "high" | "critical";

interface Finding {
  id: string;
  scanner: string;
  name: string;
  severity: Severity;
  description?: string;
  location?: string;
}

interface ScanRow {
  id: string;
  created_at: string;
  scan_run_at: string;
  source: string;
  scanner: string;
  total_findings: number;
  by_severity: Partial<Record<Severity, number>>;
  findings: Finding[];
  diff_vs_previous: { added: Finding[]; removed: Finding[]; persisted: Finding[] };
}

interface DraftRow {
  id: string;
  created_at: string;
  scan_id: string | null;
  status: "pending" | "applied" | "dismissed";
  reason: string;
  proposed_markdown: string;
  diff_summary: Record<string, unknown>;
  reviewed_at: string | null;
}

const SEVERITY_COLOR: Record<Severity, string> = {
  critical: "text-destructive border-destructive/40 bg-destructive/10",
  high: "text-destructive border-destructive/40 bg-destructive/5",
  warn: "text-warning border-warning/40 bg-warning/10",
  low: "text-accent border-accent/40 bg-accent/5",
  info: "text-muted-foreground border-border bg-secondary/40",
};

function SevBadge({ s, n }: { s: Severity; n: number }) {
  if (!n) return null;
  return (
    <span className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${SEVERITY_COLOR[s]}`}>
      {s} <strong className="text-foreground">{n}</strong>
    </span>
  );
}

export default function AdminSecurityScansPage() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [scans, setScans] = useState<ScanRow[]>([]);
  const [drafts, setDrafts] = useState<DraftRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [openScan, setOpenScan] = useState<ScanRow | null>(null);
  const [openDraft, setOpenDraft] = useState<DraftRow | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  async function refresh() {
    setLoading(true);
    const [{ data: scanData, error: e1 }, { data: draftData, error: e2 }] = await Promise.all([
      supabase.from("security_scans").select("*").order("created_at", { ascending: false }).limit(50),
      supabase.from("security_memory_drafts").select("*").order("created_at", { ascending: false }).limit(50),
    ]);
    if (e1 || e2) toast({ title: "Failed to load", description: e1?.message ?? e2?.message, variant: "destructive" });
    setScans((scanData ?? []) as unknown as ScanRow[]);
    setDrafts((draftData ?? []) as unknown as DraftRow[]);
    setLoading(false);
  }

  useEffect(() => { if (isAdmin) void refresh(); }, [isAdmin]);

  async function setDraftStatus(d: DraftRow, status: "applied" | "dismissed") {
    setBusy(d.id);
    const { error } = await supabase
      .from("security_memory_drafts")
      .update({ status, reviewed_by: user?.id ?? null, reviewed_at: new Date().toISOString() })
      .eq("id", d.id);
    if (error) {
      toast({ title: "Update failed", description: error.message, variant: "destructive" });
    } else {
      // Audit trail
      try {
        await supabase.rpc("log_audit_event", {
          _action: status === "applied" ? "security_memory_draft.applied" : "security_memory_draft.dismissed",
          _target: d.id,
          _outcome: "success",
          _metadata: { scan_id: d.scan_id, reason: d.reason },
        });
      } catch (e) { console.warn("audit failed", e); }
      toast({ title: status === "applied" ? "Draft applied" : "Draft dismissed" });
      setOpenDraft(null);
      void refresh();
    }
    setBusy(null);
  }

  const pendingDrafts = useMemo(() => drafts.filter((d) => d.status === "pending"), [drafts]);

  if (authLoading) return <div className="p-8 flex justify-center"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  if (!isAdmin) return <div className="p-8 text-center text-muted-foreground">Admin only.</div>;

  return (
    <div className="container max-w-6xl py-8 space-y-6">
      <header className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-primary" /> Security Scan History
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Snapshots posted by CI ({pendingDrafts.length} pending memory drafts).
          </p>
        </div>
        <Button onClick={() => void refresh()} variant="outline" size="sm" disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} /> Refresh
        </Button>
      </header>

      {pendingDrafts.length > 0 && (
        <Card className="border-warning/40">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-warning" /> Pending memory drafts
            </CardTitle>
            <CardDescription>Review proposed updates to @security-memory and apply or dismiss them.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {pendingDrafts.map((d) => (
              <button
                key={d.id}
                onClick={() => setOpenDraft(d)}
                className="w-full text-left p-3 rounded-md border bg-background hover:bg-accent/5 transition"
              >
                <div className="flex justify-between gap-3 items-start">
                  <div>
                    <div className="text-sm font-medium">{d.reason}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {new Date(d.created_at).toLocaleString()}
                    </div>
                  </div>
                  <Badge variant="outline">pending</Badge>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <History className="h-4 w-4" /> Scan snapshots
          </CardTitle>
          <CardDescription>Most recent {scans.length} scans (newest first).</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="py-12 flex justify-center"><Loader2 className="h-5 w-5 animate-spin" /></div>
          ) : scans.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No snapshots yet. Once GitHub Actions runs the <code>security-scan</code> workflow, scans will appear here.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>When</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Δ vs previous</TableHead>
                  <TableHead className="w-24" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {scans.map((s) => {
                  const add = s.diff_vs_previous?.added?.length ?? 0;
                  const rem = s.diff_vs_previous?.removed?.length ?? 0;
                  return (
                    <TableRow key={s.id}>
                      <TableCell className="text-xs">{new Date(s.created_at).toLocaleString()}</TableCell>
                      <TableCell><Badge variant="outline">{s.source}</Badge></TableCell>
                      <TableCell className="font-semibold">{s.total_findings}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {(["critical","high","warn","low","info"] as Severity[]).map((sev) => (
                            <SevBadge key={sev} s={sev} n={s.by_severity?.[sev] ?? 0} />
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">
                        <span className="text-destructive">+{add}</span>{" / "}
                        <span className="text-accent">−{rem}</span>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline" onClick={() => setOpenScan(s)}>
                          <GitCompareArrows className="h-3.5 w-3.5 mr-1" /> Diff
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Scan diff dialog */}
      <Dialog open={!!openScan} onOpenChange={(o) => !o && setOpenScan(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Scan diff — {openScan && new Date(openScan.created_at).toLocaleString()}</DialogTitle>
          </DialogHeader>
          {openScan && (
            <div className="space-y-4">
              <DiffSection title="Added" tone="destructive" items={openScan.diff_vs_previous?.added ?? []} />
              <DiffSection title="Removed (fixed)" tone="accent" items={openScan.diff_vs_previous?.removed ?? []} />
              <DiffSection title="Persisted" tone="muted" items={openScan.diff_vs_previous?.persisted ?? []} />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Draft review dialog */}
      <Dialog open={!!openDraft} onOpenChange={(o) => !o && setOpenDraft(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Memory draft</DialogTitle>
          </DialogHeader>
          {openDraft && (
            <div className="space-y-4">
              <div className="text-sm text-muted-foreground">{openDraft.reason}</div>
              <pre className="text-xs whitespace-pre-wrap bg-secondary/40 border rounded-md p-3 font-mono">
                {openDraft.proposed_markdown}
              </pre>
              <DialogFooter className="gap-2">
                <Button
                  variant="outline"
                  disabled={busy === openDraft.id}
                  onClick={() => void setDraftStatus(openDraft, "dismissed")}
                >
                  <XCircle className="h-4 w-4 mr-2" /> Dismiss
                </Button>
                <Button
                  disabled={busy === openDraft.id}
                  onClick={() => void setDraftStatus(openDraft, "applied")}
                >
                  <CheckCircle2 className="h-4 w-4 mr-2" /> Mark applied
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function DiffSection({ title, tone, items }: { title: string; tone: "destructive" | "accent" | "muted"; items: Finding[] }) {
  const toneCls = tone === "destructive"
    ? "border-destructive/40 text-destructive"
    : tone === "accent"
    ? "border-accent/40 text-accent"
    : "border-border text-muted-foreground";
  return (
    <div>
      <div className={`text-xs font-semibold uppercase tracking-wider pb-2 border-b ${toneCls}`}>
        {title} ({items.length})
      </div>
      {items.length === 0 ? (
        <div className="text-xs text-muted-foreground py-2 italic">none</div>
      ) : (
        <ul className="text-sm space-y-1.5 py-2">
          {items.map((f, i) => (
            <li key={`${f.scanner}-${f.id}-${i}`} className="flex gap-2 items-start">
              <SevBadge s={f.severity} n={1} />
              <div className="flex-1">
                <div className="font-medium">{f.name}</div>
                <div className="text-[11px] text-muted-foreground font-mono">{f.scanner} / {f.id}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
