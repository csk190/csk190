-- English Reading Practice Database Schema
-- Run this SQL in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Passages table
CREATE TABLE IF NOT EXISTS passages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  topic TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  word_count INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Words table (vocabulary)
CREATE TABLE IF NOT EXISTS words (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  passage_id UUID REFERENCES passages(id) ON DELETE CASCADE,
  word TEXT NOT NULL,
  definition TEXT NOT NULL,
  part_of_speech TEXT NOT NULL,
  example_sentence TEXT NOT NULL,
  mastery_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Quizzes table
CREATE TABLE IF NOT EXISTS quizzes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  passage_id UUID REFERENCES passages(id) ON DELETE CASCADE,
  questions JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Writings table
CREATE TABLE IF NOT EXISTS writings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  passage_id UUID REFERENCES passages(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  feedback JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_passages_user_id ON passages(user_id);
CREATE INDEX IF NOT EXISTS idx_passages_difficulty ON passages(difficulty);
CREATE INDEX IF NOT EXISTS idx_words_user_id ON words(user_id);
CREATE INDEX IF NOT EXISTS idx_words_passage_id ON words(passage_id);
CREATE INDEX IF NOT EXISTS idx_words_mastery ON words(mastery_count);
CREATE INDEX IF NOT EXISTS idx_quizzes_passage_id ON quizzes(passage_id);
CREATE INDEX IF NOT EXISTS idx_writings_user_id ON writings(user_id);
CREATE INDEX IF NOT EXISTS idx_writings_passage_id ON writings(passage_id);

-- Row Level Security (RLS) Policies
ALTER TABLE passages ENABLE ROW LEVEL SECURITY;
ALTER TABLE words ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE writings ENABLE ROW LEVEL SECURITY;

-- Passages policies
CREATE POLICY "Users can view all passages"
  ON passages FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own passages"
  ON passages FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update their own passages"
  ON passages FOR UPDATE
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can delete their own passages"
  ON passages FOR DELETE
  USING (auth.uid() = user_id OR user_id IS NULL);

-- Words policies
CREATE POLICY "Users can view their own words"
  ON words FOR SELECT
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can insert their own words"
  ON words FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update their own words"
  ON words FOR UPDATE
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can delete their own words"
  ON words FOR DELETE
  USING (auth.uid() = user_id OR user_id IS NULL);

-- Quizzes policies
CREATE POLICY "Users can view all quizzes"
  ON quizzes FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert quizzes"
  ON quizzes FOR INSERT
  WITH CHECK (true);

-- Writings policies
CREATE POLICY "Users can view their own writings"
  ON writings FOR SELECT
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can insert their own writings"
  ON writings FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update their own writings"
  ON writings FOR UPDATE
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can delete their own writings"
  ON writings FOR DELETE
  USING (auth.uid() = user_id OR user_id IS NULL);
