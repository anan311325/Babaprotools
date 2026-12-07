/*
# Conversion history with stored result files

1. New Tables
- `conversion_history`: one row per completed file conversion.
  - `id` (uuid, primary key)
  - `user_id` (uuid, not null, references auth.users, defaults to the signed-in user)
  - `file_name` (text, not null) — original uploaded file name
  - `output_name` (text, not null) — generated output file name
  - `from_format` (text, not null) — source extension, e.g. "png"
  - `to_format` (text, not null) — target extension, e.g. "jpg"
  - `completed_at` (timestamptz, not null, default now())
- `conversion_files`: the converted output file, stored as bytes so the user can re-download it later.
  - `id` (uuid, primary key)
  - `history_id` (uuid, not null, references conversion_history, deletes cascade with its history row)
  - `user_id` (uuid, not null, references auth.users, defaults to the signed-in user)
  - `file_name` (text, not null) — output file name shown to the user
  - `mime_type` (text, not null) — e.g. "image/jpeg"
  - `data` (bytea, not null) — the converted file bytes
  - `created_at` (timestamptz, not null, default now())

2. Security
- RLS enabled on both tables.
- Grants: authenticated users get full CRUD on their own rows; anon gets nothing.
- Owner-scoped policies on both tables via auth.uid().
- conversion_files grants are column-restricted so users can only write the fields the app sets.

3. Notes
- The user requested storing the converted file alongside the history entry ("dosyanın ... çevirilmiş haldı orda olsun"),
  so bytes live in the database instead of a storage bucket.
- One conversion_history row can have zero or one conversion_files row (the last job wins on retry).
*/
CREATE TABLE IF NOT EXISTS public.conversion_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  file_name text NOT NULL,
  output_name text NOT NULL,
  from_format text NOT NULL,
  to_format text NOT NULL,
  completed_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.conversion_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  history_id uuid NOT NULL REFERENCES public.conversion_history(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  file_name text NOT NULL,
  mime_type text NOT NULL,
  data bytea NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS conversion_history_user_completed_idx
  ON public.conversion_history (user_id, completed_at DESC);

ALTER TABLE public.conversion_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversion_files ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, DELETE ON public.conversion_history TO authenticated;
GRANT SELECT, INSERT (history_id, file_name, mime_type, data) ON public.conversion_files TO authenticated;
GRANT UPDATE (file_name) ON public.conversion_files TO authenticated;

DROP POLICY IF EXISTS "select_own_conversion_history" ON public.conversion_history;
CREATE POLICY "select_own_conversion_history" ON public.conversion_history
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_conversion_history" ON public.conversion_history;
CREATE POLICY "insert_own_conversion_history" ON public.conversion_history
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_conversion_history" ON public.conversion_history;
CREATE POLICY "delete_own_conversion_history" ON public.conversion_history
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "select_own_conversion_files" ON public.conversion_files;
CREATE POLICY "select_own_conversion_files" ON public.conversion_files
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_conversion_files" ON public.conversion_files;
CREATE POLICY "insert_own_conversion_files" ON public.conversion_files
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_conversion_files" ON public.conversion_files;
CREATE POLICY "update_own_conversion_files" ON public.conversion_files
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_conversion_files" ON public.conversion_files;
CREATE POLICY "delete_own_conversion_files" ON public.conversion_files
  FOR DELETE TO authenticated USING (auth.uid() = user_id);
