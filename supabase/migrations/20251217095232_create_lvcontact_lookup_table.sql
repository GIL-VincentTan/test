/*
  # Create LvContact Lookup Table
  
  ## Summary
  This migration creates the LvContact lookup table for managing contact types.
  Contact types are categorized by their code prefix:
  - Codes starting with 'T' are Phone types (Mobile, Office, Direct Line)
  - Codes starting with 'E' are Email types (Email Business)
  - Other codes are Other Communication Methods (WhatsApp, Skype, WeChat, Telegram, Website)
  
  ## Changes
  1. Create LvContact lookup table entry
  2. Insert contact type lookup values with specified codes:
     - TM - Mobile (Phone)
     - TO - Office (Phone)
     - TD - Direct Line (Phone)
     - EB - Email Business (Email)
     - WA - WhatsApp (Other)
     - SK - Skype (Other)
     - WC - WeChat (Other)
     - TG - Telegram (Other)
     - WS - Website (Other)
  
  ## Business Rules
  - Contact types starting with 'T' display under Phone Numbers section
  - Contact types starting with 'E' display under Email Addresses section
  - All other contact types display under Other Communication Methods section
  - Users can add new contact types through Configuration > Business Parameters > Lookup Tables
*/

-- Create LvContact lookup table entry
INSERT INTO lookup_tables (table_name, description, user_editable, customized, where_used)
VALUES ('LvContact', 'Contact Type', true, false, 'Masterfiles > Contacts')
ON CONFLICT (table_name) DO NOTHING;

-- Insert contact type lookup values
DO $$
DECLARE
  v_lookup_table_id uuid;
BEGIN
  SELECT id INTO v_lookup_table_id FROM lookup_tables WHERE table_name = 'LvContact';
  
  -- Phone types (prefix: T)
  INSERT INTO lookup_values (lookup_table_id, code, name, sort_order, status)
  VALUES 
    (v_lookup_table_id, 'TM', 'Mobile', 10, 'Active'),
    (v_lookup_table_id, 'TO', 'Office', 20, 'Active'),
    (v_lookup_table_id, 'TD', 'Direct Line', 30, 'Active')
  ON CONFLICT DO NOTHING;
  
  -- Email types (prefix: E)
  INSERT INTO lookup_values (lookup_table_id, code, name, sort_order, status)
  VALUES 
    (v_lookup_table_id, 'EB', 'Email Business', 40, 'Active')
  ON CONFLICT DO NOTHING;
  
  -- Other communication methods
  INSERT INTO lookup_values (lookup_table_id, code, name, sort_order, status)
  VALUES 
    (v_lookup_table_id, 'WA', 'WhatsApp', 50, 'Active'),
    (v_lookup_table_id, 'SK', 'Skype', 60, 'Active'),
    (v_lookup_table_id, 'WC', 'WeChat', 70, 'Active'),
    (v_lookup_table_id, 'TG', 'Telegram', 80, 'Active'),
    (v_lookup_table_id, 'WS', 'Website', 90, 'Active')
  ON CONFLICT DO NOTHING;
END $$;