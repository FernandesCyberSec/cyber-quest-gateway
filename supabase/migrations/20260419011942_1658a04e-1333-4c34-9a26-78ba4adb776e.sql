DROP POLICY IF EXISTS "Public read tool-explanations bucket" ON storage.objects;

CREATE POLICY "Public read tool-explanations catalog file"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'tool-explanations'
    AND name = 'catalog.json'
  );