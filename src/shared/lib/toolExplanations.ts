/**
 * Catálogo central de explicações pedagógicas para cada ferramenta/página
 * dos centros SecOps, GRC e OSINT.
 *
 * Conteúdo armazenado em `/public/tool-explanations.json` (carregado no build
 * como fallback bundled) e atualizável em runtime via `loadToolExplanations()`,
 * permitindo que o botão "Atualizar" recarregue o catálogo sem rebuild.
 *
 * Estrutura:
 *  - what     → O que faz (parágrafo + bullets)
 *  - prevents → O que previne / mitiga
 *  - howTo    → Como prevenir / boas práticas (bullets accionáveis)
 *
 * Conteúdo 100% conceptual, alinhado com RGPD, ISO 27001, NIST CSF e PTES.
 */

import bundled from "./tool-explanations.json";

export type ToolExplanation = {
  whatPt: string;
  whatEn: string;
  whatBulletsPt?: string[];
  whatBulletsEn?: string[];
  preventsPt: string;
  preventsEn: string;
  preventsBulletsPt?: string[];
  preventsBulletsEn?: string[];
  howToPt: string;
  howToEn: string;
  howToBulletsPt: string[];
  howToBulletsEn: string[];
};

export type ToolExplanationCatalog = Record<string, ToolExplanation>;

const STORAGE_KEY = "tool-explanations:v1";

// Mutable runtime catalogue: starts as bundled JSON, may be overridden by a
// fresh fetch performed by `loadToolExplanations`.
let runtimeCatalog: ToolExplanationCatalog = bundled as ToolExplanationCatalog;

// Hydrate from localStorage cache on first import (browser only).
if (typeof window !== "undefined") {
  try {
    const cached = window.localStorage.getItem(STORAGE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as ToolExplanationCatalog;
      if (parsed && typeof parsed === "object") {
        runtimeCatalog = { ...runtimeCatalog, ...parsed };
      }
    }
  } catch {
    /* ignore corrupted cache */
  }
}

/** Backwards-compatible export — mirrors the runtime catalogue via a Proxy. */
export const TOOL_EXPLANATIONS: ToolExplanationCatalog = new Proxy(
  {} as ToolExplanationCatalog,
  {
    get: (_t, prop: string) => runtimeCatalog[prop],
    has: (_t, prop: string) => prop in runtimeCatalog,
    ownKeys: () => Reflect.ownKeys(runtimeCatalog),
    getOwnPropertyDescriptor: (_t, prop: string) =>
      prop in runtimeCatalog
        ? { enumerable: true, configurable: true, value: runtimeCatalog[prop] }
        : undefined,
  },
);

const listeners = new Set<() => void>();
export function subscribeToolExplanations(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/**
 * Merge additional explanations into the runtime catalogue at module-load time.
 * Used by Metric tool centres to register their own keys without touching
 * the bundled JSON. Idempotent — calling twice with the same key is harmless.
 */
export function addToolExplanations(extra: ToolExplanationCatalog): void {
  let mutated = false;
  for (const [key, val] of Object.entries(extra)) {
    if (runtimeCatalog[key]) continue;
    runtimeCatalog[key] = val;
    mutated = true;
  }
  if (mutated) listeners.forEach((cb) => cb());
}

/**
 * Fetch the latest catalogue from `/tool-explanations.json` with a cache-busting
 * query string. Falls back silently to the existing runtime catalogue on error.
 *
 * @param version optional cache-bust token (defaults to `Date.now()`)
 */
export async function loadToolExplanations(version?: string | number): Promise<boolean> {
  if (typeof window === "undefined") return false;
  const v = version ?? Date.now();

  // 1) Prefer DB+Storage (admin-editable). Lazy-loaded so the public bundle
  //    doesn't pull in supabase-js for users who never need it.
  try {
    const { loadCatalogFromStorageOrDb } = await import("./toolExplanationsRemote");
    const remote = await loadCatalogFromStorageOrDb(v);
    if (remote && Object.keys(remote).length > 0) {
      runtimeCatalog = { ...runtimeCatalog, ...remote };
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(runtimeCatalog)); } catch { /* ignore */ }
      listeners.forEach((cb) => cb());
      return true;
    }
  } catch {
    /* ignore — fall through to static JSON */
  }

  // 2) Fallback to the bundled / public static JSON snapshot.
  try {
    const res = await fetch(`/tool-explanations.json?v=${v}`, { cache: "no-store" });
    if (!res.ok) return false;
    const data = (await res.json()) as ToolExplanationCatalog;
    if (!data || typeof data !== "object") return false;
    runtimeCatalog = data;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
    listeners.forEach((cb) => cb());
    return true;
  } catch {
    return false;
  }
}
