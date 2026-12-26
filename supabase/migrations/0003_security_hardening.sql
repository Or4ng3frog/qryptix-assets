-- ============================================================
--  QRYPTIX — Migration 0003: security hardening
--  Run AFTER 0002_purchase_flow.sql and BEFORE the first signup.
--
--  1. Users could set profiles.is_admin / kyc_status on their own row.
--  2. Users could insert "confirmed" purchases directly, bypassing
--     the on-chain verification in /api/purchase.
--  3. Users could insert refund requests with any status or purchase.
--  4. The same tx hash could be stored twice in different letter case.
-- ============================================================

-- ---------- 1. profiles: users may only edit harmless columns ----------
revoke insert, update, delete on public.profiles from anon, authenticated;
grant update (full_name, jurisdiction, updated_at) on public.profiles to authenticated;

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- ---------- 2. purchases: created by the server (service role) only ----------
drop policy if exists "purchases_insert_own" on public.purchases;
revoke insert, delete on public.purchases from anon, authenticated;

-- ---------- 3. refund requests: created by /api/refund only ----------
drop policy if exists "refunds_insert_own" on public.refund_requests;
revoke insert, delete on public.refund_requests from anon, authenticated;

-- One open or approved request per purchase.
create unique index if not exists refund_requests_one_active
  on public.refund_requests (purchase_id)
  where status <> 'rejected';

-- ---------- 4. tx hash uniqueness regardless of letter case ----------
drop index if exists public.purchases_tx_hash_unique;
create unique index purchases_tx_hash_unique
  on public.purchases (lower(tx_hash))
  where tx_hash is not null;

-- ---------- allocations + audit log: never client-writable ----------
revoke insert, update, delete on public.token_allocations from anon, authenticated;
revoke insert, update, delete on public.audit_log from anon, authenticated;

-- ---------- pin search_path on security definer functions ----------
alter function public.handle_new_user() set search_path = '';
alter function public.is_admin() set search_path = '';
