-- Etapa 42: prazo minimo para o cliente cancelar online (em minutos; 0 = sem prazo).
-- Seguro para reexecucao.
alter table public.companies
  add column if not exists agendamento_cancelamento_min integer not null default 120;

alter table public.companies drop constraint if exists companies_cancelamento_min_check;
alter table public.companies
  add constraint companies_cancelamento_min_check
  check (agendamento_cancelamento_min in (0, 60, 120, 240, 720, 1440, 2880));

-- 026 limitou o UPDATE do admin a uma lista de colunas: libera a nova.
grant update (agendamento_cancelamento_min) on public.companies to authenticated;