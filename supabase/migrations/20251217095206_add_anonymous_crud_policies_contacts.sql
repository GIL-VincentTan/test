/*
  # Add Full Anonymous Access to Contacts Table
  
  ## Summary
  This migration adds INSERT, UPDATE, and DELETE policies for anonymous users on the contacts table.
  The contacts table already has SELECT policy for anonymous users from the previous migration.
  
  ## Changes
  1. Add INSERT policy for anonymous users
  2. Add UPDATE policy for anonymous users
  3. Add DELETE policy for anonymous users
  
  ## Security Notes
  - All anonymous users can perform full CRUD operations on contacts
  - This is intentional for seamless user experience without authentication
*/

-- Policy: Allow anonymous users to insert contacts
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
    AND tablename = 'contacts' 
    AND policyname = 'Allow anonymous users to insert contacts'
  ) THEN
    CREATE POLICY "Allow anonymous users to insert contacts"
      ON contacts
      FOR INSERT
      TO anon
      WITH CHECK (true);
  END IF;
END $$;

-- Policy: Allow anonymous users to update contacts
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
    AND tablename = 'contacts' 
    AND policyname = 'Allow anonymous users to update contacts'
  ) THEN
    CREATE POLICY "Allow anonymous users to update contacts"
      ON contacts
      FOR UPDATE
      TO anon
      USING (true)
      WITH CHECK (true);
  END IF;
END $$;

-- Policy: Allow anonymous users to delete contacts
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
    AND tablename = 'contacts' 
    AND policyname = 'Allow anonymous users to delete contacts'
  ) THEN
    CREATE POLICY "Allow anonymous users to delete contacts"
      ON contacts
      FOR DELETE
      TO anon
      USING (true);
  END IF;
END $$;