DROP POLICY "Anyone can submit" ON public.contact_submissions;
CREATE POLICY "Visitors can submit valid enquiries" ON public.contact_submissions
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(email) <= 255
  AND char_length(btrim(project_type)) BETWEEN 1 AND 100
  AND char_length(btrim(message)) BETWEEN 10 AND 3000
  AND (company IS NULL OR char_length(company) <= 150)
  AND (budget_range IS NULL OR char_length(budget_range) <= 100)
);