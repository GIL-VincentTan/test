/*
  # Update Contacts Table to Use Lookup Codes
  
  ## Summary
  This migration updates the contacts table to use lookup codes instead of full contact type names.
  This enables dynamic contact type management through the LvContact lookup table.
  
  ## Changes
  1. Drop existing CHECK constraint on contact_type column
  2. Add new CHECK constraint to accept lookup codes (TM, TO, TD, EB, WA, SK, WC, TG, WS)
  3. Update existing contact records to use lookup codes
  
  ## Data Migration
  - 'Phone' → 'TM' (Mobile - default phone type)
  - 'Email' → 'EB' (Email Business)
  - 'WhatsApp' → 'WA'
  - 'Skype' → 'SK'
  - 'WeChat' → 'WC'
  - 'Telegram' → 'TG'
  - 'Website' → 'WS'
  
  ## Notes
  - This migration is safe as it preserves all existing data
  - Future contact types can be added via the LvContact lookup table
*/

-- Step 1: Drop existing CHECK constraint
ALTER TABLE contacts DROP CONSTRAINT IF EXISTS contacts_contact_type_check;

-- Step 2: Update existing data to use lookup codes
UPDATE contacts SET contact_type = 'TM' WHERE contact_type = 'Phone';
UPDATE contacts SET contact_type = 'EB' WHERE contact_type = 'Email';
UPDATE contacts SET contact_type = 'WA' WHERE contact_type = 'WhatsApp';
UPDATE contacts SET contact_type = 'SK' WHERE contact_type = 'Skype';
UPDATE contacts SET contact_type = 'WC' WHERE contact_type = 'WeChat';
UPDATE contacts SET contact_type = 'TG' WHERE contact_type = 'Telegram';
UPDATE contacts SET contact_type = 'WS' WHERE contact_type = 'Website';

-- Step 3: Add new CHECK constraint with lookup codes
ALTER TABLE contacts ADD CONSTRAINT contacts_contact_type_check 
CHECK (contact_type IN ('TM', 'TO', 'TD', 'EB', 'WA', 'SK', 'WC', 'TG', 'WS'));