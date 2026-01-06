-- Migration to fix profiles table schema mismatch between app and website
-- CANONICAL SCHEMA: id, name (NOT NULL), email, phone, avatar_url, created_at, updated_at
-- 
-- This migration:
-- 1. Adds 'name' column if it doesn't exist (app uses this, website uses 'full_name')
-- 2. Migrates data from 'full_name' to 'name' if 'name' is empty
-- 3. Adds 'phone' column if it doesn't exist (app requires this)
-- 4. Keeps 'avatar_url' (both use this)
-- 5. Optionally drops 'full_name' after migration (commented out for safety)

-- Step 1: Add 'name' column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'profiles' 
    AND column_name = 'name'
  ) THEN
    -- Add name column, initially nullable
    ALTER TABLE public.profiles ADD COLUMN name TEXT;
    
    -- Migrate data from full_name to name where name is null
    UPDATE public.profiles 
    SET name = full_name 
    WHERE name IS NULL AND full_name IS NOT NULL;
    
    -- Set default for any remaining null values
    UPDATE public.profiles 
    SET name = COALESCE(email, 'User')
    WHERE name IS NULL;
    
    -- Now make name NOT NULL
    ALTER TABLE public.profiles ALTER COLUMN name SET NOT NULL;
  END IF;
END $$;

-- Step 2: Add 'phone' column if it doesn't exist (app uses this)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'profiles' 
    AND column_name = 'phone'
  ) THEN
    ALTER TABLE public.profiles ADD COLUMN phone TEXT;
  END IF;
END $$;

-- Step 3: Ensure avatar_url column exists (should already exist, but be safe)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'profiles' 
    AND column_name = 'avatar_url'
  ) THEN
    ALTER TABLE public.profiles ADD COLUMN avatar_url TEXT;
  END IF;
END $$;

-- Step 4: Optional - Drop 'full_name' column after migration (UNCOMMENT AFTER VERIFICATION)
-- WARNING: Only uncomment this after verifying that all data has been migrated to 'name'
-- DO $$
-- BEGIN
--   IF EXISTS (
--     SELECT 1 FROM information_schema.columns 
--     WHERE table_schema = 'public' 
--     AND table_name = 'profiles' 
--     AND column_name = 'full_name'
--   ) THEN
--     ALTER TABLE public.profiles DROP COLUMN full_name;
--   END IF;
-- END $$;

-- Verify final schema
-- Expected columns: id, name (NOT NULL), email, phone, avatar_url, created_at, updated_at
