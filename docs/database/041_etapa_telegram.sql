-- Etapa 41: ligacao de funcionarios com o Telegram. Seguro para reexecucao.
create table if not exists public.telegram_link_codes (
  code_hash text primary key,
  company_id uuid not null,
  employee_id uuid not null,
  created_by uuid references auth.users(id) on delete set null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  constraint telegram_link_codes_employee_fk
    foreign key (employee_id, company_id)
    references public.employees (id, company_id)
    on delete cascade
);

create index if not exists idx_telegram_link_codes_employee
  on public.telegram_link_codes (employee_id);
create index if not exists idx_telegram_link_codes_expires
  on public.telegram_link_codes (expires_at);

create table if not exists public.telegram_links (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null,
  employee_id uuid not null,
  chat_id bigint not null,
  telegram_name text,
  last_test_at timestamptz,
  created_at timestamptz not null default now(),
  constraint telegram_links_employee_fk
    foreign key (employee_id, company_id)
    references public.employees (id, company_id)
    on delete cascade,
  constraint telegram_links_chat_employee_key unique (chat_id, employee_id)
);

create index if not exists idx_telegram_links_employee
  on public.telegram_links (employee_id);
create index if not exists idx_telegram_links_chat
  on public.telegram_links (chat_id);

-- Somente o servidor acessa.
alter table public.telegram_link_codes enable row level security;
alter table public.telegram_links enable row level security;
revoke all on public.telegram_link_codes from anon, authenticated;
revoke all on public.telegram_links from anon, authenticated;