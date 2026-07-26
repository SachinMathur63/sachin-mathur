
DO $$
DECLARE t text;
BEGIN
  FOR t IN SELECT unnest(ARRAY['projects','certifications','experiences','education','site_settings']) LOOP
    BEGIN
      EXECUTE format('ALTER TABLE public.%I REPLICA IDENTITY FULL', t);
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', t);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;
  END LOOP;
END $$;
