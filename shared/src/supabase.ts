/**
 * Shared Supabase configuration
 * DO NOT hardcode URLs or keys here - these should come from environment variables
 * This file documents the required environment variable names for each platform
 */

/**
 * Environment variable names by platform:
 * - Mobile app (Expo): EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_ANON_KEY
 * - Website (Vite): VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
 * 
 * Both should point to the SAME Supabase project for account sharing.
 * 
 * Current Supabase project URL (for reference, but should come from env):
 * https://jtxjmarsndswchmnuplp.supabase.co
 */

export const SUPABASE_ENV_VARS = {
  mobile: {
    url: 'EXPO_PUBLIC_SUPABASE_URL',
    anonKey: 'EXPO_PUBLIC_SUPABASE_ANON_KEY',
  },
  web: {
    url: 'VITE_SUPABASE_URL',
    anonKey: 'VITE_SUPABASE_ANON_KEY',
  },
} as const;

/**
 * Get Supabase URL from environment (platform-agnostic helper)
 * This should be used in platform-specific implementations
 */
export function getSupabaseUrl(): string {
  // Platform-specific implementations should handle this
  // Mobile: process.env.EXPO_PUBLIC_SUPABASE_URL
  // Web: import.meta.env.VITE_SUPABASE_URL
  throw new Error('getSupabaseUrl must be implemented in platform-specific code');
}

/**
 * Get Supabase anon key from environment (platform-agnostic helper)
 * This should be used in platform-specific implementations
 */
export function getSupabaseAnonKey(): string {
  // Platform-specific implementations should handle this
  // Mobile: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
  // Web: import.meta.env.VITE_SUPABASE_ANON_KEY
  throw new Error('getSupabaseAnonKey must be implemented in platform-specific code');
}
