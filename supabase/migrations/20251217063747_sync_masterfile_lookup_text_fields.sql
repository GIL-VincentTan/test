/*
  # Sync Masterfile Lookup Text Fields with Lookup Values
  
  This migration synchronizes text fields in the masterfiles table with their corresponding
  lookup_values.code fields for improved query performance and readability.
  
  ## Changes
  
  1. **New Columns Added**
     - `jurisdiction` (text): Stores the code from lookup_values for jurisdiction_id
     - `risk_rating` (text): Stores the code from lookup_values for risk_rating_id
  
  2. **Trigger Function Created**
     - `sync_masterfile_lookup_codes()`: Automatically populates text fields from lookup_values.code
     - Handles all four lookup fields: master_file_type, jurisdiction, status, risk_rating
     - Executes on INSERT and UPDATE operations
  
  3. **Data Backfill**
     - Populates all four text fields for existing records
     - Maps UUID references to their corresponding codes from lookup_values
  
  4. **Indexes**
     - Adds indexes on new text columns for query performance
  
  ## Mapping
  
  - master_file_type_id → master_file_type (e.g., 'I' = Individual, 'C' = Company)
  - jurisdiction_id → jurisdiction (e.g., 'SG' = Singapore, 'HK' = Hong Kong)
  - status_id → status (e.g., 'A' = Active, 'I' = Inactive, 'P' = Prospect)
  - risk_rating_id → risk_rating (e.g., 'L' = Low, 'M' = Medium, 'H' = High)
*/

-- ============================================================================
-- SECTION 1: ADD NEW TEXT COLUMNS
-- ============================================================================

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'masterfiles' AND column_name = 'jurisdiction'
  ) THEN
    ALTER TABLE masterfiles ADD COLUMN jurisdiction text;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'masterfiles' AND column_name = 'risk_rating'
  ) THEN
    ALTER TABLE masterfiles ADD COLUMN risk_rating text;
  END IF;
END $$;

-- ============================================================================
-- SECTION 2: CREATE TRIGGER FUNCTION
-- ============================================================================

CREATE OR REPLACE FUNCTION sync_masterfile_lookup_codes()
RETURNS TRIGGER AS $$
BEGIN
  -- Sync master_file_type from master_file_type_id
  IF NEW.master_file_type_id IS NOT NULL THEN
    SELECT lv.code INTO NEW.master_file_type
    FROM lookup_values lv
    WHERE lv.id = NEW.master_file_type_id;
  ELSE
    NEW.master_file_type := NULL;
  END IF;
  
  -- Sync jurisdiction from jurisdiction_id
  IF NEW.jurisdiction_id IS NOT NULL THEN
    SELECT lv.code INTO NEW.jurisdiction
    FROM lookup_values lv
    WHERE lv.id = NEW.jurisdiction_id;
  ELSE
    NEW.jurisdiction := NULL;
  END IF;
  
  -- Sync status from status_id
  IF NEW.status_id IS NOT NULL THEN
    SELECT lv.code INTO NEW.status
    FROM lookup_values lv
    WHERE lv.id = NEW.status_id;
  ELSE
    NEW.status := NULL;
  END IF;
  
  -- Sync risk_rating from risk_rating_id
  IF NEW.risk_rating_id IS NOT NULL THEN
    SELECT lv.code INTO NEW.risk_rating
    FROM lookup_values lv
    WHERE lv.id = NEW.risk_rating_id;
  ELSE
    NEW.risk_rating := NULL;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- SECTION 3: ATTACH TRIGGERS
-- ============================================================================

-- Drop existing triggers if they exist
DROP TRIGGER IF EXISTS sync_masterfile_lookup_codes_insert ON masterfiles;
DROP TRIGGER IF EXISTS sync_masterfile_lookup_codes_update ON masterfiles;

-- Create INSERT trigger
CREATE TRIGGER sync_masterfile_lookup_codes_insert
  BEFORE INSERT ON masterfiles
  FOR EACH ROW
  EXECUTE FUNCTION sync_masterfile_lookup_codes();

-- Create UPDATE trigger (only fires when ID fields change)
CREATE TRIGGER sync_masterfile_lookup_codes_update
  BEFORE UPDATE ON masterfiles
  FOR EACH ROW
  WHEN (
    NEW.master_file_type_id IS DISTINCT FROM OLD.master_file_type_id OR
    NEW.jurisdiction_id IS DISTINCT FROM OLD.jurisdiction_id OR
    NEW.status_id IS DISTINCT FROM OLD.status_id OR
    NEW.risk_rating_id IS DISTINCT FROM OLD.risk_rating_id
  )
  EXECUTE FUNCTION sync_masterfile_lookup_codes();

-- ============================================================================
-- SECTION 4: BACKFILL EXISTING RECORDS
-- ============================================================================

-- Backfill master_file_type from master_file_type_id
UPDATE masterfiles m
SET master_file_type = lv.code
FROM lookup_values lv
WHERE m.master_file_type_id = lv.id
  AND m.master_file_type_id IS NOT NULL;

-- Backfill jurisdiction from jurisdiction_id
UPDATE masterfiles m
SET jurisdiction = lv.code
FROM lookup_values lv
WHERE m.jurisdiction_id = lv.id
  AND m.jurisdiction_id IS NOT NULL;

-- Backfill status from status_id
UPDATE masterfiles m
SET status = lv.code
FROM lookup_values lv
WHERE m.status_id = lv.id
  AND m.status_id IS NOT NULL;

-- Backfill risk_rating from risk_rating_id
UPDATE masterfiles m
SET risk_rating = lv.code
FROM lookup_values lv
WHERE m.risk_rating_id = lv.id
  AND m.risk_rating_id IS NOT NULL;

-- ============================================================================
-- SECTION 5: CREATE INDEXES
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_masterfiles_jurisdiction ON masterfiles(jurisdiction);
CREATE INDEX IF NOT EXISTS idx_masterfiles_risk_rating ON masterfiles(risk_rating);