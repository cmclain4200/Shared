/**
 * Shared database schema definitions
 * This is the SINGLE SOURCE OF TRUTH for table structures
 */

/**
 * Profiles table schema
 * CANONICAL: id, name, email, phone, avatar_url, created_at, updated_at
 * 
 * IMPORTANT: The website currently uses 'full_name' instead of 'name'.
 * This must be migrated to use 'name' to match the app schema.
 */
export interface Profile {
  id: string; // UUID, references auth.users(id)
  name: string; // NOT NULL - This is the canonical field name
  email: string | null;
  phone: string | null;
  avatar_url: string | null;
  created_at: string; // ISO timestamp
  updated_at: string; // ISO timestamp
}

/**
 * SQL for canonical profiles table (matches app schema)
 * 
 * CREATE TABLE IF NOT EXISTS profiles (
 *   id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 *   name TEXT NOT NULL,
 *   email TEXT,
 *   phone TEXT,
 *   avatar_url TEXT,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
 *   updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 */
