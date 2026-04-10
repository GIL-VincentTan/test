/*
  # Add UPDATE and DELETE Policies for Relationship Types
  
  ## Summary
  This migration adds missing UPDATE and DELETE RLS policies for the relationship_types table.
  Currently, only SELECT and INSERT policies exist, which prevents users from editing or deleting relationship types.
  
  ## Changes
  1. Add UPDATE policy for anonymous users
  2. Add UPDATE policy for authenticated users
  3. Add DELETE policy for anonymous users
  4. Add DELETE policy for authenticated users
  
  ## Security
  - Policies allow unrestricted UPDATE and DELETE for configuration management
  - This is appropriate for administrative tables in a trusted application environment
  
  ## Notes
  - These policies complete the CRUD operations for relationship_types
  - Both anonymous and authenticated users can modify data (application-level security)
*/

-- Add UPDATE policies
CREATE POLICY "Anonymous users can update relationship_types"
  ON relationship_types
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update relationship_types"
  ON relationship_types
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Add DELETE policies
CREATE POLICY "Anonymous users can delete relationship_types"
  ON relationship_types
  FOR DELETE
  TO anon
  USING (true);

CREATE POLICY "Authenticated users can delete relationship_types"
  ON relationship_types
  FOR DELETE
  TO authenticated
  USING (true);
