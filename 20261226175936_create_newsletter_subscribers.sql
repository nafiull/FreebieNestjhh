/*
# Create newsletter_subscribers table

1. New Tables
- `newsletter_subscribers`
  - `id` (uuid, primary key, default generated)
  - `email` (text, unique, not null) - subscriber email address
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `newsletter_subscribers`.
- Grant INSERT to `anon, authenticated` only (no read/write of other people's rows).
- INSERT-only policy with server-side email validation: newsletter signups are public
  (no sign-in in this app), but subscribers must never be readable or deletable
  through the public site.
*/

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

GRANT INSERT (email) ON newsletter_subscribers TO anon, authenticated;

DROP POLICY IF EXISTS "anon_can_subscribe" ON newsletter_subscribers;
CREATE POLICY "anon_can_subscribe"
ON newsletter_subscribers FOR INSERT
TO anon, authenticated
WITH CHECK (
  email IS NOT NULL
  AND email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
  AND char_length(email) <= 254
);
