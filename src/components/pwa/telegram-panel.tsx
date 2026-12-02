"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  Loader2,
  MessageCircle,
  Send,
  Unplug,
} from "lucide-react";

import {
  createTelegramLinkAction,
  disconnectTelegramAction,
  sendTelegramTestAction,
} from "@/app/painel/aplicativo/telegram-actions";
import { Button } from "@/components/ui/button";

export type TelegramEmployeeRow = {
  employeeId: string;
  name: string;
  links: { id: string; name: string | null }[];
};

function EmployeeCard({ row }: Readonly<{ row: TelegramEmployeeRow }>) {
  const router = useRouter();
  const [pending, setPending] = useState<{
    url: string;
    baseline: number;
  } | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  // Mostra o link ate a conexao acontecer (verifica a cada poucos segundos).
  const showLink = pending !== null && row.links.length <= pending.baseline;

  useEffect(() => {
    if (!showLink) {
      return;
    }

    const id = setInterval(() => router.refresh(), 4000);

    return () => clearInterval(id);
  }, [showLink, router]);

  function run(task: () => Promise<void>) {
    setBusy(true);
    setMessage("");

    task()
      .catch(() => setMessage("Algo deu errado. Tente novamente."))
      .finally(() => setBusy(false));
  }

  function generate() {
    run(async () => {
      const result = await createTelegramLinkAction(row.employeeId);

      setMessage(result.message);

      if (result.url) {
        setPending({ url: result.url, baseline: row.links.length });
      }
    });
  }

  function copyLink() {
    if (!pending || !navigator.clipboard) {
      return;
    }

    navigator.clipboard
      .writeText(pending.url)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => setCopied(false));
  }

  function disconnect(linkId: string) {
    run(async () => {
      const result = await disconnectTelegramAction(linkId);

      setMessage(result.message);
    });
  }

  function sendTest() {
    run(async () => {
      const result = await sendTelegramTestAction(row.employeeId);

      setMessage(result.message);
    });
  }

  return (
    <div className="space-y-3 rounded-xl border border-border bg-surface-2 p-3">
      <div>
        <p className="text-sm font-medium text-foreground">{row.name}</p>
        <p className="text-xs text-muted-foreground">
          {row.links.length === 0
            ? "Telegram não conectado"
            : `Telegram conectado (${row.links.length})`}
        </p>
      </div>

      {row.links.map((link) => (
        <div
          key={link.id}
          className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm"
        >
          <span className="min-w-0 truncate text-foreground">
            {link.name ? `Conta de ${link.name}` : "Conta do Telegram"}
          </span>
          <button
            type="button"
            onClick={() => disconnect(link.id)}
            disabled={busy}
            className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-medium text-rose-300"
          >
            <Unplug className="size-4" />
            Desconectar
          </button>
        </div>
      ))}

      <div className="flex flex-col gap-2 sm:flex-row">
        <Button
          type="button"
          onClick={generate}
          disabled={busy}
          className="h-12 w-full bg-brand text-brand-foreground hover:bg-brand/90 sm:h-11 sm:w-auto"
        >
          {busy ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )}
          {row.links.length === 0
            ? "Conectar Telegram"
            : "Conectar outra conta"}
        </Button>

        {row.links.length > 0 ? (
          <Button
            type="button"
            variant="outline"
            onClick={sendTest}
            disabled={busy}
            className="h-12 w-full sm:h-11 sm:w-auto"
          >
            Enviar teste
          </Button>
        ) : null}
      </div>

      {showLink && pending ? (
        <div className="space-y-2 rounded-lg border border-brand/40 bg-brand/10 p-3">
          <p className="text-sm text-foreground">
            No celular, abra o link e toque em <strong>Iniciar</strong>. Esta
            tela atualiza sozinha quando conectar.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href={pending.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-brand px-4 text-sm font-semibold text-brand-foreground hover:bg-brand/90 sm:h-11 sm:w-auto"
            >
              Abrir no Telegram
            </a>
            <Button
              type="button"
              variant="outline"
              onClick={copyLink}
              className="h-12 w-full sm:h-11 sm:w-auto"
            >
              {copied ? (
                <Check className="size-4" />
              ) : (
                <Copy className="size-4" />
              )}
              {copied ? "Link copiado" : "Copiar link"}
            </Button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `Conecte o seu Telegram para receber os avisos de atendimento: ${pending.url}`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-medium text-foreground sm:h-11 sm:w-auto"
            >
              <MessageCircle className="size-4" />
              Enviar por WhatsApp
            </a>
          </div>
        </div>
      ) : null}

      {message ? (
        <p
          aria-live="polite"
          role="status"
          className="text-sm text-muted-foreground"
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}

export function TelegramPanel({
  rows,
  isAdmin,
  configured,
}: Readonly<{
  rows: TelegramEmployeeRow[];
  isAdmin: boolean;
  configured: boolean;
}>) {
  if (!configured) {
    return (
      <p className="rounded-xl border border-amber-500/40 bg-amber-600/10 p-3 text-sm text-amber-200">
        O Telegram ainda não foi configurado no servidor.
      </p>
    );
  }

  if (rows.length === 0) {
    return (
      <p className="rounded-xl border border-border bg-surface-2 p-3 text-sm text-muted-foreground">
        {isAdmin
          ? "Nenhum funcionário ativo cadastrado."
          : "Sua conta ainda não está ligada a um cadastro de funcionário."}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {isAdmin ? (
        <p className="text-xs text-muted-foreground">
          Você pode gerar o link por qualquer funcionário e enviar pelo
          WhatsApp. Quem recebe só precisa tocar no link e em Iniciar.
        </p>
      ) : null}
      {rows.map((row) => (
        <EmployeeCard key={row.employeeId} row={row} />
      ))}
    </div>
  );
}
