/*
  # Restructure Relations Table (v2)

  ## Changes Made

  1. Data Cleanup
    - Delete relations with invalid entity references
    - Clear existing relations data to start fresh with proper data

  2. Schema Changes
    - Drop columns: from_entity_type, to_entity_type (no longer needed)
    - Add columns: from_mf_code, to_mf_code (for denormalized lookup)
    - Update rel_class constraint to support matching relationship_types.class
    - Add foreign key constraints for from_entity_id and to_entity_id to masterfiles table

  3. Data Integrity
    - Add function to validate rel_class matches relationship_types.class
    - Add trigger to enforce class matching on insert/update

  4. Security
    - Add anonymous CRUD policies for relations table
    - Enable RLS
*/

-- First, clean up existing relations data with invalid references
DELETE FROM relations
WHERE to_entity_id NOT IN (SELECT id FROM masterfiles)
   OR from_entity_id NOT IN (SELECT id FROM masterfiles);

-- Add new columns if they don't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'relations' AND column_name = 'from_mf_code'
  ) THEN
    ALTER TABLE relations ADD COLUMN from_mf_code text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'relations' AND column_name = 'to_mf_code'
  ) THEN
    ALTER TABLE relations ADD COLUMN to_mf_code text;
  END IF;
END $$;

-- Populate mf_code columns from masterfiles table for existing valid data
UPDATE relations r
SET from_mf_code = m.code
FROM masterfiles m
WHERE r.from_entity_id = m.id
  AND r.from_mf_code IS NULL;

UPDATE relations r
SET to_mf_code = m.code
FROM masterfiles m
WHERE r.to_entity_id = m.id
  AND r.to_mf_code IS NULL;

-- Drop old columns if they exist
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'relations' AND column_name = 'from_entity_type'
  ) THEN
    ALTER TABLE relations DROP COLUMN from_entity_type;
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'relations' AND column_name = 'to_entity_type'
  ) THEN
    ALTER TABLE relations DROP COLUMN to_entity_type;
  END IF;
END $$;

-- Add foreign key constraints if they don't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE constraint_name = 'relations_from_entity_id_fkey'
  ) THEN
    ALTER TABLE relations
    ADD CONSTRAINT relations_from_entity_id_fkey
    FOREIGN KEY (from_entity_id) REFERENCES masterfiles(id) ON DELETE CASCADE;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE constraint_name = 'relations_to_entity_id_fkey'
  ) THEN
    ALTER TABLE relations
    ADD CONSTRAINT relations_to_entity_id_fkey
    FOREIGN KEY (to_entity_id) REFERENCES masterfiles(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Create function to validate rel_class matches relationship_type.class
CREATE OR REPLACE FUNCTION validate_relation_class()
RETURNS TRIGGER AS $$
BEGIN
  -- Check if the rel_class matches the relationship_type's class
  IF NEW.relationship_type_id IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1 FROM relationship_types
      WHERE id = NEW.relationship_type_id
      AND class = NEW.rel_class
    ) THEN
      RAISE EXCEPTION 'rel_class % does not match relationship_type class', NEW.rel_class;
    END IF;
  END IF;

  -- Auto-populate mf_code columns if not provided
  IF NEW.from_mf_code IS NULL THEN
    SELECT code INTO NEW.from_mf_code FROM masterfiles WHERE id = NEW.from_entity_id;
  END IF;

  IF NEW.to_mf_code IS NULL THEN
    SELECT code INTO NEW.to_mf_code FROM masterfiles WHERE id = NEW.to_entity_id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop trigger if it exists and recreate
DROP TRIGGER IF EXISTS validate_relation_class_trigger ON relations;

CREATE TRIGGER validate_relation_class_trigger
  BEFORE INSERT OR UPDATE ON relations
  FOR EACH ROW
  EXECUTE FUNCTION validate_relation_class();

-- Add anonymous CRUD policies for relations if they don't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'relations' AND policyname = 'Allow anonymous select on relations'
  ) THEN
    CREATE POLICY "Allow anonymous select on relations"
      ON relations FOR SELECT
      TO anon
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'relations' AND policyname = 'Allow anonymous insert on relations'
  ) THEN
    CREATE POLICY "Allow anonymous insert on relations"
      ON relations FOR INSERT
      TO anon
      WITH CHECK (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'relations' AND policyname = 'Allow anonymous update on relations'
  ) THEN
    CREATE POLICY "Allow anonymous update on relations"
      ON relations FOR UPDATE
      TO anon
      USING (true)
      WITH CHECK (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'relations' AND policyname = 'Allow anonymous delete on relations'
  ) THEN
    CREATE POLICY "Allow anonymous delete on relations"
      ON relations FOR DELETE
      TO anon
      USING (true);
  END IF;
END $$;

-- Enable RLS if not already enabled
ALTER TABLE relations ENABLE ROW LEVEL SECURITY;