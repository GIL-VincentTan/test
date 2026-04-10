/*
  # Add Missing Anonymous SELECT Policies

  1. Changes
    - Add SELECT policies for anonymous users on:
      - admin_group_members
      - role_permissions
      - user_group_roles

  2. Security
    - Allows anonymous users to read these configuration tables
    - Required for the frontend to display full configuration data
*/

-- Add anonymous SELECT policy for admin_group_members
CREATE POLICY "Anonymous users can view admin_group_members"
  ON admin_group_members FOR SELECT
  TO anon
  USING (true);

-- Add anonymous SELECT policy for role_permissions
CREATE POLICY "Anonymous users can view role_permissions"
  ON role_permissions FOR SELECT
  TO anon
  USING (true);

-- Add anonymous SELECT policy for user_group_roles
CREATE POLICY "Anonymous users can view user_group_roles"
  ON user_group_roles FOR SELECT
  TO anon
  USING (true);
