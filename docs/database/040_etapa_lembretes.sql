-- Etapa 40: registro dos lembretes enviados. Seguro para reexecucao.
create table if not exists public.appointment_reminders (
  appointment_id uuid not null references public.appointments(id) on delete cascade,
  kind text not null,
  sent_count integer not null default 0,
  created_at timestamptz not null default now(),
  primary key (appointment_id, kind)
);

create index if not exists idx_appointment_reminders_created
  on public.appointment_reminders (created_at);

-- Somente o servidor acessa.
alter table public.appointment_reminders enable row level security;
revoke all on public.appointment_reminders from anon, authenticated;

-- Agendador e chamadas HTTP (se der erro de permissao, ative as duas
-- extensoes no painel: Database > Extensions: pg_cron e pg_net).
create extension if not exists pg_cron;
create extension if not exists pg_net;