-- Etapa 43: aviso ao cliente quando a empresa cancela um agendamento confirmado.
-- Seguro para reexecucao.
alter table public.appointments
  add column if not exists cancelado_pelo_cliente_em timestamptz,
  add column if not exists cancelado_pela_empresa_em timestamptz,
  add column if not exists cliente_avisado_cancelamento_em timestamptz;

create index if not exists idx_appointments_aviso_cancelamento
  on public.appointments (company_id, data_hora)
  where cancelado_pela_empresa_em is not null
    and cliente_avisado_cancelamento_em is null;

-- Marca no proprio banco quando a EMPRESA cancela um agendamento confirmado,
-- qualquer que seja a tela usada (botao de cancelar ou edicao do status).
create or replace function public.mark_company_cancellation()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'cancelado' then
    if old.status = 'agendado'
       and new.cancelado_pelo_cliente_em is null
       and new.cancelado_pela_empresa_em is null then
      new.cancelado_pela_empresa_em := now();
      new.cliente_avisado_cancelamento_em := null;
    end if;
  elsif old.status = 'cancelado' then
    -- Reaberto: limpa as marcas de cancelamento.
    new.cancelado_pela_empresa_em := null;
    new.cliente_avisado_cancelamento_em := null;
    new.cancelado_pelo_cliente_em := null;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_appointments_company_cancellation on public.appointments;
create trigger trg_appointments_company_cancellation
before update of status on public.appointments
for each row execute function public.mark_company_cancellation();