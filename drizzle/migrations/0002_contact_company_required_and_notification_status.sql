ALTER TABLE public.contact_submissions
  ADD COLUMN notification_status text NOT NULL DEFAULT 'pending',
  ADD COLUMN notified_at timestamptz,
  ADD COLUMN notification_attempts integer NOT NULL DEFAULT 0,
  ADD COLUMN notification_claimed_at timestamptz,
  ADD COLUMN notification_error text,
  ADD COLUMN claim_token_hash text;

ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_notification_status_chk CHECK (notification_status IN ('pending','sending','sent','failed')),
  ADD CONSTRAINT contact_company_required_chk CHECK (company IS NOT NULL AND char_length(btrim(company)) BETWEEN 1 AND 150);

-- Visitors no longer insert directly; all inserts go through the checked function below.
REVOKE INSERT ON public.contact_submissions FROM anon, authenticated;
DROP POLICY "Visitors can submit valid enquiries" ON public.contact_submissions;
CREATE POLICY "Visitors can submit valid enquiries" ON public.contact_submissions
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(email) <= 255
  AND char_length(btrim(project_type)) BETWEEN 1 AND 100
  AND char_length(btrim(message)) BETWEEN 10 AND 3000
  AND company IS NOT NULL AND char_length(btrim(company)) BETWEEN 1 AND 150
  AND (budget_range IS NULL OR char_length(budget_range) <= 100)
  AND notification_status = 'pending' AND notified_at IS NULL
);

CREATE OR REPLACE FUNCTION public.submit_contact_enquiry(
  p_name text, p_email text, p_company text, p_project_type text, p_budget_range text, p_message text)
RETURNS TABLE (enquiry_id uuid, claim_token text)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_token text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
        v_id uuid;
BEGIN
  IF p_name IS NULL OR char_length(btrim(p_name)) NOT BETWEEN 1 AND 100
     OR p_email IS NULL OR p_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR char_length(p_email) > 255
     OR p_company IS NULL OR char_length(btrim(p_company)) NOT BETWEEN 1 AND 150
     OR p_project_type IS NULL OR char_length(btrim(p_project_type)) NOT BETWEEN 1 AND 100
     OR p_message IS NULL OR char_length(btrim(p_message)) NOT BETWEEN 10 AND 3000
     OR (p_budget_range IS NOT NULL AND char_length(p_budget_range) > 100) THEN
    RAISE EXCEPTION 'invalid_enquiry';
  END IF;
  INSERT INTO public.contact_submissions (name, email, company, project_type, budget_range, message, claim_token_hash)
  VALUES (btrim(p_name), btrim(p_email), btrim(p_company), btrim(p_project_type), NULLIF(btrim(p_budget_range), ''), btrim(p_message),
          encode(sha256(convert_to(v_token, 'UTF8')), 'hex'))
  RETURNING id INTO v_id;
  RETURN QUERY SELECT v_id, v_token;
END $$;

-- Atomically claims the right to send the alert. Only one caller can win; sent enquiries can never be claimed again.
CREATE OR REPLACE FUNCTION public.claim_contact_notification(p_id uuid, p_token text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_claimed uuid;
BEGIN
  UPDATE public.contact_submissions
  SET notification_status = 'sending', notification_claimed_at = now(), notification_attempts = notification_attempts + 1
  WHERE id = p_id
    AND claim_token_hash = encode(sha256(convert_to(coalesce(p_token, ''), 'UTF8')), 'hex')
    AND notification_attempts < 3
    AND (notification_status IN ('pending','failed')
         OR (notification_status = 'sending' AND notification_claimed_at < now() - interval '10 minutes'))
  RETURNING id INTO v_claimed;
  RETURN v_claimed IS NOT NULL;
END $$;

CREATE OR REPLACE FUNCTION public.complete_contact_notification(p_id uuid, p_token text, p_success boolean, p_error text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_done uuid;
BEGIN
  UPDATE public.contact_submissions
  SET notification_status = CASE WHEN p_success THEN 'sent' ELSE 'failed' END,
      notified_at = CASE WHEN p_success THEN now() ELSE NULL END,
      notification_error = CASE WHEN p_success THEN NULL ELSE left(p_error, 500) END
  WHERE id = p_id AND notification_status = 'sending'
    AND claim_token_hash = encode(sha256(convert_to(coalesce(p_token, ''), 'UTF8')), 'hex')
  RETURNING id INTO v_done;
  RETURN v_done IS NOT NULL;
END $$;

REVOKE EXECUTE ON FUNCTION public.submit_contact_enquiry(text,text,text,text,text,text) FROM public;
REVOKE EXECUTE ON FUNCTION public.claim_contact_notification(uuid,text) FROM public;
REVOKE EXECUTE ON FUNCTION public.complete_contact_notification(uuid,text,boolean,text) FROM public;
GRANT EXECUTE ON FUNCTION public.submit_contact_enquiry(text,text,text,text,text,text) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.claim_contact_notification(uuid,text) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.complete_contact_notification(uuid,text,boolean,text) TO anon, authenticated, service_role;