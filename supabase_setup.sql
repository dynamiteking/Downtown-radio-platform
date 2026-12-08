-- Downtown Radio ("Last Dance '26") — Event Registrations Schema
-- Executed / ready for Supabase SQL Editor

CREATE TABLE IF NOT EXISTS public.event_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_slug text NOT NULL DEFAULT 'last-dance-dec-26',
  full_name text NOT NULL,
  email text NOT NULL,
  phone_number text NOT NULL,
  ticket_quantity integer NOT NULL DEFAULT 1 CHECK (ticket_quantity >= 1 AND ticket_quantity <= 10),
  ticket_code text UNIQUE NOT NULL,
  checked_in boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public ticket registration"
  ON public.event_registrations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated admin read"
  ON public.event_registrations
  FOR SELECT
  TO authenticated
  USING (true);
