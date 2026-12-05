"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Ban, Loader2 } from "lucide-react";

import { cancelConfirmedAppointmentAction } from "@/app/painel/agendamentos/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type ActionState = {
  success: boolean;
  message: string;
};

const INITIAL_STATE: ActionState = { success: false, message: "" };

function ConfirmButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="min-h-11 bg-rose-500 text-white hover:bg-rose-500/90"
    >
      {pending ? <Loader2 className="size-4 animate-spin" /> : null}
      {pending ? "Cancelando..." : "Cancelar agendamento"}
    </Button>
  );
}

export function CancelConfirmedButton({
  appointmentId,
  clienteNome,
}: Readonly<{ appointmentId: string; clienteNome: string }>) {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useActionState<ActionState, FormData>(
    async (previous, formData) => {
      const result = await cancelConfirmedAppointmentAction(previous, formData);

      if (result.success) {
        setOpen(false);
      }

      return result;
    },
    INITIAL_STATE,
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="min-h-11 border-border text-rose-300"
        >
          <Ban className="size-4" />
          Cancelar agendamento
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cancelar o agendamento de {clienteNome}?</DialogTitle>
          <DialogDescription>
            O horário será liberado. Depois você poderá avisar o cliente pelo
            WhatsApp.
          </DialogDescription>
        </DialogHeader>

        <form action={formAction} className="space-y-3">
          <input type="hidden" name="id" value={appointmentId} />

          {state.message && !state.success ? (
            <p
              aria-live="polite"
              className="rounded-xl border border-amber-500/50 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
            >
              {state.message}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="min-h-11 border-border"
              onClick={() => setOpen(false)}
            >
              Voltar
            </Button>
            <ConfirmButton />
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
