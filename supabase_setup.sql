-- Downtown Radio ("Last Dance '26") — Event Registrations Schema
-- Paste and execute this in the Supabase SQL Editor when connecting your project.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.event_registrations (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  event_slug text NOT NULL DEFAULT 'last-dance-dec-26',
  full_name text NOT NULL,
  email text NOT NULL,
  phone_number text NOT NULL,
  ticket_quantity integer NOT NULL DEFAULT 1 CHECK (ticket_quantity >= 1 AND ticket_quantity <= 5),
  ticket_code text NOT NULL UNIQUE,
  checked_in boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Helpful lookup indexes for gate check-in & analytics
CREATE INDEX IF NOT EXISTS idx_event_registrations_event_slug
  ON public.event_registrations (event_slug);

CREATE INDEX IF NOT EXISTS idx_event_registrations_ticket_code
  ON public.event_registrations (ticket_code);

CREATE INDEX IF NOT EXISTS idx_event_registrations_email
  ON public.event_registrations (email);

-- Enable Row Level Security (RLS)
ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;

-- Policy 1: Allow public/anonymous attendees to register for a free pass
CREATE POLICY "Allow public ticket registration"
  ON public.event_registrations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    ticket_quantity >= 1
    AND ticket_quantity <= 5
    AND length(trim(full_name)) >= 2
  );

-- Policy 2: Allow reading pass confirmation details
-- (In production, you may tighten SELECT to service_role or matching ticket_code RPC)
CREATE POLICY "Allow reading ticket registrations"
  ON public.event_registrations
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Policy 3: Restrict check-in status updates to authenticated/admin staff
CREATE POLICY "Allow authenticated gate check-in updates"
  ON public.event_registrations
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);
