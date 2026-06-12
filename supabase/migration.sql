-- ============================================
-- Next-Gen Learning Dashboard — Database Setup
-- ============================================
-- Run this script in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New Query)

-- 1. Create the courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  progress INTEGER NOT NULL CHECK (progress >= 0 AND progress <= 100),
  icon_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Enable Row Level Security
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- 3. Create a policy to allow public reads (for the prototype)
CREATE POLICY "Allow public read access"
  ON courses
  FOR SELECT
  USING (true);

-- 4. Seed the table with mock course data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'Atom'),
  ('TypeScript Mastery', 42, 'FileCode2'),
  ('System Design Fundamentals', 90, 'Network'),
  ('Data Structures & Algorithms', 28, 'BrainCircuit');
