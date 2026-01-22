/* 
What is the “service role” Supabase client?

Supabase gives you two very different kinds of access:

1) Anon / user client (browser & server components)

Uses anon key

Obeys RLS

Scoped to the logged-in user

Safe for frontend reads

2) Service role client (server-only)

Uses SUPABASE_SERVICE_ROLE_KEY

Bypasses RLS entirely

Has full read/write access to the database

Must never reach the browser

👉 Plaid sync, ledger writes, resets, and reprocessing must use the service role.

That’s why we create a dedicated admin client.

Goal of lib/supabase/admin.ts

You want:

one reusable Supabase client

authenticated with the service role

server-only

imported only by API routes and backend logic
*/

import { createClient } from "@supabase/supabase-js";

if (typeof window !== 'undefined') {
    throw new Error('supabaseAdmin must only be used on the server.');
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
    throw new Error('Missing Supabase role environment variables.');
}

// create a supabase client with full admin privileges
export const supabaseAdmin = createClient(
    supabaseUrl,
    serviceRoleKey,
    {
        auth: {
            persistSession: false,
            autoRefreshToken: false,
        }
    }
);