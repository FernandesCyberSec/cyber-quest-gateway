export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      audit_events: {
        Row: {
          action: string
          actor: string
          created_at: string
          id: string
          ip: string | null
          metadata: Json
          outcome: Database["public"]["Enums"]["audit_outcome"]
          target: string
          user_id: string
        }
        Insert: {
          action: string
          actor: string
          created_at?: string
          id?: string
          ip?: string | null
          metadata?: Json
          outcome?: Database["public"]["Enums"]["audit_outcome"]
          target: string
          user_id: string
        }
        Update: {
          action?: string
          actor?: string
          created_at?: string
          id?: string
          ip?: string | null
          metadata?: Json
          outcome?: Database["public"]["Enums"]["audit_outcome"]
          target?: string
          user_id?: string
        }
        Relationships: []
      }
      career_achievements: {
        Row: {
          category: Database["public"]["Enums"]["career_achievement_category"]
          completed_at: string | null
          created_at: string
          difficulty: Database["public"]["Enums"]["career_difficulty"]
          id: string
          is_public: boolean
          name: string
          notes: string | null
          platform_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          category?: Database["public"]["Enums"]["career_achievement_category"]
          completed_at?: string | null
          created_at?: string
          difficulty?: Database["public"]["Enums"]["career_difficulty"]
          id?: string
          is_public?: boolean
          name: string
          notes?: string | null
          platform_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: Database["public"]["Enums"]["career_achievement_category"]
          completed_at?: string | null
          created_at?: string
          difficulty?: Database["public"]["Enums"]["career_difficulty"]
          id?: string
          is_public?: boolean
          name?: string
          notes?: string | null
          platform_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "career_achievements_platform_id_fkey"
            columns: ["platform_id"]
            isOneToOne: false
            referencedRelation: "career_platforms"
            referencedColumns: ["id"]
          },
        ]
      }
      career_certifications: {
        Row: {
          badge_url: string | null
          completed_at: string | null
          cpe_credits: number | null
          created_at: string
          id: string
          is_public: boolean
          issuer: string | null
          name: string
          status: Database["public"]["Enums"]["career_cert_status"]
          updated_at: string
          user_id: string
          validity_years: number | null
        }
        Insert: {
          badge_url?: string | null
          completed_at?: string | null
          cpe_credits?: number | null
          created_at?: string
          id?: string
          is_public?: boolean
          issuer?: string | null
          name: string
          status?: Database["public"]["Enums"]["career_cert_status"]
          updated_at?: string
          user_id: string
          validity_years?: number | null
        }
        Update: {
          badge_url?: string | null
          completed_at?: string | null
          cpe_credits?: number | null
          created_at?: string
          id?: string
          is_public?: boolean
          issuer?: string | null
          name?: string
          status?: Database["public"]["Enums"]["career_cert_status"]
          updated_at?: string
          user_id?: string
          validity_years?: number | null
        }
        Relationships: []
      }
      career_education: {
        Row: {
          area: string | null
          course: string
          created_at: string
          id: string
          institution: string | null
          is_public: boolean
          status: Database["public"]["Enums"]["career_education_status"]
          updated_at: string
          user_id: string
          year_end: number | null
          year_start: number | null
        }
        Insert: {
          area?: string | null
          course: string
          created_at?: string
          id?: string
          institution?: string | null
          is_public?: boolean
          status?: Database["public"]["Enums"]["career_education_status"]
          updated_at?: string
          user_id: string
          year_end?: number | null
          year_start?: number | null
        }
        Update: {
          area?: string | null
          course?: string
          created_at?: string
          id?: string
          institution?: string | null
          is_public?: boolean
          status?: Database["public"]["Enums"]["career_education_status"]
          updated_at?: string
          user_id?: string
          year_end?: number | null
          year_start?: number | null
        }
        Relationships: []
      }
      career_experience: {
        Row: {
          company: string | null
          created_at: string
          date_end: string | null
          date_start: string | null
          description: string | null
          id: string
          is_public: boolean
          kind: Database["public"]["Enums"]["career_experience_kind"]
          role_title: string
          skills: string[]
          updated_at: string
          user_id: string
        }
        Insert: {
          company?: string | null
          created_at?: string
          date_end?: string | null
          date_start?: string | null
          description?: string | null
          id?: string
          is_public?: boolean
          kind?: Database["public"]["Enums"]["career_experience_kind"]
          role_title: string
          skills?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          company?: string | null
          created_at?: string
          date_end?: string | null
          date_start?: string | null
          description?: string | null
          id?: string
          is_public?: boolean
          kind?: Database["public"]["Enums"]["career_experience_kind"]
          role_title?: string
          skills?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      career_platforms: {
        Row: {
          badge: string | null
          created_at: string
          id: string
          is_public: boolean
          kind: Database["public"]["Enums"]["career_platform_kind"]
          profile_url: string | null
          rank: string | null
          rooms_completed: number
          score: number | null
          start_date: string | null
          updated_at: string
          user_id: string
          username: string | null
        }
        Insert: {
          badge?: string | null
          created_at?: string
          id?: string
          is_public?: boolean
          kind: Database["public"]["Enums"]["career_platform_kind"]
          profile_url?: string | null
          rank?: string | null
          rooms_completed?: number
          score?: number | null
          start_date?: string | null
          updated_at?: string
          user_id: string
          username?: string | null
        }
        Update: {
          badge?: string | null
          created_at?: string
          id?: string
          is_public?: boolean
          kind?: Database["public"]["Enums"]["career_platform_kind"]
          profile_url?: string | null
          rank?: string | null
          rooms_completed?: number
          score?: number | null
          start_date?: string | null
          updated_at?: string
          user_id?: string
          username?: string | null
        }
        Relationships: []
      }
      career_profile: {
        Row: {
          available_freelance: boolean
          available_internship: boolean
          available_junior: boolean
          avatar_url: string | null
          bio: string | null
          created_at: string
          email: string | null
          full_name: string | null
          github_url: string | null
          id: string
          is_public: boolean
          linkedin_url: string | null
          location: string | null
          public_slug: string | null
          title: string | null
          updated_at: string
          user_id: string
          years_experience: number
        }
        Insert: {
          available_freelance?: boolean
          available_internship?: boolean
          available_junior?: boolean
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          github_url?: string | null
          id?: string
          is_public?: boolean
          linkedin_url?: string | null
          location?: string | null
          public_slug?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
          years_experience?: number
        }
        Update: {
          available_freelance?: boolean
          available_internship?: boolean
          available_junior?: boolean
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          github_url?: string | null
          id?: string
          is_public?: boolean
          linkedin_url?: string | null
          location?: string | null
          public_slug?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
          years_experience?: number
        }
        Relationships: []
      }
      career_projects: {
        Row: {
          category: Database["public"]["Enums"]["career_project_category"]
          created_at: string
          demo_url: string | null
          description: string | null
          featured: boolean
          id: string
          is_public: boolean
          project_date: string | null
          repo_url: string | null
          sort_order: number
          status: Database["public"]["Enums"]["career_project_status"]
          title: string
          tools: string[]
          updated_at: string
          user_id: string
        }
        Insert: {
          category?: Database["public"]["Enums"]["career_project_category"]
          created_at?: string
          demo_url?: string | null
          description?: string | null
          featured?: boolean
          id?: string
          is_public?: boolean
          project_date?: string | null
          repo_url?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["career_project_status"]
          title: string
          tools?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: Database["public"]["Enums"]["career_project_category"]
          created_at?: string
          demo_url?: string | null
          description?: string | null
          featured?: boolean
          id?: string
          is_public?: boolean
          project_date?: string | null
          repo_url?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["career_project_status"]
          title?: string
          tools?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      career_skills: {
        Row: {
          category: Database["public"]["Enums"]["career_skill_category"]
          created_at: string
          id: string
          is_public: boolean
          level: Database["public"]["Enums"]["career_skill_level"]
          name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          category?: Database["public"]["Enums"]["career_skill_category"]
          created_at?: string
          id?: string
          is_public?: boolean
          level?: Database["public"]["Enums"]["career_skill_level"]
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: Database["public"]["Enums"]["career_skill_category"]
          created_at?: string
          id?: string
          is_public?: boolean
          level?: Database["public"]["Enums"]["career_skill_level"]
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      report_drafts: {
        Row: {
          created_at: string
          data: Json
          id: string
          template: Database["public"]["Enums"]["report_template"]
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          data?: Json
          id?: string
          template: Database["public"]["Enums"]["report_template"]
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: Json
          id?: string
          template?: Database["public"]["Enums"]["report_template"]
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tool_explanations: {
        Row: {
          created_at: string
          how_to_bullets_en: Json
          how_to_bullets_pt: Json
          how_to_en: string
          how_to_pt: string
          id: string
          prevents_bullets_en: Json
          prevents_bullets_pt: Json
          prevents_en: string
          prevents_pt: string
          tool_key: string
          updated_at: string
          updated_by: string | null
          what_bullets_en: Json
          what_bullets_pt: Json
          what_en: string
          what_pt: string
        }
        Insert: {
          created_at?: string
          how_to_bullets_en?: Json
          how_to_bullets_pt?: Json
          how_to_en?: string
          how_to_pt?: string
          id?: string
          prevents_bullets_en?: Json
          prevents_bullets_pt?: Json
          prevents_en?: string
          prevents_pt?: string
          tool_key: string
          updated_at?: string
          updated_by?: string | null
          what_bullets_en?: Json
          what_bullets_pt?: Json
          what_en?: string
          what_pt?: string
        }
        Update: {
          created_at?: string
          how_to_bullets_en?: Json
          how_to_bullets_pt?: Json
          how_to_en?: string
          how_to_pt?: string
          id?: string
          prevents_bullets_en?: Json
          prevents_bullets_pt?: Json
          prevents_en?: string
          prevents_pt?: string
          tool_key?: string
          updated_at?: string
          updated_by?: string | null
          what_bullets_en?: Json
          what_bullets_pt?: Json
          what_en?: string
          what_pt?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      career_profile_public: {
        Row: {
          available_freelance: boolean | null
          available_internship: boolean | null
          available_junior: boolean | null
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          full_name: string | null
          github_url: string | null
          id: string | null
          is_public: boolean | null
          linkedin_url: string | null
          location: string | null
          public_slug: string | null
          title: string | null
          updated_at: string | null
          user_id: string | null
          years_experience: number | null
        }
        Insert: {
          available_freelance?: boolean | null
          available_internship?: boolean | null
          available_junior?: boolean | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          full_name?: string | null
          github_url?: string | null
          id?: string | null
          is_public?: boolean | null
          linkedin_url?: string | null
          location?: string | null
          public_slug?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
          years_experience?: number | null
        }
        Update: {
          available_freelance?: boolean | null
          available_internship?: boolean | null
          available_junior?: boolean | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          full_name?: string | null
          github_url?: string | null
          id?: string | null
          is_public?: boolean | null
          linkedin_url?: string | null
          location?: string | null
          public_slug?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
          years_experience?: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      audit_outcome: "success" | "warning" | "failure"
      career_achievement_category:
        | "pentest"
        | "osint"
        | "forensics"
        | "blueteam"
        | "grc"
        | "web"
        | "crypto"
        | "other"
      career_cert_status: "planned" | "studying" | "completed"
      career_difficulty: "easy" | "medium" | "hard" | "insane"
      career_education_status: "ongoing" | "completed"
      career_experience_kind:
        | "employment"
        | "internship"
        | "volunteer"
        | "freelance"
      career_platform_kind:
        | "tryhackme"
        | "hackthebox"
        | "letsdefend"
        | "blueteamlabs"
        | "other"
      career_project_category:
        | "secops"
        | "grc"
        | "osint"
        | "forensics"
        | "pentest"
        | "blueteam"
        | "dev"
        | "other"
      career_project_status: "in_progress" | "completed"
      career_skill_category:
        | "technical"
        | "framework"
        | "tool"
        | "soft"
        | "language"
      career_skill_level:
        | "beginner"
        | "basic"
        | "intermediate"
        | "advanced"
        | "expert"
      report_template:
        | "rgpd_dpia"
        | "iso27001_soa"
        | "nis2_incident"
        | "bia"
        | "incident_response"
        | "vulnerability_assessment"
        | "threat_hunt"
        | "pentest_engagement"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      audit_outcome: ["success", "warning", "failure"],
      career_achievement_category: [
        "pentest",
        "osint",
        "forensics",
        "blueteam",
        "grc",
        "web",
        "crypto",
        "other",
      ],
      career_cert_status: ["planned", "studying", "completed"],
      career_difficulty: ["easy", "medium", "hard", "insane"],
      career_education_status: ["ongoing", "completed"],
      career_experience_kind: [
        "employment",
        "internship",
        "volunteer",
        "freelance",
      ],
      career_platform_kind: [
        "tryhackme",
        "hackthebox",
        "letsdefend",
        "blueteamlabs",
        "other",
      ],
      career_project_category: [
        "secops",
        "grc",
        "osint",
        "forensics",
        "pentest",
        "blueteam",
        "dev",
        "other",
      ],
      career_project_status: ["in_progress", "completed"],
      career_skill_category: [
        "technical",
        "framework",
        "tool",
        "soft",
        "language",
      ],
      career_skill_level: [
        "beginner",
        "basic",
        "intermediate",
        "advanced",
        "expert",
      ],
      report_template: [
        "rgpd_dpia",
        "iso27001_soa",
        "nis2_incident",
        "bia",
        "incident_response",
        "vulnerability_assessment",
        "threat_hunt",
        "pentest_engagement",
      ],
    },
  },
} as const
