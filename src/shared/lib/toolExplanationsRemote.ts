import { supabase } from "@/integrations/supabase/client";
import type { ToolExplanation, ToolExplanationCatalog } from "./toolExplanations";

const STORAGE_BUCKET = "tool-explanations";
const STORAGE_FILE = "catalog.json";
let storageSnapshotMissing = false;

type Row = {
  tool_key: string;
  what_pt: string;
  what_en: string;
  what_bullets_pt: string[] | null;
  what_bullets_en: string[] | null;
  prevents_pt: string;
  prevents_en: string;
  prevents_bullets_pt: string[] | null;
  prevents_bullets_en: string[] | null;
  how_to_pt: string;
  how_to_en: string;
  how_to_bullets_pt: string[] | null;
  how_to_bullets_en: string[] | null;
};

function rowToExplanation(r: Row): ToolExplanation {
  return {
    whatPt: r.what_pt ?? "",
    whatEn: r.what_en ?? "",
    whatBulletsPt: r.what_bullets_pt ?? [],
    whatBulletsEn: r.what_bullets_en ?? [],
    preventsPt: r.prevents_pt ?? "",
    preventsEn: r.prevents_en ?? "",
    preventsBulletsPt: r.prevents_bullets_pt ?? [],
    preventsBulletsEn: r.prevents_bullets_en ?? [],
    howToPt: r.how_to_pt ?? "",
    howToEn: r.how_to_en ?? "",
    howToBulletsPt: r.how_to_bullets_pt ?? [],
    howToBulletsEn: r.how_to_bullets_en ?? [],
  };
}

/** Load all rows from the database into a plain catalog. Public read. */
export async function loadCatalogFromDb(): Promise<ToolExplanationCatalog | null> {
  const { data, error } = await supabase
    .from("tool_explanations")
    .select("*");
  if (error || !data) return null;
  const out: ToolExplanationCatalog = {};
  for (const row of data as unknown as Row[]) {
    out[row.tool_key] = rowToExplanation(row);
  }
  return out;
}

/**
 * Try Storage snapshot first (fast, CDN-cached). Bucket is private, so we
 * request a short-lived signed URL. On failure, fall back to the DB.
 */
export async function loadCatalogFromStorageOrDb(version?: number | string): Promise<ToolExplanationCatalog | null> {
  if (!storageSnapshotMissing) {
    try {
      const { data: signed, error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .createSignedUrl(STORAGE_FILE, 60);

      if (error) {
        storageSnapshotMissing = true;
      } else if (signed?.signedUrl) {
        const v = version ?? Date.now();
        const sep = signed.signedUrl.includes("?") ? "&" : "?";
        const res = await fetch(`${signed.signedUrl}${sep}v=${v}`, { cache: "no-store" });
        if (res.ok) {
          const json = (await res.json()) as ToolExplanationCatalog;
          if (json && typeof json === "object") return json;
        } else if (res.status === 404) {
          storageSnapshotMissing = true;
        }
      }
    } catch {
      storageSnapshotMissing = true;
    }
  }
  return loadCatalogFromDb();
}

/** Admin-only: upsert one entry into the DB. */
export async function upsertExplanation(toolKey: string, exp: ToolExplanation) {
  const payload = {
    tool_key: toolKey,
    what_pt: exp.whatPt,
    what_en: exp.whatEn,
    what_bullets_pt: exp.whatBulletsPt ?? [],
    what_bullets_en: exp.whatBulletsEn ?? [],
    prevents_pt: exp.preventsPt,
    prevents_en: exp.preventsEn,
    prevents_bullets_pt: exp.preventsBulletsPt ?? [],
    prevents_bullets_en: exp.preventsBulletsEn ?? [],
    how_to_pt: exp.howToPt,
    how_to_en: exp.howToEn,
    how_to_bullets_pt: exp.howToBulletsPt ?? [],
    how_to_bullets_en: exp.howToBulletsEn ?? [],
  };
  return supabase.from("tool_explanations").upsert(payload, { onConflict: "tool_key" });
}

/** Admin-only: snapshot full catalog and upload to Storage as catalog.json. */
export async function publishCatalogSnapshot(catalog: ToolExplanationCatalog) {
  const blob = new Blob([JSON.stringify(catalog, null, 2)], { type: "application/json" });
  return supabase.storage
    .from(STORAGE_BUCKET)
    .upload(STORAGE_FILE, blob, { upsert: true, contentType: "application/json", cacheControl: "60" });
}
