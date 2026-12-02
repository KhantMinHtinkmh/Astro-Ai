create or replace function public.has_entitlement(p_module text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists(
    select 1 from entitlements e
    where e.user_id = auth.uid() and e.plan = 'premium'
      and e.module in (p_module, '*')
      and e.starts_at <= now()
      and (e.expires_at is null or e.expires_at > now()))
$$;

create or replace function public.consume_wallet(p_reason text, p_amount int)
returns bigint language plpgsql security definer set search_path = public as $$
declare nb bigint;
begin
  update wallets set balance_mmk = balance_mmk - p_amount
    where user_id = auth.uid() and balance_mmk >= p_amount
    returning balance_mmk into nb;
  if nb is null then raise exception 'insufficient_funds' using errcode = 'P0001'; end if;
  insert into wallet_ledger(user_id, delta_mmk, reason) values (auth.uid(), -p_amount, p_reason);
  return nb;
end $$;

create or replace function public.credit_wallet(p_user uuid, p_amount int, p_reason text, p_ref text)
returns void language plpgsql security definer set search_path = public as $$
begin
  update wallets set balance_mmk = balance_mmk + p_amount where user_id = p_user;
  insert into wallet_ledger(user_id, delta_mmk, reason, ref) values (p_user, p_amount, p_reason, p_ref);
end $$;
revoke all on function public.credit_wallet(uuid, int, text, text) from public, anon, authenticated;

create or replace function public.start_trial_checkout()
returns uuid language plpgsql security definer set search_path = public as $$
declare t uuid;
begin
  if exists(select 1 from trial_grants where user_id = auth.uid()) then
    raise exception 'trial_already_used';
  end if;
  delete from trial_checkouts where user_id = auth.uid() and used_at is null and created_at < now() - interval '15 minutes';
  insert into trial_checkouts(user_id) values (auth.uid())
    on conflict (user_id) where used_at is null do update set created_at = now()
    returning token into t;
  return t;
end $$;

create or replace function public.grant_trial(p_token uuid, p_phone_hash text, p_hours int)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  select user_id into uid from trial_checkouts
    where token = p_token and used_at is null and created_at > now() - interval '15 minutes'
    for update;
  if uid is null then raise exception 'invalid_token'; end if;
  insert into trial_grants(user_id, phone_hash, hours) values (uid, p_phone_hash, p_hours);
  update trial_checkouts set used_at = now() where token = p_token;
  insert into entitlements(user_id, module, plan, source, expires_at)
    values (uid, '*', 'premium', 'trial', now() + make_interval(hours => p_hours));
  insert into notifications(user_id, type, title, body)
    values (uid, 'trial', 'Trial', 'Premium is unlocked for ' || p_hours || ' hours.');
end $$;
revoke all on function public.grant_trial(uuid, text, int) from public, anon, authenticated;
