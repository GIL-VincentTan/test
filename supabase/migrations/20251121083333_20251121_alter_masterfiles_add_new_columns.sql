/*
  # Alter Masterfiles Table - Add New Columns
  
  Adds new columns to masterfiles table for enhanced functionality:
  - full_legal_name: Replaces generic name field
  - Lookup references: master_file_type_id, jurisdiction_id, status_id, risk_rating_id
  - Individual fields: first_name, middle_name, last_name, date_of_birth, nationality_id
  - Company fields: incorporation_date, business_registration_number, industry_sector, company_size
  - Extended fields: chinese_name, alternative_names, tags (jsonb)
  - References: assigned_group_id (self-ref), relationship_manager_id (users)
  - Metrics: data_completeness_score
*/

-- Add full_legal_name
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'masterfiles' AND column_name = 'full_legal_name'
  ) THEN
    ALTER TABLE masterfiles ADD COLUMN full_legal_name text;
  END IF;
END $$;

-- Add lookup reference columns
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'master_file_type_id') THEN
    ALTER TABLE masterfiles ADD COLUMN master_file_type_id uuid;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'jurisdiction_id') THEN
    ALTER TABLE masterfiles ADD COLUMN jurisdiction_id uuid;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'status_id') THEN
    ALTER TABLE masterfiles ADD COLUMN status_id uuid;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'risk_rating_id') THEN
    ALTER TABLE masterfiles ADD COLUMN risk_rating_id uuid;
  END IF;
END $$;

-- Add individual-specific fields
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'first_name') THEN
    ALTER TABLE masterfiles ADD COLUMN first_name text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'middle_name') THEN
    ALTER TABLE masterfiles ADD COLUMN middle_name text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'last_name') THEN
    ALTER TABLE masterfiles ADD COLUMN last_name text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'date_of_birth') THEN
    ALTER TABLE masterfiles ADD COLUMN date_of_birth date;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'nationality_id') THEN
    ALTER TABLE masterfiles ADD COLUMN nationality_id uuid;
  END IF;
END $$;

-- Add company-specific fields
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'incorporation_date') THEN
    ALTER TABLE masterfiles ADD COLUMN incorporation_date date;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'business_registration_number') THEN
    ALTER TABLE masterfiles ADD COLUMN business_registration_number text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'industry_sector') THEN
    ALTER TABLE masterfiles ADD COLUMN industry_sector text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'company_size') THEN
    ALTER TABLE masterfiles ADD COLUMN company_size text;
  END IF;
END $$;

-- Add extended common fields
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'chinese_name') THEN
    ALTER TABLE masterfiles ADD COLUMN chinese_name text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'alternative_names') THEN
    ALTER TABLE masterfiles ADD COLUMN alternative_names text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'tags') THEN
    ALTER TABLE masterfiles ADD COLUMN tags jsonb DEFAULT '[]';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'assigned_group_id') THEN
    ALTER TABLE masterfiles ADD COLUMN assigned_group_id uuid;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'relationship_manager_id') THEN
    ALTER TABLE masterfiles ADD COLUMN relationship_manager_id uuid;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'masterfiles' AND column_name = 'data_completeness_score') THEN
    ALTER TABLE masterfiles ADD COLUMN data_completeness_score integer DEFAULT 0;
  END IF;
END $$;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_masterfiles_master_file_type_id ON masterfiles(master_file_type_id);
CREATE INDEX IF NOT EXISTS idx_masterfiles_jurisdiction_id ON masterfiles(jurisdiction_id);
CREATE INDEX IF NOT EXISTS idx_masterfiles_status_id ON masterfiles(status_id);
CREATE INDEX IF NOT EXISTS idx_masterfiles_risk_rating_id ON masterfiles(risk_rating_id);
CREATE INDEX IF NOT EXISTS idx_masterfiles_assigned_group_id ON masterfiles(assigned_group_id);
CREATE INDEX IF NOT EXISTS idx_masterfiles_relationship_manager_id ON masterfiles(relationship_manager_id);
CREATE INDEX IF NOT EXISTS idx_masterfiles_tags ON masterfiles USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_masterfiles_full_legal_name ON masterfiles(full_legal_name);