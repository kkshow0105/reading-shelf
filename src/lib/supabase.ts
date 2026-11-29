import { createClient } from '@supabase/supabase-js'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '../data/remote/database.types.ts'
import { readSupabaseConfig, SHELF_SCHEMA } from './supabase-config.ts'

// M1 retains the original table shape in the isolated schema.
type ShelfDatabase = Database & { reading_shelf: Database['public'] }
type ShelfSchema = 'public' | 'reading_shelf'
export type ShelfClient = SupabaseClient<ShelfDatabase, ShelfSchema>

let client: ShelfClient | undefined
// One browser client; the SDK owns session storage and token refresh.
export function getSupabaseClient() {
  if (!client) {
    const { url, key } = readSupabaseConfig({ VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
      VITE_SUPABASE_PUBLISHABLE_KEY: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY })
    client = createClient<ShelfDatabase, ShelfSchema>(url, key, {
      db: { schema: SHELF_SCHEMA },
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false,
        ...(import.meta.env.MODE === 'm2-b2-preview' ? { storageKey: 'reading-shelf-m2-preview-auth' } : {}) },
      global: { fetch: (input, init) => fetch(input, { ...init,
        signal: init?.signal ? AbortSignal.any([init.signal, AbortSignal.timeout(15000)]) : AbortSignal.timeout(15000),
      }) },
    })
  }
  return client
}
