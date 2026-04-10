/*
  # Address Card System Tables Migration
  
  This migration creates the address card management system including address storage,
  usage tracking, and comprehensive audit logging.
  
  ## New Tables Created
  
  ### 1. address_cards
  - Central repository for all addresses with flexible formatting
  - Columns: id, name, address_line_1 through address_line_5, city, state, postal_code, country, formatting, statutory, restricted, status, created_at, updated_at, created_by, updated_by
  - Primary key: id (uuid)
  - Supports up to 5 address lines for international flexibility
  - Includes formatting preferences (postcode-city, postcode-state, etc)
  - Flags for statutory addresses and restricted access
  
  ### 2. address_usage
  - Tracks which entities use which addresses and for what purpose
  - Columns: id, address_card_id, entity_type, entity_id, usage_type, effective_date, end_date, remarks, created_at
  - Primary key: id (uuid)
  - Foreign key: address_card_id references address_cards
  - Supports temporal tracking with effective_date and end_date
  - entity_type can be Entity, Individual, Project, etc
  - usage_type examples: Registered Office, Correspondence, Residential
  
  ### 3. address_audit_log
  - Complete audit trail of all address changes
  - Columns: id, address_card_id, action, old_values, new_values, merge_details, performed_by, performed_at, reason
  - Primary key: id (uuid)
  - Foreign key: address_card_id references address_cards
  - Uses JSONB to store complete before/after snapshots
  - Tracks actions: Created, Updated, Deleted, Merged, Status Changed
  - Includes merge_details for address consolidation tracking
  
  ## Security
  - RLS enabled on all tables
  - Policies created for authenticated user access
  - Anonymous users can view public addresses
  
  ## Notes
  - Address cards are reusable across multiple entities
  - Audit log provides complete change history
  - Supports international address formats
  - Statutory flag for regulatory compliance
  - Restricted flag for confidential addresses
*/

-- Create address_cards table
CREATE TABLE IF NOT EXISTS address_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  address_line_1 text NOT NULL,
  address_line_2 text,
  address_line_3 text,
  address_line_4 text,
  address_line_5 text,
  city text,
  state text,
  postal_code text,
  country text NOT NULL,
  formatting text DEFAULT 'postcode-city',
  statutory boolean DEFAULT false,
  restricted boolean DEFAULT false,
  status text DEFAULT 'Active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  created_by text,
  updated_by text
);

-- Create address_usage table
CREATE TABLE IF NOT EXISTS address_usage (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  address_card_id uuid REFERENCES address_cards(id) ON DELETE CASCADE,
  entity_type text NOT NULL,
  entity_id integer NOT NULL,
  usage_type text NOT NULL,
  effective_date date,
  end_date date,
  remarks text,
  created_at timestamptz DEFAULT now()
);

-- Create address_audit_log table
CREATE TABLE IF NOT EXISTS address_audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  address_card_id uuid REFERENCES address_cards(id) ON DELETE CASCADE,
  action text NOT NULL,
  old_values jsonb,
  new_values jsonb,
  merge_details jsonb,
  performed_by text NOT NULL,
  performed_at timestamptz DEFAULT now(),
  reason text
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_address_cards_country ON address_cards(country);
CREATE INDEX IF NOT EXISTS idx_address_cards_status ON address_cards(status);
CREATE INDEX IF NOT EXISTS idx_address_cards_statutory ON address_cards(statutory);
CREATE INDEX IF NOT EXISTS idx_address_cards_name ON address_cards(name);
CREATE INDEX IF NOT EXISTS idx_address_usage_address_card_id ON address_usage(address_card_id);
CREATE INDEX IF NOT EXISTS idx_address_usage_entity ON address_usage(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_address_usage_usage_type ON address_usage(usage_type);
CREATE INDEX IF NOT EXISTS idx_address_audit_log_address_card_id ON address_audit_log(address_card_id);
CREATE INDEX IF NOT EXISTS idx_address_audit_log_action ON address_audit_log(action);
CREATE INDEX IF NOT EXISTS idx_address_audit_log_performed_at ON address_audit_log(performed_at);

-- Enable Row Level Security
ALTER TABLE address_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE address_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE address_audit_log ENABLE ROW LEVEL SECURITY;

-- Create RLS Policies for authenticated users
CREATE POLICY "Authenticated users can view address_cards"
  ON address_cards FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert address_cards"
  ON address_cards FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update address_cards"
  ON address_cards FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete address_cards"
  ON address_cards FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view address_usage"
  ON address_usage FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert address_usage"
  ON address_usage FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update address_usage"
  ON address_usage FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete address_usage"
  ON address_usage FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view address_audit_log"
  ON address_audit_log FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert address_audit_log"
  ON address_audit_log FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Allow anonymous users to view non-restricted addresses
CREATE POLICY "Anonymous users can view public address_cards"
  ON address_cards FOR SELECT
  TO anon
  USING (restricted = false);