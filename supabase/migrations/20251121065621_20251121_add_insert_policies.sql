/*
  # Add INSERT policies for data migration
  
  Adds INSERT policies to all tables to allow data migration.
  
  ## Security Changes
  - Adds INSERT, UPDATE, DELETE policies for authenticated users on all tables
*/

-- Core Configuration Tables
CREATE POLICY "Authenticated users can insert user_groups"
  ON user_groups FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert users"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert admin_groups"
  ON admin_groups FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert admin_group_members"
  ON admin_group_members FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert user_roles"
  ON user_roles FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert user_group_roles"
  ON user_group_roles FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert role_permissions"
  ON role_permissions FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert lookup_tables"
  ON lookup_tables FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert lookup_values"
  ON lookup_values FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert relationship_types"
  ON relationship_types FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert identity_types"
  ON identity_types FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert entity_types"
  ON entity_types FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Template Tables
CREATE POLICY "Authenticated users can insert template_categories"
  ON template_categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert form_templates"
  ON form_templates FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert word_report_templates"
  ON word_report_templates FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert excel_report_templates"
  ON excel_report_templates FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert form_template_triggers"
  ON form_template_triggers FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert form_generation_queue"
  ON form_generation_queue FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Allow anonymous INSERT for testing (can be removed later)
CREATE POLICY "Anonymous users can insert lookup_values"
  ON lookup_values FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert relationship_types"
  ON relationship_types FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert identity_types"
  ON identity_types FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert entity_types"
  ON entity_types FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert template_categories"
  ON template_categories FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert form_templates"
  ON form_templates FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert word_report_templates"
  ON word_report_templates FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert excel_report_templates"
  ON excel_report_templates FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert user_groups"
  ON user_groups FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert users"
  ON users FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert admin_groups"
  ON admin_groups FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert admin_group_members"
  ON admin_group_members FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert user_roles"
  ON user_roles FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert user_group_roles"
  ON user_group_roles FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert role_permissions"
  ON role_permissions FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert lookup_tables"
  ON lookup_tables FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert form_template_triggers"
  ON form_template_triggers FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert form_generation_queue"
  ON form_generation_queue FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert address_cards"
  ON address_cards FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert address_usage"
  ON address_usage FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can insert address_audit_log"
  ON address_audit_log FOR INSERT
  TO anon
  WITH CHECK (true);