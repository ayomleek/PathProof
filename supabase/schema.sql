-- 👉 Supabase → SQL Editor → paste this whole file → Run

create table if not exists passports (
  id uuid primary key,
  payload jsonb not null,            -- ONLY the fields the candidate consented to share
  hash text not null,                -- SHA-256 of payload (tamper evidence)
  review_pack jsonb,                 -- interview answers + AI evidence, for human reviewers
  reviewer_status text not null default 'pending',
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists work_rules (
  id bigint generated always as identity primary key,
  data jsonb not null                -- same shape as an object in src/data/rules.js
);

alter table passports enable row level security;
alter table work_rules enable row level security;
-- No direct table access for the public: everything goes through the functions below.
create policy "public can read rules" on work_rules for select using (true);

create or replace function create_passport(pid uuid, p_payload jsonb, p_hash text, p_pack jsonb)
returns void language sql security definer as $$
  insert into passports (id, payload, hash, review_pack) values (pid, p_payload, p_hash, p_pack);
$$;

create or replace function get_passport(pid uuid)
returns table (id uuid, payload jsonb, hash text, reviewer_status text, reviewed_at timestamptz)
language sql security definer as $$
  select id, payload, hash, reviewer_status, reviewed_at from passports where id = pid;
$$;

create or replace function get_review_pack(pid uuid)
returns jsonb language sql security definer as $$
  select review_pack from passports where id = pid;
$$;

create or replace function confirm_passport(pid uuid)
returns void language sql security definer as $$
  update passports set reviewer_status = 'confirmed', reviewed_at = now() where id = pid;
$$;

grant execute on function create_passport, get_passport, get_review_pack, confirm_passport to anon, authenticated;

-- 🔒 BEFORE REAL USERS: restrict get_review_pack and confirm_passport to authenticated reviewers only
-- (revoke from anon, add a reviewer role check) and rate-limit create_passport.

-- Optional: seed the rules table from src/data/rules.js (one row per country/status object)
-- insert into work_rules (data) values ('{"country":"KE","status":"refugee", ... }'::jsonb);
