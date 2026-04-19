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

/** Fetch the current user's profile (or null if not yet created). */
export async function getMyProfile(userId: string) {
  return supabase.from("career_profile").select("*").eq("user_id", userId).maybeSingle();
}

export async function upsertMyProfile(userId: string, patch: Partial<CareerProfile>) {
  const payload = { ...patch, user_id: userId };
  return supabase.from("career_profile").upsert(payload, { onConflict: "user_id" }).select().single();
}

/** Public (recruiter) view — uses RLS public-read policies. */
export async function getPublicProfileBySlug(slug: string) {
  return supabase.from("career_profile").select("*").eq("public_slug", slug).eq("is_public", true).maybeSingle();
}

export async function listPublicByUser<T extends keyof Database["public"]["Tables"]>(
  table: T,
  userId: string,
) {
  return supabase.from(table).select("*").eq("user_id", userId).eq("is_public", true);
}
