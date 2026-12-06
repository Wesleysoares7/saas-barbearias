"use client";

import { useActionState, useState, useSyncExternalStore } from "react";
import { useFormStatus } from "react-dom";
import { Check, Loader2, MessageCircle } from "lucide-react";

import { markCancellationNotifiedAction } from "@/app/painel/agendamentos/actions";
import { Button } from "@/components/ui/button";
import { formatDateTimeBR } from "@/lib/datetime";

export type CancelNoticeItem = {
  id: string;
  clienteNome: string;
  clienteTelefone: string | null;
  dataHora: string;
  servicoNome?: string;
  funcionarioNome?: string;
  motivo?: string | null;
};

type ActionState = {
  success: boolean;
  message: string;
};

const INITIAL_STATE: ActionState = { success: false, message: "" };

const subscribeNoop = () => () => {};
const getOrigin = () => window.location.origin;
const getServerOrigin = () => "";

function buildWhatsappHref(
  item: CancelNoticeItem,
  companyName: string,
  bookingSlug: string | null,
  origin: string,
): string | null {
  const digits = (item.clienteTelefone ?? "").replace(/\D/g, "");

  if (digits.length < 10) {
    return null;
  }

  const number =
    digits.startsWith("55") && digits.length >= 12 ? digits : `55${digits}`;
  const when = formatDateTimeBR(item.dataHora);
  const shop = companyName ? ` em ${companyName}` : "";
  const reason = (item.motivo ?? "").trim().replace(/[.!?\s]+$/, "");
  let text = `Olá, ${item.clienteNome}! Infelizmente precisamos cancelar o seu agendamento de ${
    item.servicoNome ?? "atendimento"
  } em ${when}${shop}.`;

  if (reason) {
    text += ` Motivo: ${reason}.`;
  }

  text += " Pedimos desculpas pelo imprevisto.";
  text += bookingSlug
    ? ` Se quiser remarcar, escolha outro horário aqui: ${origin}/agendar/${bookingSlug}`
    : " Se quiser remarcar, é só responder esta mensagem.";

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

function MarkButton({ emphasized }: Readonly<{ emphasized: boolean }>) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant={emphasized ? "default" : "outline"}
      disabled={pending}
      className={`h-12 w-full sm:h-11 sm:w-auto ${
        emphasized ? "bg-brand text-brand-foreground hover:bg-brand/90" : ""
      }`}
    >
      {pending ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Check className="size-4" />
      )}
      {emphasized ? "Enviei, marcar como avisado" : "Já avisei"}
    </Button>
  );
}

function NoticeRow({
  item,
  companyName,
  bookingSlug,
  origin,
}: Readonly<{
  item: CancelNoticeItem;
  companyName: string;
  bookingSlug: string | null;
  origin: string;
}>) {
  const [opened, setOpened] = useState(false);
  const [state, formAction] = useActionState<ActionState, FormData>(
    markCancellationNotifiedAction,
    INITIAL_STATE,
  );
  const href = buildWhatsappHref(item, companyName, bookingSlug, origin);

  return (
    <div className="rounded-xl border border-rose-500/40 bg-rose-600/10 p-3 sm:p-4">
      <p className="text-sm font-semibold text-foreground">
        {item.clienteNome}
      </p>
      <p className="text-xs text-muted-foreground">
        {item.servicoNome ?? "Servico"} ·{" "}
        {item.funcionarioNome ?? "Funcionario"}
      </p>
      <p className="mt-1 text-sm font-medium text-foreground">
        {formatDateTimeBR(item.dataHora)}
      </p>
      {item.clienteTelefone ? (
        <p className="text-xs text-muted-foreground">{item.clienteTelefone}</p>
      ) : (
        <p className="text-xs text-amber-200">
          Sem telefone cadastrado: avise por outro meio.
        </p>
      )}

      {item.motivo ? (
        <p className="mt-1 text-xs text-muted-foreground">
          Motivo: {item.motivo}
        </p>
      ) : null}

      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpened(true)}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-brand-foreground hover:bg-brand/90 sm:h-11 sm:w-auto"
          >
            <MessageCircle className="size-4" />
            Avisar no WhatsApp
          </a>
        ) : null}

        <form action={formAction} className="w-full sm:w-auto">
          <input type="hidden" name="id" value={item.id} />
          <MarkButton emphasized={opened} />
        </form>
      </div>

      {state.message && !state.success ? (
        <p
          aria-live="polite"
          role="status"
          className="mt-3 rounded-lg border border-amber-500/50 bg-amber-600/15 px-3 py-2 text-sm text-amber-200"
        >
          {state.message}
        </p>
      ) : null}
    </div>
  );
}

export function CancelNoticeList({
  items,
  companyName,
  bookingSlug,
}: Readonly<{
  items: CancelNoticeItem[];
  companyName: string;
  bookingSlug: string | null;
}>) {
  const origin = useSyncExternalStore(
    subscribeNoop,
    getOrigin,
    getServerOrigin,
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="space-y-2">
      <h2 className="px-1 text-lg font-medium text-zinc-100">
        Avisar clientes do cancelamento ({items.length})
      </h2>
      <p className="px-1 text-xs text-muted-foreground">
        Estes agendamentos confirmados foram cancelados por você. Avise o
        cliente para ele não ir ao local.
      </p>
      {items.map((item) => (
        <NoticeRow
          key={item.id}
          item={item}
          companyName={companyName}
          bookingSlug={bookingSlug}
          origin={origin}
        />
      ))}
    </section>
  );
}
