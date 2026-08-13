/**
 * Career Manager shared helpers.
 *
 * The Career Manager page lives at /carreira and lets authenticated users
 * store their professional profile (interest area, target company, bio)
 * in the RLS-protected public.profiles table.
 */

export const CAREER_AREAS_PT = [
  "SOC / Blue Team",
  "GRC / Compliance",
  "Pentest / Red Team",
  "Incident Response / DFIR",
  "Segurança de Redes",
  "Cloud Security",
  "Segurança OT / ICS",
  "Threat Intelligence / OSINT",
  "Segurança de Aplicações (AppSec)",
  "Gestão de Vulnerabilidades",
];

export const CAREER_AREAS_EN = [
  "SOC / Blue Team",
  "GRC / Compliance",
  "Pentest / Red Team",
  "Incident Response / DFIR",
  "Network Security",
  "Cloud Security",
  "OT / ICS Security",
  "Threat Intelligence / OSINT",
  "Application Security (AppSec)",
  "Vulnerability Management",
];

export interface CareerProfile {
  display_name: string | null;
  bio: string | null;
  area_interesse: string | null;
  empresa_alvo: string | null;
}

export const CAREER_ROUTE = "/carreira";
