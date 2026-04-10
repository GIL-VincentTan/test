/*
  # Add Anonymous SELECT Policies for Core Configuration Tables

  1. Changes
    - Add SELECT policies for anonymous users on core configuration tables:
      - users
      - lookup_tables
      - admin_groups
      - user_groups
      - user_roles

  2. Security
    - Allows anonymous users to read core configuration data
    - Required for the frontend configuration pages to display data
    - These tables currently only have policies for authenticated users
*/

-- Add anonymous SELECT policy for users
CREATE POLICY "Anonymous users can view users"
  ON users FOR SELECT
  TO anon
  USING (true);

-- Add anonymous SELECT policy for lookup_tables
CREATE POLICY "Anonymous users can view lookup_tables"
  ON lookup_tables FOR SELECT
  TO anon
  USING (true);

-- Add anonymous SELECT policy for admin_groups
CREATE POLICY "Anonymous users can view admin_groups"
  ON admin_groups FOR SELECT
  TO anon
  USING (true);

-- Add anonymous SELECT policy for user_groups
CREATE POLICY "Anonymous users can view user_groups"
  ON user_groups FOR SELECT
  TO anon
  USING (true);

-- Add anonymous SELECT policy for user_roles
CREATE POLICY "Anonymous users can view user_roles"
  ON user_roles FOR SELECT
  TO anon
  USING (true);
