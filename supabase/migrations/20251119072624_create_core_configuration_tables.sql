/*
  # Core Configuration Tables Migration
  
  This migration creates the foundational configuration tables for the entity management system.
  
  ## New Tables Created
  
  ### 1. users
  - Stores user account information
  - Columns: id, first_name, last_name, email, phone, department, profile_photo_url, user_group_id, status, login_enabled, two_factor_enabled, last_password_change, last_login, created_at, updated_at
  - Primary key: id (uuid)
  - Foreign key: user_group_id references user_groups
  
  ### 2. admin_groups
  - Stores administrative groups for entity assignments
  - Columns: id, group_name, description, created_at, updated_at
  - Primary key: id (uuid)
  
  ### 3. admin_group_members
  - Junction table linking users to admin groups with entity assignments
  - Columns: id, admin_group_id, user_id, assigned_entities, created_at
  - Primary key: id (uuid)
  - Foreign keys: admin_group_id, user_id
  
  ### 4. user_groups
  - Defines user groups with role collections
  - Columns: id, group_name, description, created_at, updated_at
  - Primary key: id (uuid)
  
  ### 5. user_roles
  - Defines individual roles in the system
  - Columns: id, role_name, description, created_at, updated_at
  - Primary key: id (uuid)
  
  ### 6. user_group_roles
  - Junction table linking user groups to roles
  - Columns: id, user_group_id, user_role_id, created_at
  - Primary key: id (uuid)
  - Foreign keys: user_group_id, user_role_id
  
  ### 7. role_permissions
  - Stores granular permissions for each role by screen
  - Columns: id, user_role_id, screen_name, can_view, can_edit, can_delete, created_at
  - Primary key: id (uuid)
  - Foreign key: user_role_id
  
  ### 8. lookup_tables
  - Metadata about lookup/reference tables
  - Columns: id, table_name, description, user_editable, customized, where_used, created_at, updated_at
  - Primary key: id (uuid)
  
  ### 9. lookup_values
  - Values for lookup tables (countries, statuses, etc)
  - Columns: id, lookup_table_id, code, name, status, sort_order, created_at, updated_at
  - Primary key: id (uuid)
  - Foreign key: lookup_table_id
  
  ### 10. relationship_types
  - Defines types of relationships between entities and individuals
  - Columns: id, type_code, description, class, is_active, created_at, updated_at
  - Primary key: id (uuid)
  
  ### 11. identity_types
  - Defines types of identification documents
  - Columns: id, type_code, description, for_individuals, for_entities, is_active, created_at, updated_at
  - Primary key: id (uuid)
  
  ### 12. entity_types
  - Defines legal entity types by jurisdiction
  - Columns: id, jurisdiction, type_code, description, legal_form, is_active, created_at, updated_at
  - Primary key: id (uuid)
  
  ## Security
  - RLS enabled on all tables
  - Policies created for authenticated user access
  
  ## Notes
  - Tables are created in dependency order
  - All timestamps use timestamptz with default now()
  - UUIDs use gen_random_uuid() as default
*/

-- Create user_groups first (referenced by users)
CREATE TABLE IF NOT EXISTS user_groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text,
  department text,
  profile_photo_url text,
  user_group_id uuid REFERENCES user_groups(id),
  status text DEFAULT 'Active',
  login_enabled boolean DEFAULT true,
  two_factor_enabled boolean DEFAULT false,
  last_password_change timestamptz,
  last_login timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create admin_groups
CREATE TABLE IF NOT EXISTS admin_groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create admin_group_members
CREATE TABLE IF NOT EXISTS admin_group_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_group_id uuid REFERENCES admin_groups(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  assigned_entities text,
  created_at timestamptz DEFAULT now()
);

-- Create user_roles
CREATE TABLE IF NOT EXISTS user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role_name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create user_group_roles junction table
CREATE TABLE IF NOT EXISTS user_group_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_group_id uuid REFERENCES user_groups(id) ON DELETE CASCADE,
  user_role_id uuid REFERENCES user_roles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_group_id, user_role_id)
);

-- Create role_permissions
CREATE TABLE IF NOT EXISTS role_permissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_role_id uuid REFERENCES user_roles(id) ON DELETE CASCADE,
  screen_name text NOT NULL,
  can_view boolean DEFAULT false,
  can_edit boolean DEFAULT false,
  can_delete boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create lookup_tables
CREATE TABLE IF NOT EXISTS lookup_tables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  table_name text UNIQUE NOT NULL,
  description text,
  user_editable boolean DEFAULT true,
  customized boolean DEFAULT false,
  where_used text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create lookup_values
CREATE TABLE IF NOT EXISTS lookup_values (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lookup_table_id uuid REFERENCES lookup_tables(id) ON DELETE CASCADE,
  code text NOT NULL,
  name text NOT NULL,
  status text DEFAULT 'Active',
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create relationship_types
CREATE TABLE IF NOT EXISTS relationship_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type_code text UNIQUE NOT NULL,
  description text NOT NULL,
  class text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create identity_types
CREATE TABLE IF NOT EXISTS identity_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type_code text UNIQUE NOT NULL,
  description text NOT NULL,
  for_individuals boolean DEFAULT true,
  for_entities boolean DEFAULT false,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create entity_types
CREATE TABLE IF NOT EXISTS entity_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  jurisdiction text NOT NULL,
  type_code text NOT NULL,
  description text NOT NULL,
  legal_form text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(jurisdiction, type_code)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_user_group_id ON users(user_group_id);
CREATE INDEX IF NOT EXISTS idx_admin_group_members_admin_group_id ON admin_group_members(admin_group_id);
CREATE INDEX IF NOT EXISTS idx_admin_group_members_user_id ON admin_group_members(user_id);
CREATE INDEX IF NOT EXISTS idx_user_group_roles_user_group_id ON user_group_roles(user_group_id);
CREATE INDEX IF NOT EXISTS idx_user_group_roles_user_role_id ON user_group_roles(user_role_id);
CREATE INDEX IF NOT EXISTS idx_role_permissions_user_role_id ON role_permissions(user_role_id);
CREATE INDEX IF NOT EXISTS idx_lookup_values_lookup_table_id ON lookup_values(lookup_table_id);
CREATE INDEX IF NOT EXISTS idx_lookup_values_code ON lookup_values(code);
CREATE INDEX IF NOT EXISTS idx_entity_types_jurisdiction ON entity_types(jurisdiction);

-- Enable Row Level Security
ALTER TABLE user_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_group_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE lookup_tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE lookup_values ENABLE ROW LEVEL SECURITY;
ALTER TABLE relationship_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE identity_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE entity_types ENABLE ROW LEVEL SECURITY;

-- Create RLS Policies for authenticated users
CREATE POLICY "Authenticated users can view user_groups"
  ON user_groups FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view users"
  ON users FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view admin_groups"
  ON admin_groups FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view admin_group_members"
  ON admin_group_members FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view user_roles"
  ON user_roles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view user_group_roles"
  ON user_group_roles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view role_permissions"
  ON role_permissions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view lookup_tables"
  ON lookup_tables FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view lookup_values"
  ON lookup_values FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view relationship_types"
  ON relationship_types FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view identity_types"
  ON identity_types FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view entity_types"
  ON entity_types FOR SELECT
  TO authenticated
  USING (true);

-- Allow anonymous access for public data
CREATE POLICY "Anonymous users can view lookup_values"
  ON lookup_values FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anonymous users can view relationship_types"
  ON relationship_types FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anonymous users can view identity_types"
  ON identity_types FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anonymous users can view entity_types"
  ON entity_types FOR SELECT
  TO anon
  USING (true);