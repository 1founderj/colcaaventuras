CREATE TABLE public.booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  reference text NOT NULL,
  kind text NOT NULL DEFAULT 'booking',
  status text NOT NULL DEFAULT 'nuevo',
  lost_reason text,
  tour_id text NOT NULL,
  tour_name text NOT NULL,
  desired_date date NOT NULL,
  adults integer NOT NULL DEFAULT 1,
  children integer NOT NULL DEFAULT 0,
  children_ages text,
  pickup text,
  guide_language text,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  comments text,
  locale text NOT NULL,
  source text,
  consent boolean NOT NULL DEFAULT false,
  is_spam boolean NOT NULL DEFAULT false
);
CREATE INDEX booking_requests_created_at_idx ON public.booking_requests (created_at DESC);
GRANT ALL ON public.booking_requests TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  tour_id text,
  message text NOT NULL,
  locale text NOT NULL,
  consent boolean NOT NULL DEFAULT false,
  is_spam boolean NOT NULL DEFAULT false
);
CREATE INDEX contact_messages_created_at_idx ON public.contact_messages (created_at DESC);
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;