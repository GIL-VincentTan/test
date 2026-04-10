/*
  # Add MfCode Columns to Masterfile Reference Tables

  ## Overview
  Adds denormalized `mf_code` columns to all tables that reference masterfiles,
  enabling easier identification and querying without constant joins to the masterfiles table.
  The mf_code acts as a human-readable unique identifier alongside the UUID.

  ## Schema Changes

  ### 1. masterfile_addresses
  - Add `mf_code` (text): The masterfile code for quick reference
  - This table always has a masterfile_id, so mf_code will be NOT NULL after backfill

  ### 2. contacts
  - Add `mf_code` (text, nullable): Only populated when entity_type = 'masterfile'
  - Allows quick masterfile identification without joining

  ### 3. relations
  - Add `from_mf_code` (text, nullable): Populated when from_entity_type = 'masterfile'
  - Add `to_mf_code` (text, nullable): Populated when to_entity_type = 'masterfile'
  - Supports bidirectional masterfile relationships

  ### 4. identity_details
  - Add `mf_code` (text, nullable): Only populated when entity_type = 'masterfile'

  ### 5. identity_register
  - Add `mf_code` (text, nullable): Only populated when entity_type = 'masterfile'

  ### 6. masterfiles (self-reference)
  - Add `assigned_group_code` (text, nullable): Code of the assigned group masterfile
  - Denormalizes the assigned_group_id foreign key

  ## Data Backfill
  - Populate all existing records with appropriate mf_code values
  - Use proper type casting for UUID comparisons
  - Backfill runs immediately after column creation

  ## Indexes
  - Create indexes on all new mf_code columns for query performance
  - Enables fast filtering and searching by masterfile code

  ## Constraints
  - Add NOT NULL constraint to masterfile_addresses.mf_code (always required)
  - Other mf_code fields remain nullable (only populated for masterfile entity types)
*/

-- ============================================================================
-- 1. Add mf_code column to masterfile_addresses
-- ============================================================================
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'masterfile_addresses' AND column_name = 'mf_code'
  ) THEN
    ALTER TABLE masterfile_addresses ADD COLUMN mf_code text;
  END IF;
END $$;

-- Backfill masterfile_addresses.mf_code
UPDATE masterfile_addresses ma
SET mf_code = m.code
FROM masterfiles m
WHERE ma.masterfile_id = m.id
  AND ma.mf_code IS NULL;

-- Add NOT NULL constraint after backfill (masterfile_addresses always has a masterfile)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'masterfile_addresses' 
      AND column_name = 'mf_code'
      AND is_nullable = 'YES'
  ) THEN
    ALTER TABLE masterfile_addresses ALTER COLUMN mf_code SET NOT NULL;
  END IF;
END $$;

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_masterfile_addresses_mf_code 
  ON masterfile_addresses(mf_code);

-- ============================================================================
-- 2. Add mf_code column to contacts
-- ============================================================================
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contacts' AND column_name = 'mf_code'
  ) THEN
    ALTER TABLE contacts ADD COLUMN mf_code text;
  END IF;
END $$;

-- Backfill contacts.mf_code (only for entity_type = 'masterfile')
UPDATE contacts c
SET mf_code = m.code
FROM masterfiles m
WHERE c.entity_type = 'masterfile'
  AND c.entity_id = m.id
  AND c.mf_code IS NULL;

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_contacts_mf_code 
  ON contacts(mf_code) WHERE mf_code IS NOT NULL;

-- ============================================================================
-- 3. Add mf_code columns to relations (bidirectional)
-- ============================================================================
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

-- Backfill relations.from_mf_code
UPDATE relations r
SET from_mf_code = m.code
FROM masterfiles m
WHERE r.from_entity_type = 'masterfile'
  AND r.from_entity_id = m.id
  AND r.from_mf_code IS NULL;

-- Backfill relations.to_mf_code
UPDATE relations r
SET to_mf_code = m.code
FROM masterfiles m
WHERE r.to_entity_type = 'masterfile'
  AND r.to_entity_id = m.id
  AND r.to_mf_code IS NULL;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_relations_from_mf_code 
  ON relations(from_mf_code) WHERE from_mf_code IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_relations_to_mf_code 
  ON relations(to_mf_code) WHERE to_mf_code IS NOT NULL;

-- ============================================================================
-- 4. Add mf_code column to identity_details
-- ============================================================================
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'identity_details' AND column_name = 'mf_code'
  ) THEN
    ALTER TABLE identity_details ADD COLUMN mf_code text;
  END IF;
END $$;

-- Backfill identity_details.mf_code
UPDATE identity_details id
SET mf_code = m.code
FROM masterfiles m
WHERE id.entity_type = 'masterfile'
  AND id.entity_id = m.id
  AND id.mf_code IS NULL;

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_identity_details_mf_code 
  ON identity_details(mf_code) WHERE mf_code IS NOT NULL;

-- ============================================================================
-- 5. Add mf_code column to identity_register
-- ============================================================================
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'identity_register' AND column_name = 'mf_code'
  ) THEN
    ALTER TABLE identity_register ADD COLUMN mf_code text;
  END IF;
END $$;

-- Backfill identity_register.mf_code
UPDATE identity_register ir
SET mf_code = m.code
FROM masterfiles m
WHERE ir.entity_type = 'masterfile'
  AND ir.entity_id = m.id
  AND ir.mf_code IS NULL;

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_identity_register_mf_code 
  ON identity_register(mf_code) WHERE mf_code IS NOT NULL;

-- ============================================================================
-- 6. Add assigned_group_code to masterfiles (self-reference)
-- ============================================================================
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'masterfiles' AND column_name = 'assigned_group_code'
  ) THEN
    ALTER TABLE masterfiles ADD COLUMN assigned_group_code text;
  END IF;
END $$;

-- Backfill masterfiles.assigned_group_code
UPDATE masterfiles m1
SET assigned_group_code = m2.code
FROM masterfiles m2
WHERE m1.assigned_group_id = m2.id
  AND m1.assigned_group_code IS NULL;

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_masterfiles_assigned_group_code 
  ON masterfiles(assigned_group_code) WHERE assigned_group_code IS NOT NULL;
