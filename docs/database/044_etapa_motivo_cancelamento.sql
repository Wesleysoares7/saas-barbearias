-- Etapa 44: motivo do cancelamento feito pela empresa. Seguro para reexecucao.
alter table public.appointments
  add column if not exists motivo_cancelamento text;

alter table public.appointments drop constraint if exists appointments_motivo_cancelamento_len;
alter table public.appointments
  add constraint appointments_motivo_cancelamento_len
  check (motivo_cancelamento is null or char_length(motivo_cancelamento) <= 200);

-- Substitui a funcao da etapa 43: ao reabrir, limpa tambem o motivo.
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
    -- Reaberto: limpa as marcas e o motivo.
    new.cancelado_pela_empresa_em := null;
    new.cliente_avisado_cancelamento_em := null;
    new.cancelado_pelo_cliente_em := null;
    new.motivo_cancelamento := null;
  end if;

  return new;
end;
$$;