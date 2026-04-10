/*
  # Master File Management Tables
  
  Creates tables for master file management including:
  - masterfiles: Main table for master file records
  - masterfile_addresses: Junction table linking masterfiles to addresses
  - contacts: Contact information table
  - relations: Universal relations table for all relation types
  - identity_details: Identity document details
  - identity_register: Identity register entries
  
  ## New Tables
  
  ### 1. masterfiles
  - Core master file information
  - Columns: id, code, name, master_file_type, category, status, client_since, primary_contact_person, office_telephone, office_email, website, billing_entity, billing_contact, billing_address, notes, created_at, updated_at, created_by, updated_by
  
  ### 2. masterfile_addresses
  - Links master files to addresses with type and temporal tracking
  - Columns: id, masterfile_id, address_card_id, address_type, effective_date, end_date, is_active, remarks, created_at, updated_at
  
  ### 3. contacts
  - Contact information for individuals
  - Columns: id, entity_type, entity_id, contact_type, salutation, first_name, middle_name, last_name, chinese_name, position, department, office_phone, mobile_phone, email, remarks, is_primary, is_active, created_at, updated_at
  
  ### 4. relations
  - Universal relations table for M/I/S/E relations
  - Columns: id, rel_class, from_entity_type, from_entity_id, to_entity_type, to_entity_id, relationship_type_id, effective_date, end_date, is_active, remarks, created_at, updated_at
  
  ### 5. identity_details
  - Identity document details
  - Columns: id, entity_type, entity_id, identity_type_id, identity_number, issue_date, expiry_date, issuing_country, issuing_authority, remarks, is_primary, created_at, updated_at
  
  ### 6. identity_register
  - Identity register entries
  - Columns: id, entity_type, entity_id, identity_type_id, register_number, register_date, registration_authority, status, remarks, created_at, updated_at
  
  ## Security
  - RLS enabled on all tables
  - Full access policies for authenticated users
*/

-- Create masterfiles table
CREATE TABLE IF NOT EXISTS masterfiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  name text NOT NULL,
  master_file_type text,
  category text,
  status text DEFAULT 'Active',
  client_since date,
  primary_contact_person text,
  office_telephone text,
  office_email text,
  website text,
  billing_entity text,
  billing_contact text,
  billing_address text,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  created_by text,
  updated_by text
);

-- Create masterfile_addresses junction table
CREATE TABLE IF NOT EXISTS masterfile_addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  masterfile_id uuid REFERENCES masterfiles(id) ON DELETE CASCADE,
  address_card_id uuid REFERENCES address_cards(id) ON DELETE CASCADE,
  address_type text NOT NULL,
  effective_date date,
  end_date date,
  is_active boolean DEFAULT true,
  remarks text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL,
  entity_id uuid NOT NULL,
  contact_type text NOT NULL,
  salutation text,
  first_name text NOT NULL,
  middle_name text,
  last_name text NOT NULL,
  chinese_name text,
  position text,
  department text,
  office_phone text,
  mobile_phone text,
  email text,
  remarks text,
  is_primary boolean DEFAULT false,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create universal relations table
CREATE TABLE IF NOT EXISTS relations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rel_class text NOT NULL CHECK (rel_class IN ('M', 'I', 'S', 'E')),
  from_entity_type text NOT NULL,
  from_entity_id uuid NOT NULL,
  to_entity_type text NOT NULL,
  to_entity_id uuid NOT NULL,
  relationship_type_id uuid REFERENCES relationship_types(id),
  effective_date date,
  end_date date,
  is_active boolean DEFAULT true,
  remarks text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create identity_details table
CREATE TABLE IF NOT EXISTS identity_details (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL,
  entity_id uuid NOT NULL,
  identity_type_id uuid REFERENCES identity_types(id),
  identity_number text NOT NULL,
  issue_date date,
  expiry_date date,
  issuing_country text,
  issuing_authority text,
  remarks text,
  is_primary boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create identity_register table
CREATE TABLE IF NOT EXISTS identity_register (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL,
  entity_id uuid NOT NULL,
  identity_type_id uuid REFERENCES identity_types(id),
  register_number text NOT NULL,
  register_date date,
  registration_authority text,
  status text DEFAULT 'Active',
  remarks text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_masterfiles_code ON masterfiles(code);
CREATE INDEX IF NOT EXISTS idx_masterfiles_status ON masterfiles(status);
CREATE INDEX IF NOT EXISTS idx_masterfiles_master_file_type ON masterfiles(master_file_type);
CREATE INDEX IF NOT EXISTS idx_masterfile_addresses_masterfile_id ON masterfile_addresses(masterfile_id);
CREATE INDEX IF NOT EXISTS idx_masterfile_addresses_address_card_id ON masterfile_addresses(address_card_id);
CREATE INDEX IF NOT EXISTS idx_contacts_entity ON contacts(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_contacts_contact_type ON contacts(contact_type);
CREATE INDEX IF NOT EXISTS idx_relations_from_entity ON relations(from_entity_type, from_entity_id);
CREATE INDEX IF NOT EXISTS idx_relations_to_entity ON relations(to_entity_type, to_entity_id);
CREATE INDEX IF NOT EXISTS idx_relations_rel_class ON relations(rel_class);
CREATE INDEX IF NOT EXISTS idx_identity_details_entity ON identity_details(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_identity_register_entity ON identity_register(entity_type, entity_id);

-- Enable Row Level Security
ALTER TABLE masterfiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE masterfile_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE relations ENABLE ROW LEVEL SECURITY;
ALTER TABLE identity_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE identity_register ENABLE ROW LEVEL SECURITY;

-- Create RLS Policies
CREATE POLICY "Users can manage masterfiles"
  ON masterfiles FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can manage masterfile_addresses"
  ON masterfile_addresses FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can manage contacts"
  ON contacts FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can manage relations"
  ON relations FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can manage identity_details"
  ON identity_details FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can manage identity_register"
  ON identity_register FOR ALL
  USING (true)
  WITH CHECK (true);