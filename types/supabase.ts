export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      achievements: {
        Row: {
          criteria: Json | null
          description: string | null
          id: string
          icon: string | null
          name: string | null
        }
        Insert: {
          criteria?: Json | null
          description?: string | null
          id?: string
          icon?: string | null
          name?: string | null
        }
        Update: {
          criteria?: Json | null
          description?: string | null
          id?: string
          icon?: string | null
          name?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          quizzes_completed: number | null
          updated_at: string | null
          username: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          quizzes_completed?: number | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          quizzes_completed?: number | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          correct_answer: number | null
          created_at: string | null
          difficulty: string | null
          explanation: string | null
          id: string
          options: string[] | null
          quiz_id: string | null
          text: string | null
          type: string | null
          code_snippet: string | null
        }
        Insert: {
          correct_answer?: number | null
          created_at?: string | null
          difficulty?: string | null
          explanation?: string | null
          id?: string
          options?: string[] | null
          quiz_id?: string | null
          text?: string | null
          type?: string | null
          code_snippet?: string | null
        }
        Update: {
          correct_answer?: number | null
          created_at?: string | null
          difficulty?: string | null
          explanation?: string | null
          id?: string
          options?: string[] | null
          quiz_id?: string | null
          text?: string | null
          type?: string | null
          code_snippet?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "questions_quiz_id_fkey"
            columns: ["quiz_id"]
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      quizzes: {
        Row: {
          created_at: string | null
          description: string | null
          difficulty: string | null
          id: string
          language: string | null
          time_per_question: number | null
          title: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          difficulty?: string | null
          id?: string
          language?: string | null
          time_per_question?: number | null
          title?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          difficulty?: string | null
          id?: string
          language?: string | null
          time_per_question?: number | null
          title?: string | null
        }
        Relationships: []
      }
      quiz_results: {
        Row: {
          answers: number[] | null
          completed_at: string | null
          id: string
          quiz_id: string | null
          score: number | null
          total_questions: number | null
          user_id: string | null
        }
        Insert: {
          answers?: number[] | null
          completed_at?: string | null
          id?: string
          quiz_id?: string | null
          score?: number | null
          total_questions?: number | null
          user_id?: string | null
        }
        Update: {
          answers?: number[] | null
          completed_at?: string | null
          id?: string
          quiz_id?: string | null
          score?: number | null
          total_questions?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quiz_results_quiz_id_fkey"
            columns: ["quiz_id"]
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_results_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
