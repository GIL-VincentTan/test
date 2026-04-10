/*
  # Migrate Masterfiles Data and Add Constraints
  
  This migration:
  1. Migrates existing data to new structure
  2. Maps text values to lookup references
  3. Sets default values
  4. Calculates completeness scores
  5. Adds foreign key constraints
*/

-- ============================================================================
-- SECTION 1: MIGRATE EXISTING DATA
-- ============================================================================

-- Copy name to full_legal_name
UPDATE masterfiles SET full_legal_name = name WHERE full_legal_name IS NULL;

-- Migrate master_file_type 'Corporate' to 'C' (Company)
UPDATE masterfiles m
SET master_file_type_id = lv.id
FROM lookup_values lv
JOIN lookup_tables lt ON lv.lookup_table_id = lt.id
WHERE lt.table_name = 'LvMasterFileType'
  AND lv.code = 'C'
  AND m.master_file_type_id IS NULL
  AND (m.master_file_type = 'Corporate' OR m.master_file_type IS NULL);

-- Migrate status to status_id
UPDATE masterfiles m
SET status_id = lv.id
FROM lookup_values lv
JOIN lookup_tables lt ON lv.lookup_table_id = lt.id
WHERE lt.table_name = 'LvMasterFileStatus'
  AND (
    (m.status = 'Active' AND lv.code = 'A') OR
    (m.status = 'Inactive' AND lv.code = 'I') OR
    (m.status = 'Prospect' AND lv.code = 'P')
  )
  AND m.status_id IS NULL;

-- Set default jurisdiction for existing records based on location patterns in name/code
-- Singapore
UPDATE masterfiles m
SET jurisdiction_id = lv.id
FROM lookup_values lv
JOIN lookup_tables lt ON lv.lookup_table_id = lt.id
WHERE lt.table_name = 'LvCountry'
  AND lv.code = 'SG'
  AND m.jurisdiction_id IS NULL
  AND (
    m.name LIKE '%Singapore%' OR 
    m.name LIKE '%Pte Ltd%' OR
    m.name LIKE '%Pte%'
  );

-- Hong Kong
UPDATE masterfiles m
SET jurisdiction_id = lv.id
FROM lookup_values lv
JOIN lookup_tables lt ON lv.lookup_table_id = lt.id
WHERE lt.table_name = 'LvCountry'
  AND lv.code = 'HK'
  AND m.jurisdiction_id IS NULL
  AND m.name LIKE '%Hong Kong%';

-- BVI
UPDATE masterfiles m
SET jurisdiction_id = lv.id
FROM lookup_values lv
JOIN lookup_tables lt ON lv.lookup_table_id = lt.id
WHERE lt.table_name = 'LvCountry'
  AND lv.code = 'BVI'
  AND m.jurisdiction_id IS NULL
  AND m.name LIKE '%BVI%';

-- UK
UPDATE masterfiles m
SET jurisdiction_id = lv.id
FROM lookup_values lv
JOIN lookup_tables lt ON lv.lookup_table_id = lt.id
WHERE lt.table_name = 'LvCountry'
  AND lv.code = 'UK'
  AND m.jurisdiction_id IS NULL
  AND m.name LIKE '%Ltd%';

-- Set default risk rating to Medium for existing records
UPDATE masterfiles m
SET risk_rating_id = lv.id
FROM lookup_values lv
JOIN lookup_tables lt ON lv.lookup_table_id = lt.id
WHERE lt.table_name = 'LvRiskRating'
  AND lv.code = 'M'
  AND m.risk_rating_id IS NULL;

-- Assign relationship managers to existing masterfiles (distribute evenly)
DO $$
DECLARE
  v_user_count integer;
  v_user_ids uuid[];
BEGIN
  SELECT COUNT(*), ARRAY_AGG(id ORDER BY id) 
  INTO v_user_count, v_user_ids
  FROM users WHERE status = 'Active';
  
  IF v_user_count > 0 THEN
    UPDATE masterfiles m
    SET relationship_manager_id = v_user_ids[((row_number - 1) % v_user_count) + 1]
    FROM (
      SELECT id, ROW_NUMBER() OVER (ORDER BY code) as row_number
      FROM masterfiles
      WHERE relationship_manager_id IS NULL
    ) sub
    WHERE m.id = sub.id;
  END IF;
