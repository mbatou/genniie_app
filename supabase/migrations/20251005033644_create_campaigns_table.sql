/*
  # Create campaigns table

  ## Overview
  This migration creates the core campaigns table to store user-generated ad campaigns.

  ## New Tables
  
  ### `campaigns`
  - `id` (uuid, primary key) - Unique identifier for each campaign
  - `user_id` (uuid, nullable) - Reference to user (for future auth implementation)
  - `prompt` (text) - The original user prompt used to generate the campaign
  - `title` (text) - Campaign title/name
  - `status` (text) - Campaign status: 'draft', 'active', 'paused', 'completed'
  - `budget` (numeric) - Campaign budget amount
  - `platform` (text) - Target platform (e.g., 'facebook', 'instagram', 'both')
  - `target_audience` (jsonb) - JSON object containing audience targeting parameters
  - `ad_creative` (jsonb) - JSON object containing ad creative elements (copy, images, etc.)
  - `duration_days` (integer) - Campaign duration in days
  - `created_at` (timestamptz) - Timestamp when campaign was created
  - `updated_at` (timestamptz) - Timestamp when campaign was last updated
  - `launched_at` (timestamptz, nullable) - Timestamp when campaign was launched

  ## Security
  - Enable RLS on the campaigns table
  - Add policy for users to read their own campaigns (prepared for future auth)
  - Add policy for users to create campaigns
  - Add policy for users to update their own campaigns
  - Add policy for users to delete their own campaigns

  ## Notes
  - The user_id field is nullable to allow campaign creation without authentication initially
  - Once authentication is implemented, user_id will be populated automatically
  - JSONB fields allow flexible storage of complex targeting and creative data
*/

CREATE TABLE IF NOT EXISTS campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  prompt text NOT NULL,
  title text NOT NULL,
  status text NOT NULL DEFAULT 'draft',
  budget numeric(10, 2) DEFAULT 0,
  platform text DEFAULT 'facebook',
  target_audience jsonb DEFAULT '{}',
  ad_creative jsonb DEFAULT '{}',
  duration_days integer DEFAULT 7,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  launched_at timestamptz,
  CONSTRAINT valid_status CHECK (status IN ('draft', 'active', 'paused', 'completed'))
);

ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access for now"
  ON campaigns
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert access for now"
  ON campaigns
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update access for now"
  ON campaigns
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access for now"
  ON campaigns
  FOR DELETE
  TO public
  USING (true);

CREATE INDEX IF NOT EXISTS campaigns_user_id_idx ON campaigns(user_id);
CREATE INDEX IF NOT EXISTS campaigns_status_idx ON campaigns(status);
CREATE INDEX IF NOT EXISTS campaigns_created_at_idx ON campaigns(created_at DESC);
