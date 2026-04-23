import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type CareerProfile = Database["public"]["Tables"]["career_profile"]["Row"];
export type CareerPlatform = Database["public"]["Tables"]["career_platforms"]["Row"];
export type CareerAchievement = Database["public"]["Tables"]["career_achievements"]["Row"];
export type CareerCertification = Database["public"]["Tables"]["career_certifications"]["Row"];
export type CareerProject = Database["public"]["Tables"]["career_projects"]["Row"];
export type CareerEducation = Database["public"]["Tables"]["career_education"]["Row"];
export type CareerExperience = Database["public"]["Tables"]["career_experience"]["Row"];
export type CareerSkill = Database["public"]["Tables"]["career_skills"]["Row"];

export type PublicTable =
  | "career_profile" | "career_platforms" | "career_achievements" | "career_certifications"
  | "career_projects" | "career_education" | "career_experience" | "career_skills";

export async function getMyProfile(userId: string) {
  return supabase.from("career_profile").select("*").eq("user_id", userId).maybeSingle();
}

export async function upsertMyProfile(userId: string, patch: Partial<CareerProfile>) {
  const payload = { ...patch, user_id: userId };
  return supabase.from("career_profile").upsert(payload, { onConflict: "user_id" }).select().single();
}

export async function getPublicProfileBySlug(slug: string): Promise<{ data: CareerProfile | null; error: unknown }> {
  // Reads from a SECURITY INVOKER view that intentionally excludes the
  // `email` column to avoid exposing user emails to anonymous visitors.
  // The view is not in the generated types yet, so we cast through `any`.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const client = supabase as any;
  const { data, error } = await client
    .from("career_profile_public")
    .select("*")
    .eq("public_slug", slug)
    .maybeSingle();
  return { data: (data as CareerProfile | null) ?? null, error };
}

/** Lists rows for a user from a public-readable table (RLS enforces the filter). */
export async function listPublicByUser(table: PublicTable, userId: string) {
  // RLS already restricts to is_public=true for anon readers; adding the filter
  // is a belt-and-braces guard for authenticated owners viewing as recruiter.
  return supabase.from(table).select("*").eq("user_id", userId).eq("is_public", true);
}
