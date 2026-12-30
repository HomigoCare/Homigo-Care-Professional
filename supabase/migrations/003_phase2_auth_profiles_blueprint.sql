-- =====================================================================
-- HOMIGO CARE — Migration 003 (REFERENCE ONLY — DO NOT RUN IN PHASE 1)
-- Activate ONLY when Phase 2 (Accounts, Roles & Profiles) is approved,
-- AND after founder confirms: Age boundary (18+ vs 21), Student ID rule,
-- Paid Supabase plan for backups & private Storage (>50 MB videos).
-- =====================================================================

/*
-- 1. Core tables planned for Phase 2 / R1a:
--    - public.profiles (1:1 with auth.users; verified fields immutable by owner)
--    - public.role_assignments (scoped, expiring, granted via server function only)
--    - public.applications (draft/submitted; status transitions via Edge Function only)
--    - public.audit_events (append-only; NO update/delete for ANY client role)

-- 2. Private Storage Buckets (Phase 3 / R1b):
--    Create via Supabase Dashboard > Storage > New Bucket (PRIVATE = ON):
--      - private-documents (CVs, transcripts, CNICs, licences)
--      - private-videos (student 1-minute screening videos)
--    Rules:
--      - NEVER toggle "Public bucket" ON.
--      - Serve files ONLY via short-lived signed URLs (300s) from Edge Function
--        get-document-link after checking role + assignment + writing audit_events.
--      - Restrict MIME types to approved list (PDF/DOC/DOCX; images if approved).

-- 3. Sample Owner-Only Policy Pattern:
--    create policy "owner_read_profile" on public.profiles
--      for select to authenticated
--      using (auth.uid() = id);
--
--    create policy "owner_update_unverified_fields" on public.profiles
--      for update to authenticated
--      using (auth.uid() = id)
--      with check (auth.uid() = id);
--      (Lock verified/category/role columns with a Postgres BEFORE UPDATE trigger!)
*/
