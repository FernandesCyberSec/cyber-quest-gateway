import { forwardRef, ReactNode } from "react";
import { OsintShell } from "../OsintLayout";
import { LiveHeader } from "@/pages/portfolio/components/LiveHeader";
import { PageHeader } from "@/pages/portfolio/components/Panel";
import { LegalNotice } from "@/pages/portfolio/components/LegalNotice";

/**
 * Reusable shell for any OSINT Center sub-page.
 * Keeps visual identity identical to SecOps/GRC.
 */
export function OsintSubPage({
  eyebrow,
  title,
  description,
  toolKey,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  toolKey?: string;
  children: ReactNode;
}) {
  return (
    <OsintShell>
      <LiveHeader centerName="OSINT Operations Center" />
      <PageHeader eyebrow={eyebrow} title={title} description={description} toolKey={toolKey} />
      <div className="space-y-4">{children}</div>
      <LegalNotice variant="secops" />
    </OsintShell>
  );
}

/** Severity → semantic class (uses tokens only, never raw colors). */
export function severityClass(level: string): string {
  const l = level.toLowerCase();
  if (["crit", "critical", "malicious", "exposed", "high"].includes(l))
    return "text-destructive border-destructive/40 bg-destructive/5";
  if (["warn", "warning", "medium", "active"].includes(l))
    return "text-warning border-warning/40 bg-warning/5";
  if (["ok", "low", "info", "blocked", "clean"].includes(l))
    return "text-accent border-accent/40 bg-accent/5";
  return "text-muted-foreground border-border bg-secondary/40";
}

/** Tiny pill badge — re-used across OSINT subpages. forwardRef so it can be a Tooltip/Popover trigger child. */
export const Pill = forwardRef<HTMLSpanElement, { text: string; level?: string; className?: string }>(
  function Pill({ text, level, className }, ref) {
    return (
      <span
        ref={ref}
        className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
          level ? severityClass(level) : "text-muted-foreground border-border bg-secondary/40"
        } ${className ?? ""}`}
      >
        {text}
      </span>
    );
  },
);

/** Export rows to CSV (client-side, zero deps). */
export function downloadCsv(filename: string, rows: Array<Record<string, string | number>>) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const escape = (v: string | number) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [headers.join(","), ...rows.map((r) => headers.map((h) => escape(r[h])).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