END $$;

-- Set incorporation_date from client_since for companies
UPDATE masterfiles 
SET incorporation_date = client_since 
WHERE incorporation_date IS NULL AND client_since IS NOT NULL;

-- Set business_registration_number from existing code for companies
UPDATE masterfiles
SET business_registration_number = code
WHERE business_registration_number IS NULL AND code IS NOT NULL;

-- Set industry sector from category where available
UPDATE masterfiles
SET industry_sector = category
WHERE industry_sector IS NULL AND category IS NOT NULL;

-- Set tags based on category
UPDATE masterfiles
SET tags = jsonb_build_array(category, master_file_type)
WHERE tags = '[]'::jsonb 
  AND category IS NOT NULL;

-- Calculate initial data_completeness_score
UPDATE masterfiles
SET data_completeness_score = (
  CASE WHEN code IS NOT NULL THEN 5 ELSE 0 END +
  CASE WHEN full_legal_name IS NOT NULL THEN 10 ELSE 0 END +
  CASE WHEN master_file_type_id IS NOT NULL THEN 10 ELSE 0 END +
  CASE WHEN status_id IS NOT NULL THEN 5 ELSE 0 END +
  CASE WHEN jurisdiction_id IS NOT NULL THEN 10 ELSE 0 END +
  CASE WHEN office_email IS NOT NULL THEN 10 ELSE 0 END +
  CASE WHEN office_telephone IS NOT NULL THEN 10 ELSE 0 END +
  CASE WHEN primary_contact_person IS NOT NULL THEN 10 ELSE 0 END +
  CASE WHEN client_since IS NOT NULL THEN 5 ELSE 0 END +
  CASE WHEN risk_rating_id IS NOT NULL THEN 5 ELSE 0 END +
  CASE WHEN relationship_manager_id IS NOT NULL THEN 5 ELSE 0 END +
  CASE WHEN website IS NOT NULL THEN 5 ELSE 0 END +
  CASE WHEN notes IS NOT NULL AND notes != '' THEN 5 ELSE 0 END +
  CASE WHEN incorporation_date IS NOT NULL THEN 5 ELSE 0 END
)
WHERE data_completeness_score = 0;

-- ============================================================================
-- SECTION 2: ADD FOREIGN KEY CONSTRAINTS
-- ============================================================================

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'masterfiles_master_file_type_id_fkey'
  ) THEN
    ALTER TABLE masterfiles 
    ADD CONSTRAINT masterfiles_master_file_type_id_fkey 
    FOREIGN KEY (master_file_type_id) REFERENCES lookup_values(id);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'masterfiles_jurisdiction_id_fkey'
  ) THEN
    ALTER TABLE masterfiles 
    ADD CONSTRAINT masterfiles_jurisdiction_id_fkey 
    FOREIGN KEY (jurisdiction_id) REFERENCES lookup_values(id);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'masterfiles_status_id_fkey'
  ) THEN
    ALTER TABLE masterfiles 
    ADD CONSTRAINT masterfiles_status_id_fkey 
    FOREIGN KEY (status_id) REFERENCES lookup_values(id);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'masterfiles_risk_rating_id_fkey'
  ) THEN
    ALTER TABLE masterfiles 
    ADD CONSTRAINT masterfiles_risk_rating_id_fkey 
    FOREIGN KEY (risk_rating_id) REFERENCES lookup_values(id);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'masterfiles_nationality_id_fkey'
  ) THEN
    ALTER TABLE masterfiles 
    ADD CONSTRAINT masterfiles_nationality_id_fkey 
    FOREIGN KEY (nationality_id) REFERENCES lookup_values(id);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'masterfiles_assigned_group_id_fkey'
  ) THEN
    ALTER TABLE masterfiles 
    ADD CONSTRAINT masterfiles_assigned_group_id_fkey 
    FOREIGN KEY (assigned_group_id) REFERENCES masterfiles(id);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'masterfiles_relationship_manager_id_fkey'
  ) THEN
    ALTER TABLE masterfiles 
    ADD CONSTRAINT masterfiles_relationship_manager_id_fkey 
    FOREIGN KEY (relationship_manager_id) REFERENCES users(id);
  END IF;
END $$;