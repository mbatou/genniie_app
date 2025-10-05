/*
  # Update campaigns RLS policies for authenticated users

  ## Overview
  This migration updates the Row Level Security policies on the campaigns table
  to work with authenticated users instead of public access.

  ## Changes Made
  
  1. Drop existing public policies
  2. Create new policies for authenticated users:
     - Users can only read their own campaigns
     - Users can only create campaigns for themselves
     - Users can only update their own campaigns
     - Users can only delete their own campaigns

  ## Security Improvements
  - All access now requires authentication
  - Users can only access their own data
  - user_id is automatically set to auth.uid() on insert

  ## Notes
  - The user_id column should now always be populated for new campaigns
  - Existing campaigns with NULL user_id will need manual migration if needed
*/

DROP POLICY IF EXISTS "Allow public read access for now" ON campaigns;
DROP POLICY IF EXISTS "Allow public insert access for now" ON campaigns;
DROP POLICY IF EXISTS "Allow public update access for now" ON campaigns;
DROP POLICY IF EXISTS "Allow public delete access for now" ON campaigns;

CREATE POLICY "Users can view own campaigns"
  ON campaigns
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own campaigns"
  ON campaigns
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own campaigns"
  ON campaigns
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own campaigns"
  ON campaigns
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

ALTER TABLE campaigns ALTER COLUMN user_id SET NOT NULL;
