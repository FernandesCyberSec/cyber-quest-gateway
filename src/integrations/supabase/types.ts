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
    PostgrestVersion: "14.18"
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
          metadata: NonNullable<Json>
          outcome: Database["public"]["Enums"]["audit_outcome"]
          target: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor: string
          created_at?: string
          id?: string
          ip?: string | null
          metadata?: NonNullable<Json>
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
          metadata?: NonNullable<Json>
          outcome?: Database["public"]["Enums"]["audit_outcome"]
          target?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          area_interesse: string | null
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string | null
          empresa_alvo: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          area_interesse?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          empresa_alvo?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          area_interesse?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          empresa_alvo?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      security_alert_config: {
        Row: {
          created_at: string
          email_enabled: boolean
          frequency: string
          id: string
          inapp_enabled: boolean
          min_severity: string
          recipients: string[]
          singleton: boolean
          updated_at: string
          updated_by: string | null
          webhook_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_enabled?: boolean
          frequency?: string
          id?: string
          inapp_enabled?: boolean
          min_severity?: string
          recipients?: string[]
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
          webhook_enabled?: boolean
        }
        Update: {
          created_at?: string
          email_enabled?: boolean
          frequency?: string
          id?: string
          inapp_enabled?: boolean
          min_severity?: string
          recipients?: string[]
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
          webhook_enabled?: boolean
        }
        Relationships: []
      }
      security_alert_webhooks: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          id: string
          label: string
          last_delivered_at: string | null
          last_error: string | null
          last_status: number | null
          min_severity: string
          secret: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          label: string
          last_delivered_at?: string | null
          last_error?: string | null
          last_status?: number | null
          min_severity?: string
          secret: string
          updated_at?: string
          url: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          last_delivered_at?: string | null
          last_error?: string | null
          last_status?: number | null
          min_severity?: string
          secret?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      security_memory_drafts: {
        Row: {
          created_at: string
          diff_summary: NonNullable<Json>
          id: string
          proposed_markdown: string
          reason: string
          reviewed_at: string | null
          reviewed_by: string | null
          scan_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diff_summary?: NonNullable<Json>
          id?: string
          proposed_markdown?: string
          reason?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          scan_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          diff_summary?: NonNullable<Json>
          id?: string
          proposed_markdown?: string
          reason?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          scan_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "security_memory_drafts_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "security_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      security_notification_reads: {
        Row: {
          notification_id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          notification_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          notification_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "security_notification_reads_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "security_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      security_notifications: {
        Row: {
          body: string
          created_at: string
          finding_id: string
          id: string
          scan_id: string | null
          scanner: string
          severity: string
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          finding_id: string
          id?: string
          scan_id?: string | null
          scanner: string
          severity: string
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          finding_id?: string
          id?: string
          scan_id?: string | null
          scanner?: string
          severity?: string
          title?: string
        }
        Relationships: []
      }
      security_scans: {
        Row: {
          by_severity: NonNullable<Json>
          created_at: string
          diff_vs_previous: NonNullable<Json>
          findings: NonNullable<Json>
          id: string
          raw: NonNullable<Json>
          scan_run_at: string
          scanner: string
          source: string
          total_findings: number
        }
        ComputedFields: never
        Insert: {
          by_severity?: NonNullable<Json>
          created_at?: string
          diff_vs_previous?: NonNullable<Json>
          findings?: NonNullable<Json>
          id?: string
          raw?: NonNullable<Json>
          scan_run_at?: string
          scanner?: string
          source: string
          total_findings?: number
        }
        Update: {
          by_severity?: NonNullable<Json>
          created_at?: string
          diff_vs_previous?: NonNullable<Json>
          findings?: NonNullable<Json>
          id?: string
          raw?: NonNullable<Json>
          scan_run_at?: string
          scanner?: string
          source?: string
          total_findings?: number
        }
        Relationships: []
      }
      study_progress: {
        Row: {
          state: NonNullable<Json>
          tool_key: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          state?: NonNullable<Json>
          tool_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          state?: NonNullable<Json>
          tool_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tool_explanations: {
        Row: {
          created_at: string
          how_to_bullets_en: NonNullable<Json>
          how_to_bullets_pt: NonNullable<Json>
          how_to_en: string
          how_to_pt: string
          id: string
          prevents_bullets_en: NonNullable<Json>
          prevents_bullets_pt: NonNullable<Json>
          prevents_en: string
          prevents_pt: string
          tool_key: string
          updated_at: string
          updated_by: string | null
          what_bullets_en: NonNullable<Json>
          what_bullets_pt: NonNullable<Json>
          what_en: string
          what_pt: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          how_to_bullets_en?: NonNullable<Json>
          how_to_bullets_pt?: NonNullable<Json>
          how_to_en?: string
          how_to_pt?: string
          id?: string
          prevents_bullets_en?: NonNullable<Json>
          prevents_bullets_pt?: NonNullable<Json>
          prevents_en?: string
          prevents_pt?: string
          tool_key: string
          updated_at?: string
          updated_by?: string | null
          what_bullets_en?: NonNullable<Json>
          what_bullets_pt?: NonNullable<Json>
          what_en?: string
          what_pt?: string
        }
        Update: {
          created_at?: string
          how_to_bullets_en?: NonNullable<Json>
          how_to_bullets_pt?: NonNullable<Json>
          how_to_en?: string
          how_to_pt?: string
          id?: string
          prevents_bullets_en?: NonNullable<Json>
          prevents_bullets_pt?: NonNullable<Json>
          prevents_en?: string
          prevents_pt?: string
          tool_key?: string
          updated_at?: string
          updated_by?: string | null
          what_bullets_en?: NonNullable<Json>
          what_bullets_pt?: NonNullable<Json>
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
        ComputedFields: never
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
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      log_audit_event: {
        Args: {
          _action: string
          _metadata?: Json
          _outcome?: Database["public"]["Enums"]["audit_outcome"]
          _target: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      audit_outcome: "success" | "warning" | "failure"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
    },
  },
} as const
