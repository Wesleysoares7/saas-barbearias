-- Etapa 40b: chama o endereco de lembretes a cada minuto.
-- O endereco e o segredo ficam no Vault (nunca neste arquivo).
select cron.schedule(
  'lembretes-10min',
  '* * * * *',
  $$
  select net.http_post(
    url := (select decrypted_secret from vault.decrypted_secrets where name = 'lembretes_url'),
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'lembretes_secret')
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 8000
  );
  $$
);