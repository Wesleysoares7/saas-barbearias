"use client";

import { useSyncExternalStore } from "react";
import { Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  getSoundEnabled,
  playAlertSound,
  setSoundEnabled,
  subscribeSound,
  unlockAudio,
} from "@/lib/painel/alert-sound";

export function AlertSoundToggle() {
  const enabled = useSyncExternalStore(
    subscribeSound,
    getSoundEnabled,
    () => false,
  );

  function toggle() {
    const next = !enabled;

    setSoundEnabled(next);

    if (next) {
      // O toque do usuario libera o audio; o bipe confirma que funciona.
      unlockAudio();
      playAlertSound();
    }
  }

  return (
    <div className="space-y-3 text-sm text-muted-foreground">
      <p>
        Com o painel aberto, mostramos um alerta na tela 10 minutos antes de
        cada atendimento confirmado (o seu, ou de toda a equipe, se você for
        administrador). Se quiser, também tocamos um som.
      </p>

      <label className="flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-surface-2 p-3">
        <span className="text-sm font-medium text-foreground">
          Tocar um som no alerta
        </span>
        <input
          type="checkbox"
          checked={enabled}
          onChange={toggle}
          className="size-6 shrink-0 accent-brand"
        />
      </label>

      {enabled ? (
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            unlockAudio();
            playAlertSound();
          }}
          className="h-12 w-full sm:h-11 sm:w-auto"
        >
          <Volume2 className="size-4" />
          Testar o som
        </Button>
      ) : null}

      <p className="text-xs">
        O som vale só neste aparelho. Depois de recarregar a página, o navegador
        pede um toque em qualquer lugar da tela antes de liberar o áudio.
      </p>
    </div>
  );
}
