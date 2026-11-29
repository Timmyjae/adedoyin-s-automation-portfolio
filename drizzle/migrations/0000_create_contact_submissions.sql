CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  company text CHECK (char_length(company) <= 150),
  project_type text NOT NULL CHECK (char_length(project_type) <= 100),
  budget_range text CHECK (char_length(budget_range) <= 100),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 3000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_submissions TO anon, authenticated;
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit" ON public.contact_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE INDEX contact_submissions_email_created_idx ON public.contact_submissions (email, created_at DESC);

CREATE OR REPLACE FUNCTION public.contact_rate_limit()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF (SELECT count(*) FROM public.contact_submissions
      WHERE lower(email) = lower(NEW.email) AND created_at > now() - interval '1 hour') >= 5 THEN
    RAISE EXCEPTION 'rate_limited';
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.contact_rate_limit() FROM public, anon, authenticated;
CREATE TRIGGER contact_rate_limit_trg BEFORE INSERT ON public.contact_submissions
FOR EACH ROW EXECUTE FUNCTION public.contact_rate_limit();