import { useEffect, useState } from "react";
import { Briefcase, Building2, Loader2, Save, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/shared/hooks/useAuth";
import { useLang } from "@/contexts/LanguageContext";
import { RequireAuth } from "@/shared/components/RequireAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import type { Database } from "@/integrations/supabase/types";

type Profile = Database["public"]["Tables"]["profiles"]["Row"];
type ProfileUpdate = Database["public"]["Tables"]["profiles"]["Update"];

const AREAS_PT = [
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

const AREAS_EN = [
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

function CareerForm() {
  const { user } = useAuth();
  const { t, pick, lang } = useLang();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [area, setArea] = useState("");
  const [empresa, setEmpresa] = useState("");

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .single()
      .then(({ data, error }) => {
        if (error) {
          toast.error(t("Erro ao carregar perfil", "Error loading profile"));
        } else if (data) {
          setProfile(data);
          setDisplayName(data.display_name ?? "");
          setBio(data.bio ?? "");
          setArea((data as unknown as { area_interesse: string | null }).area_interesse ?? "");
          setEmpresa((data as unknown as { empresa_alvo: string | null }).empresa_alvo ?? "");
        }
        setLoading(false);
      });
  }, [user, t]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !profile) return;
    setSaving(true);
    const update: Partial<ProfileUpdate> & { area_interesse?: string | null; empresa_alvo?: string | null } = {
      display_name: displayName.trim() || null,
      bio: bio.trim() || null,
      area_interesse: area.trim() || null,
      empresa_alvo: empresa.trim() || null,
    };
    const { error } = await supabase.from("profiles").update(update as ProfileUpdate).eq("user_id", user.id);
    setSaving(false);
    if (error) {
      toast.error(t("Erro ao guardar perfil", "Error saving profile"));
    } else {
      toast.success(t("Perfil atualizado", "Profile updated"));
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]" role="status">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const suggestions = getSuggestions(area, pick);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">{t("Gestor de Carreira", "Career Manager")}</h1>
        <p className="text-sm text-muted-foreground">
          {t(
            "Define a tua área de interesse e empresa-alvo para receberes sugestões de estudo e certificações alinhadas.",
            "Set your interest area and target company to get aligned study and certification suggestions.",
          )}
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="h-5 w-5 text-primary" />
              {t("Perfil Profissional", "Professional Profile")}
            </CardTitle>
            <CardDescription>
              {t("Informações visíveis apenas para ti", "Information visible only to you")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="displayName">{t("Nome", "Name")}</Label>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={t("O teu nome", "Your name")}
                  maxLength={120}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="area" className="flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5" />
                  {t("Área de interesse", "Interest area")}
                </Label>
                <select
                  id="area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="">{t("Seleciona uma área", "Select an area")}</option>
                  {(lang === "pt" ? AREAS_PT : AREAS_EN).map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="empresa" className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" />
                {t("Empresa-alvo", "Target company")}
              </Label>
              <Input
                id="empresa"
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                placeholder={t("Ex: consultora MSSP, banco, hospital, EDP", "e.g. MSSP consultancy, bank, hospital, utility")}
                maxLength={200}
              />
              <p className="text-xs text-muted-foreground">
                {t("Podes indicar um tipo de organização ou nome específico.", "You can indicate an organization type or specific name.")}
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="bio">{t("Bio / objetivo de carreira", "Bio / career goal")}</Label>
              <Textarea
                id="bio"
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder={t("Descreve o teu objetivo de carreira em 2–3 linhas.", "Describe your career goal in 2–3 lines.")}
                maxLength={500}
              />
            </div>
          </CardContent>
        </Card>

        {suggestions.length > 0 && (
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-base">{t("Sugestões para a tua área", "Suggestions for your area")}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {suggestions.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end">
          <Button type="submit" disabled={saving} className="gap-2">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            <Save className="h-4 w-4" />
            {t("Guardar perfil", "Save profile")}
          </Button>
        </div>
      </form>
    </div>
  );
}

function getSuggestions(area: string, pick: (pt: string, en: string) => string): string[] {
  const map: Record<string, string[]> = {
    "SOC / Blue Team": [
      pick("Estuda Wazuh, Elastic SIEM e Sigma.", "Study Wazuh, Elastic SIEM and Sigma."),
      pick("Pratica Threat Hunting com Sysmon e MITRE ATT&CK.", "Practice Threat Hunting with Sysmon and MITRE ATT&CK."),
      pick("Considera a certificação CompTIA Security+ e depois Blue Team Level 1.", "Consider CompTIA Security+ then Blue Team Level 1."),
    ],
    "GRC / Compliance": [
      pick("Aprofunda ISO 27001:2022, NIS2 e DORA.", "Deepen ISO 27001:2022, NIS2 and DORA."),
      pick("Aprende a fazer SOA, risk assessments e auditorias internas.", "Learn to build SOA, risk assessments and internal audits."),
      pick("Certificações: ISO 27001 Lead Implementer / Auditor.", "Certifications: ISO 27001 Lead Implementer / Auditor."),
    ],
    "Pentest / Red Team": [
      pick("Domina OWASP Top 10, Active Directory attacks e pivoting.", "Master OWASP Top 10, Active Directory attacks and pivoting."),
      pick("Treina em plataformas como Hack The Box e TryHackMe.", "Train on platforms like Hack The Box and TryHackMe."),
      pick("Certificações: eJPT → PNPT → OSCP.", "Certifications: eJPT → PNPT → OSCP."),
    ],
    "Incident Response / DFIR": [
      pick("Estuda cadeias de ataque, análise de memória e logs Windows.", "Study attack chains, memory forensics and Windows logs."),
      pick("Pratica playbooks de ransomware e data breach.", "Practice ransomware and data breach playbooks."),
      pick("Certificações: GCIH, GCFA ou BTL1.", "Certifications: GCIH, GCFA or BTL1."),
    ],
    "Segurança de Redes": [
      pick("Aprofunda TCP/IP, VLANs, firewalls, IDS/IPS e Zero Trust.", "Deepen TCP/IP, VLANs, firewalls, IDS/IPS and Zero Trust."),
      pick("Laboratório: MikroTik / pfSense / Cisco.", "Lab: MikroTik / pfSense / Cisco."),
      pick("Certificações: CCNA, CCNP Security ou PCNSE.", "Certifications: CCNA, CCNP Security or PCNSE."),
    ],
    "Network Security": [
      pick("Deepen TCP/IP, VLANs, firewalls, IDS/IPS and Zero Trust.", "Deepen TCP/IP, VLANs, firewalls, IDS/IPS and Zero Trust."),
      pick("Lab: MikroTik / pfSense / Cisco.", "Lab: MikroTik / pfSense / Cisco."),
      pick("Certifications: CCNA, CCNP Security or PCNSE.", "Certifications: CCNA, CCNP Security or PCNSE."),
    ],
    "Cloud Security": [
      pick("Aprende IAM, logging, network segmentation e CSPM.", "Learn IAM, logging, network segmentation and CSPM."),
      pick("Pratica em AWS/Azure/GCP free tiers.", "Practice on AWS/Azure/GCP free tiers."),
      pick("Certificações: AWS Security Specialty, Azure SC-200, CCSK.", "Certifications: AWS Security Specialty, Azure SC-200, CCSK."),
    ],
    "Segurança OT / ICS": [
      pick("Estuda IEC 62443, Modbus/TCP e segmentação OT/IT.", "Study IEC 62443, Modbus/TCP and OT/IT segmentation."),
      pick("Laboratório: OpenPLC, Conpot e honeypots OT.", "Lab: OpenPLC, Conpot and OT honeypots."),
      pick("Certificações: GICSP ou IEC 62443 Lead Implementer.", "Certifications: GICSP or IEC 62443 Lead Implementer."),
    ],
    "OT / ICS Security": [
      pick("Study IEC 62443, Modbus/TCP and OT/IT segmentation.", "Study IEC 62443, Modbus/TCP and OT/IT segmentation."),
      pick("Lab: OpenPLC, Conpot and OT honeypots.", "Lab: OpenPLC, Conpot and OT honeypots."),
      pick("Certifications: GICSP or IEC 62443 Lead Implementer.", "Certifications: GICSP or IEC 62443 Lead Implementer."),
    ],
    "Threat Intelligence / OSINT": [
      pick("Domina técnicas de reconhecimento passivo e análise de IOCs.", "Master passive reconnaissance and IOC analysis."),
      pick("Usa Maltego, Shodan, theHarvester e MISP.", "Use Maltego, Shodan, theHarvester and MISP."),
      pick("Certificações: SEC487, GOSI.", "Certifications: SEC487, GOSI."),
    ],
    "Segurança de Aplicações (AppSec)": [
      pick("Estuda OWASP ASVS, SAST/DAST e secure code review.", "Study OWASP ASVS, SAST/DAST and secure code review."),
      pick("Pratica em aplicações intencionalmente vulneráveis.", "Practice on intentionally vulnerable apps."),
      pick("Certificações: GWAPT, eWPT, OSWE.", "Certifications: GWAPT, eWPT, OSWE."),
    ],
    "Application Security (AppSec)": [
      pick("Study OWASP ASVS, SAST/DAST and secure code review.", "Study OWASP ASVS, SAST/DAST and secure code review."),
      pick("Practice on intentionally vulnerable apps.", "Practice on intentionally vulnerable apps."),
      pick("Certifications: GWAPT, eWPT, OSWE.", "Certifications: GWAPT, eWPT, OSWE."),
    ],
    "Gestão de Vulnerabilidades": [
      pick("Aprende CVSS, triage, SLAs de patching e relatórios.", "Learn CVSS, triage, patching SLAs and reporting."),
      pick("Usa OpenVAS, Nessus e DefectDojo.", "Use OpenVAS, Nessus and DefectDojo."),
      pick("Certificações: CompTIA Security+, eMAPT.", "Certifications: CompTIA Security+, eMAPT."),
    ],
    "Vulnerability Management": [
      pick("Learn CVSS, triage, patching SLAs and reporting.", "Learn CVSS, triage, patching SLAs and reporting."),
      pick("Use OpenVAS, Nessus and DefectDojo.", "Use OpenVAS, Nessus and DefectDojo."),
      pick("Certifications: CompTIA Security+, eMAPT.", "Certifications: CompTIA Security+, eMAPT."),
    ],
  };
  return map[area] ?? [];
}

export default function CareerManagerPage() {
  return (
    <RequireAuth>
      <CareerForm />
    </RequireAuth>
  );
}
