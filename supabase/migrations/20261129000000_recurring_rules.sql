-- Recurring transactions (salary, rent, subscriptions): a rule that the app turns into ordinary transactions as they fall due.
create table public.recurring_rules (
  user_id uuid not null references public.profiles on delete cascade,
  id text not null,
  type text not null check (type in ('income','expense','transfer')),
  wallet_id text not null,
  to_wallet_id text,
  category_id text,
  amount bigint not null check (amount > 0),
  description text not null default '' check (char_length(description) <= 120),
  notes text not null default '' check (char_length(notes) <= 500),
  frequency text not null check (frequency in ('weekly','monthly','yearly')),
  next_date date not null,
  anchor_day smallint not null check (anchor_day between 1 and 31),
  end_date date,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  primary key (user_id, id),
  foreign key (user_id, wallet_id) references public.wallets (user_id, id) on delete cascade,
  foreign key (user_id, to_wallet_id) references public.wallets (user_id, id) on delete cascade,
  foreign key (user_id, category_id) references public.categories (user_id, id) on delete cascade,
  check (
    (type = 'transfer' and to_wallet_id is not null and to_wallet_id <> wallet_id and category_id is null)
    or (type in ('income','expense') and to_wallet_id is null and category_id is not null)
  ),
  check (end_date is null or end_date >= next_date or not active)
);

alter table public.recurring_rules enable row level security;
create policy recurring_rules_owner on public.recurring_rules for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
