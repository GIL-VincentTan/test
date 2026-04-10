/*
  # Restructure Contacts Table for Communication Methods

  ## Overview
  This migration transforms the contacts table from a person-based structure to a communication methods structure.
  The new structure supports flexible contact types (Phone, Email, WhatsApp, Skype, WeChat, Telegram, Website)
  with each communication method stored as a separate record.

  ## Changes

  ### 1. New Table Structure
  - `id` (uuid, primary key) - Unique identifier
  - `masterfile_id` (uuid, NOT NULL) - Reference to masterfiles table
  - `mf_code` (text) - Denormalized masterfile code for performance
  - `contact_type` (text, NOT NULL) - Type of communication method
  - `contact_value` (text, NOT NULL) - The actual contact value (phone number, email, etc.)
  - `is_preferred` (boolean) - Whether this is a preferred contact method
  - `effective_date` (date, NOT NULL) - When this contact became effective
  - `end_date` (date) - When this contact ended (NULL if still active)
  - `is_active` (boolean) - Whether this contact is currently active
  - `remarks` (text) - Additional notes about this contact
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. Removed Fields
  All person-related fields removed:
  - entity_type, entity_id
  - salutation, first_name, middle_name, last_name, chinese_name
  - position, department
  - office_phone, mobile_phone, email

  ### 3. Constraints
  - Foreign key on masterfile_id
  - Check constraint on contact_type (valid values only)

  ### 4. Indexes
  - Index on masterfile_id for fast lookups
  - Index on contact_type for filtering
  - Index on mf_code for code-based queries

  ### 5. Security
  - RLS enabled with appropriate policies
*/

-- Step 1: Backup existing data (optional - comment out if not needed)
-- This creates a backup table with existing data before restructuring
CREATE TABLE IF NOT EXISTS contacts_backup_20251217 AS
SELECT * FROM contacts;

-- Step 2: Drop existing table and recreate with new structure
DROP TABLE IF EXISTS contacts CASCADE;

-- Step 3: Create new contacts table structure
CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  masterfile_id uuid NOT NULL,
  mf_code text,
  contact_type text NOT NULL CHECK (contact_type IN ('Phone', 'Email', 'WhatsApp', 'Skype', 'WeChat', 'Telegram', 'Website')),
  contact_value text NOT NULL,
  is_preferred boolean DEFAULT false,
  effective_date date NOT NULL DEFAULT CURRENT_DATE,
  end_date date,
  is_active boolean DEFAULT true,
  remarks text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT fk_masterfile FOREIGN KEY (masterfile_id) REFERENCES masterfiles(id) ON DELETE CASCADE,
  CONSTRAINT check_end_date CHECK (end_date IS NULL OR end_date >= effective_date)
);

-- Step 4: Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_contacts_masterfile_id ON contacts(masterfile_id);
CREATE INDEX IF NOT EXISTS idx_contacts_contact_type ON contacts(contact_type);
CREATE INDEX IF NOT EXISTS idx_contacts_mf_code ON contacts(mf_code) WHERE mf_code IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_contacts_is_active ON contacts(is_active);
CREATE INDEX IF NOT EXISTS idx_contacts_is_preferred ON contacts(is_preferred);

-- Step 5: Enable Row Level Security
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Step 6: Create RLS Policies

-- Policy: Allow anonymous users to read all contacts
CREATE POLICY "Allow anonymous users to read contacts"
  ON contacts
  FOR SELECT
  TO anon
  USING (true);

-- Policy: Allow authenticated users to read all contacts
CREATE POLICY "Allow authenticated users to read contacts"
  ON contacts
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Allow authenticated users to insert contacts
CREATE POLICY "Allow authenticated users to insert contacts"
  ON contacts
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Allow authenticated users to update contacts
CREATE POLICY "Allow authenticated users to update contacts"
  ON contacts
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Allow authenticated users to delete contacts
CREATE POLICY "Allow authenticated users to delete contacts"
  ON contacts
  FOR DELETE
  TO authenticated
  USING (true);

-- Step 7: Create trigger to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_contacts_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_contacts_updated_at
  BEFORE UPDATE ON contacts
  FOR EACH ROW
  EXECUTE FUNCTION update_contacts_updated_at();

-- Step 8: Insert sample data for testing
-- This adds a few sample contacts to the first masterfile found

DO $$
DECLARE
  sample_mf_id uuid;
  sample_mf_code text;
BEGIN
  -- Get the first masterfile
  SELECT id, code INTO sample_mf_id, sample_mf_code
  FROM masterfiles
  WHERE code LIKE 'IND-%'
  LIMIT 1;

  -- Only insert if a masterfile was found
  IF sample_mf_id IS NOT NULL THEN
    INSERT INTO contacts (masterfile_id, mf_code, contact_type, contact_value, is_preferred, effective_date, is_active, remarks) VALUES
    (sample_mf_id, sample_mf_code, 'Phone', '+65 6123 4567', true, '2020-03-15', true, 'Main office line'),
    (sample_mf_id, sample_mf_code, 'Email', 'corporate@hsbc.com.sg', true, '2020-03-15', true, 'Primary corporate email'),
    (sample_mf_id, sample_mf_code, 'Phone', '+65 6123 4568', false, '2019-08-22', true, 'Direct line to compliance'),
    (sample_mf_id, sample_mf_code, 'WhatsApp', '+65 9876 5432', false, '2021-11-10', true, 'For urgent matters only');
  END IF;
END $$;
