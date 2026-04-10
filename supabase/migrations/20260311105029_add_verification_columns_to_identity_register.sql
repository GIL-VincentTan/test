/*
  # Add verification columns to identity_register

  1. Modified Tables
    - `identity_register`
      - `verified_by` (text) - Name of the person who verified the register
      - `verification_date` (date) - Date when verification was performed
      - `verification_method` (text) - Method of verification (Documentary, Non-Documentary, Enhanced)

  2. Notes
    - These columns support the compliance verification workflow
    - Registers with status 'Pending' can be reviewed and verified, which populates these fields
    - Bulk verification sets all selected pending registers to Active with current date
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'identity_register' AND column_name = 'verified_by'
  ) THEN
    ALTER TABLE identity_register ADD COLUMN verified_by text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'identity_register' AND column_name = 'verification_date'
  ) THEN
    ALTER TABLE identity_register ADD COLUMN verification_date date;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'identity_register' AND column_name = 'verification_method'
  ) THEN
    ALTER TABLE identity_register ADD COLUMN verification_method text;
  END IF;
END $$;
