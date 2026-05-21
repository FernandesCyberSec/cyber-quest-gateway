import React from "react";

export const num = (v: string, d = 0) => {
  const n = Number(String(v).replace(",", "."));
  return Number.isFinite(n) ? n : d;
};
export const fmt = (n: number, d = 2) => (Number.isFinite(n) ? n.toFixed(d) : "—");

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-wider text-muted-foreground font-mono mb-1">{label}</span>
      {children}
    </label>
  );
}
export function NumInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      type="number"
      className="w-full rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
    />
  );
}
export function ResultBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/5 p-3 text-sm font-mono text-foreground/90">
      {children}
    </div>
  );
}
