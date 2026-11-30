CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 8 AND 20),
  model text NOT NULL CHECK (model IN ('Abadá Regata com Viés','Abadá Regata sem Viés','Abadá com Manga')),
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 100000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.quote_requests TO anon, authenticated;
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit quote requests" ON public.quote_requests FOR INSERT TO anon, authenticated WITH CHECK (true);