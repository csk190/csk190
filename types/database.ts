export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      passages: {
        Row: {
          id: string
          user_id: string | null
          title: string
          content: string
          topic: string
          difficulty: 'beginner' | 'intermediate' | 'advanced'
          word_count: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          title: string
          content: string
          topic: string
          difficulty: 'beginner' | 'intermediate' | 'advanced'
          word_count: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          title?: string
          content?: string
          topic?: string
          difficulty?: 'beginner' | 'intermediate' | 'advanced'
          word_count?: number
          created_at?: string
        }
      }
      words: {
        Row: {
          id: string
          user_id: string | null
          passage_id: string | null
          word: string
          definition: string
          part_of_speech: string
          example_sentence: string
          mastery_count: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          passage_id?: string | null
          word: string
          definition: string
          part_of_speech: string
          example_sentence: string
          mastery_count?: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          passage_id?: string | null
          word?: string
          definition?: string
          part_of_speech?: string
          example_sentence?: string
          mastery_count?: number
          created_at?: string
        }
      }
      quizzes: {
        Row: {
          id: string
          passage_id: string
          questions: Json
          created_at: string
        }
        Insert: {
          id?: string
          passage_id: string
          questions: Json
          created_at?: string
        }
        Update: {
          id?: string
          passage_id?: string
          questions?: Json
          created_at?: string
        }
      }
      writings: {
        Row: {
          id: string
          user_id: string | null
          passage_id: string
          content: string
          feedback: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          passage_id: string
          content: string
          feedback?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          passage_id?: string
          content?: string
          feedback?: Json | null
          created_at?: string
        }
      }
    }
  }
}
