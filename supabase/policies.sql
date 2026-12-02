alter table public.profiles enable row level security;
alter table public.wallets enable row level security;
alter table public.wallet_ledger enable row level security;
alter table public.topups enable row level security;
alter table public.entitlements enable row level security;
alter table public.charts enable row level security;
alter table public.notifications enable row level security;
alter table public.notification_reads enable row level security;
alter table public.books enable row level security;
alter table public.purchases enable row level security;
alter table public.courses enable row level security;
alter table public.access_keys enable row level security;
alter table public.trial_checkouts enable row level security;
alter table public.trial_grants enable row level security;

create policy profiles_select on public.profiles for select using (id = auth.uid());
create policy profiles_update on public.profiles for update using (id = auth.uid());

create policy wallets_select on public.wallets for select using (user_id = auth.uid());
create policy ledger_select on public.wallet_ledger for select using (user_id = auth.uid());
create policy topups_select on public.topups for select using (user_id = auth.uid());
create policy entitlements_select on public.entitlements for select using (user_id = auth.uid());
create policy purchases_select on public.purchases for select using (user_id = auth.uid());
create policy trial_grants_select on public.trial_grants for select using (user_id = auth.uid());

create policy charts_own on public.charts for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy notifications_select on public.notifications for select using (user_id is null or user_id = auth.uid());
create policy reads_select on public.notification_reads for select using (user_id = auth.uid());
create policy reads_insert on public.notification_reads for insert with check (user_id = auth.uid());

create policy books_select on public.books for select using (published);
create policy courses_select on public.courses for select using (published);
