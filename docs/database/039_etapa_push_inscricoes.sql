-- Etapa 39: aparelhos inscritos para avisos (Web Push). Seguro para reexecucao.
create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null,
  p256dh text not null,
  auth text not null,
  user_agent text,
  created_at timestamptz not null default now(),
  last_test_at timestamptz,
  constraint push_subscriptions_endpoint_key unique (endpoint)
);

create index if not exists idx_push_subscriptions_user
  on public.push_subscriptions (user_id);
create index if not exists idx_push_subscriptions_company
  on public.push_subscriptions (company_id);

-- Somente o servidor acessa (sem politicas e sem permissao direta).
alter table public.push_subscriptions enable row level security;
revoke all on public.push_subscriptions from anon, authenticated;