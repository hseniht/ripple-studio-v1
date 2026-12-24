-- This SQL script locks down a Supabase (PostgreSQL) public.profiles table so that only 
-- signed-in users can read their own profile row, and nobody can insert, update, delete, 
-- or read anyone else's profile from client-side APIs.

-- Wipes exisiting table permissions
REVOKE ALL PRIVILEGES ON TABLE public.profiles
FROM PUBLIC, anon, authenticated;

-- Re-enable read access for logged-in users
GRANT SELECT ON TABLE public.profiles TO authenticated;

-- Enforce Row-Level Security (RLS) for which rows they can read
CREATE POLICY "Authenticated users can view their own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING ((SELECT auth.uid()) = id);
