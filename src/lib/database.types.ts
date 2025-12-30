export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          title: string
          description: string | null
          github_url: string | null
          demo_url: string | null
          image_url: string | null
          category: 'Image' | 'Video' | 'Audio' | 'LLM' | 'Other'
          tools: string[] | null
          user_id: string
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          github_url?: string | null
          demo_url?: string | null
          image_url?: string | null
          category?: 'Image' | 'Video' | 'Audio' | 'LLM' | 'Other'
          tools?: string[] | null
          user_id?: string
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          github_url?: string | null
          demo_url?: string | null
          image_url?: string | null
          category?: 'Image' | 'Video' | 'Audio' | 'LLM' | 'Other'
          tools?: string[] | null
          user_id?: string
          created_at?: string
        }
      }
      votes: {
        Row: {
          id: string
          user_id: string
          project_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string
          project_id?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          project_id?: string
          created_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          content: string
          user_id: string
          project_id: string
          created_at: string
        }
        Insert: {
          id?: string
          content: string
          user_id?: string
          project_id?: string
          created_at?: string
        }
        Update: {
          id?: string
          content?: string
          user_id?: string
          project_id?: string
          created_at?: string
        }
      }
      feedback: {
        Row: {
          id: string
          name: string | null
          email: string | null
          feedback: string
          user_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name?: string | null
          email?: string | null
          feedback: string
          user_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string | null
          email?: string | null
          feedback?: string
          user_id?: string | null
          created_at?: string
        }
      }
    }
  }
}
