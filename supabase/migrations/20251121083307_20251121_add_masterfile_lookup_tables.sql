/*
  # Add Lookup Tables for Masterfiles
  
  Creates lookup tables and values for:
  - LvMasterFileType: Master file types
  - LvMasterFileStatus: Master file statuses  
  - LvRiskRating: Risk ratings
  - LvCountry: Countries (additional values)
*/

-- Create LvMasterFileType lookup table
INSERT INTO lookup_tables (table_name, description, user_editable, customized, where_used)
VALUES ('LvMasterFileType', 'Master File Type', true, false, 'Masterfiles > General')
ON CONFLICT (table_name) DO NOTHING;

-- Insert lookup values for Master File Type
DO $$
DECLARE
  v_lookup_table_id uuid;
BEGIN
  SELECT id INTO v_lookup_table_id FROM lookup_tables WHERE table_name = 'LvMasterFileType';
  
  INSERT INTO lookup_values (lookup_table_id, code, name, sort_order, status)
  VALUES 
    (v_lookup_table_id, 'C', 'Company', 10, 'Active'),
    (v_lookup_table_id, 'T', 'Trust', 20, 'Active'),
    (v_lookup_table_id, 'F', 'Fund', 30, 'Active'),
    (v_lookup_table_id, 'P', 'Project', 40, 'Active'),
    (v_lookup_table_id, 'L', 'Client', 50, 'Active'),
    (v_lookup_table_id, 'I', 'Individual', 60, 'Active')
  ON CONFLICT DO NOTHING;
END $$;

-- Create LvMasterFileStatus lookup table
INSERT INTO lookup_tables (table_name, description, user_editable, customized, where_used)
VALUES ('LvMasterFileStatus', 'Master File Status', true, false, 'Masterfiles > General')
ON CONFLICT (table_name) DO NOTHING;

-- Insert lookup values for Master File Status
DO $$
DECLARE
  v_lookup_table_id uuid;
BEGIN
  SELECT id INTO v_lookup_table_id FROM lookup_tables WHERE table_name = 'LvMasterFileStatus';
  
  INSERT INTO lookup_values (lookup_table_id, code, name, sort_order, status)
  VALUES 
    (v_lookup_table_id, 'A', 'Active', 10, 'Active'),
    (v_lookup_table_id, 'I', 'Inactive', 20, 'Active'),
    (v_lookup_table_id, 'P', 'Pending', 30, 'Active'),
    (v_lookup_table_id, 'D', 'Dormant', 40, 'Active'),
    (v_lookup_table_id, 'X', 'Struck Off', 50, 'Active')
  ON CONFLICT DO NOTHING;
END $$;

-- Create LvRiskRating lookup table
INSERT INTO lookup_tables (table_name, description, user_editable, customized, where_used)
VALUES ('LvRiskRating', 'Risk Rating', true, false, 'Masterfiles > General, Compliance')
ON CONFLICT (table_name) DO NOTHING;

-- Insert lookup values for Risk Rating
DO $$
DECLARE
  v_lookup_table_id uuid;
BEGIN
  SELECT id INTO v_lookup_table_id FROM lookup_tables WHERE table_name = 'LvRiskRating';
  
  INSERT INTO lookup_values (lookup_table_id, code, name, sort_order, status)
  VALUES 
    (v_lookup_table_id, 'H', 'High', 10, 'Active'),
    (v_lookup_table_id, 'M', 'Medium', 20, 'Active'),
    (v_lookup_table_id, 'L', 'Low', 30, 'Active')
  ON CONFLICT DO NOTHING;
END $$;

-- Create LvCountry lookup table (if not exists)
INSERT INTO lookup_tables (table_name, description, user_editable, customized, where_used)
VALUES ('LvCountry', 'Countries and Jurisdictions', true, false, 'Masterfiles, Entities, Addresses')
ON CONFLICT (table_name) DO NOTHING;

-- Add additional countries
DO $$
DECLARE
  v_lookup_table_id uuid;
BEGIN
  SELECT id INTO v_lookup_table_id FROM lookup_tables WHERE table_name = 'LvCountry';
  
  INSERT INTO lookup_values (lookup_table_id, code, name, sort_order, status)
  VALUES 
    (v_lookup_table_id, 'HK', 'Hong Kong', 20, 'Active'),
    (v_lookup_table_id, 'BVI', 'British Virgin Islands', 30, 'Active'),
    (v_lookup_table_id, 'UK', 'United Kingdom', 40, 'Active'),
    (v_lookup_table_id, 'US', 'United States', 50, 'Active'),
    (v_lookup_table_id, 'MY', 'Malaysia', 60, 'Active'),
    (v_lookup_table_id, 'CN', 'China', 70, 'Active'),
    (v_lookup_table_id, 'KY', 'Cayman Islands', 80, 'Active'),
    (v_lookup_table_id, 'CH', 'Switzerland', 90, 'Active'),
    (v_lookup_table_id, 'AU', 'Australia', 100, 'Active')
  ON CONFLICT DO NOTHING;
END $$;