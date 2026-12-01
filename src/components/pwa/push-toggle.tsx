"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { BellOff, BellRing, Loader2, Send } from "lucide-react";

import {
  removePushSubscriptionAction,
  savePushSubscriptionAction,
  sendTestPushAction,
} from "@/app/painel/aplicativo/actions";
import { Button } from "@/components/ui/button";

type Support = "ready" | "needs-install" | "unsupported";
type Status = "loading" | "off" | "on" | "denied";

const subscribeNoop = () => () => {};

function detectSupport(): Support {
  const supported =
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window;

  if (supported) {
    return "ready";
  }

  const ua = navigator.userAgent;
  const isIos =
    /iPhone|iPad|iPod/.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);

  return isIos ? "needs-install" : "unsupported";
}

function urlBase64ToUint8Array(base64: string) {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const normalized = (base64 + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(normalized);
  const output = new Uint8Array(raw.length);

  for (let index = 0; index < raw.length; index += 1) {
    output[index] = raw.charCodeAt(index);
  }

  return output;
}

async function subscribeThisDevice(
  publicKey: string,
): Promise<{ status: Status; message: string }> {
  const permission = await Notification.requestPermission();

  if (permission === "denied") {
    return { status: "denied", message: "" };
  }

  if (permission !== "granted") {
    return { status: "off", message: "A permissão não foi concedida." };
  }

  const registration = await navigator.serviceWorker.ready;
  const existing = await registration.pushManager.getSubscription();
  const subscription =
    existing ??
    (await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(publicKey),
    }));

  const result = await savePushSubscriptionAction(subscription.toJSON());

  return result.success
    ? { status: "on", message: result.message }
    : { status: "off", message: result.message };
}

async function unsubscribeThisDevice(): Promise<string> {
  const registration = await navigator.serviceWorker.ready;
  const subscription = await registration.pushManager.getSubscription();

  if (subscription) {
    const endpoint = subscription.endpoint;

    await subscription.unsubscribe();
    await removePushSubscriptionAction(endpoint);
  }

  return "Avisos desativados neste aparelho.";
}

export function PushToggle({
  publicKey,
  deviceCount,
}: Readonly<{ publicKey: string; deviceCount: number }>) {
  const support = useSyncExternalStore(
    subscribeNoop,
    detectSupport,
    (): Support => "unsupported",
  );
  const [status, setStatus] = useState<Status>("loading");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (support !== "ready") {
      return;
    }

    let active = true;

    navigator.serviceWorker.ready
      .then((registration) => registration.pushManager.getSubscription())
      .then((subscription) => {
        if (!active) {
          return;
        }

        if (Notification.permission === "denied") {
          setStatus("denied");
        } else {
          setStatus(subscription ? "on" : "off");
        }
      })
      .catch(() => {
        if (active) {
          setStatus("off");
        }
      });

    return () => {
      active = false;
    };
  }, [support]);

  function run(task: () => Promise<void>) {
    setBusy(true);
    setMessage("");

    task()
      .catch(() => setMessage("Algo deu errado. Tente novamente."))
      .finally(() => setBusy(false));
  }

  function enable() {
    run(async () => {
      const result = await subscribeThisDevice(publicKey);

      setStatus(result.status);
      setMessage(result.message);
    });
  }

  function disable() {
    run(async () => {
      setMessage(await unsubscribeThisDevice());
      setStatus("off");
    });
  }

  function sendTest() {
    run(async () => {
      const result = await sendTestPushAction();

      setMessage(result.message);
    });
  }

  if (!publicKey) {
    return (
      <p className="rounded-xl border border-amber-500/40 bg-amber-600/10 p-3 text-sm text-amber-200">
        Os avisos ainda não foram configurados no servidor.
      </p>
    );
  }

  if (support === "needs-install") {
    return (
      <p className="rounded-xl border border-amber-500/40 bg-amber-600/10 p-3 text-sm text-amber-200">
        No iPhone, os avisos só funcionam no aplicativo instalado. Instale o
        aplicativo (passo a passo acima) e abra esta página pelo ícone dele.
      </p>
    );
  }

  if (support === "unsupported") {
    return (
      <p className="rounded-xl border border-border bg-surface-2 p-3 text-sm text-muted-foreground">
        Este navegador não suporta avisos. Use o Chrome (Android ou computador)
        ou o aplicativo instalado no iPhone.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {status === "loading" ? (
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Verificando este aparelho...
        </p>
      ) : null}

      {status === "denied" ? (
        <div className="space-y-2 rounded-xl border border-amber-500/40 bg-amber-600/10 p-3 text-sm text-amber-200">
          <p className="font-medium">
            Os avisos estão bloqueados neste aparelho.
          </p>
          <p>
            Android: Chrome → menu (três pontinhos) → Configurações →
            Configurações do site → Notificações. iPhone: Ajustes → Notificações
            → SuaVez.
          </p>
        </div>
      ) : null}

      {status === "off" ? (
        <Button
          type="button"
          onClick={enable}
          disabled={busy}
          className="h-12 w-full bg-brand text-brand-foreground hover:bg-brand/90 sm:h-11 sm:w-auto"
        >
          {busy ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <BellRing className="size-4" />
          )}
          Ativar avisos neste aparelho
        </Button>
      ) : null}

      {status === "on" ? (
        <div className="space-y-3">
          <p className="flex items-center gap-2 text-sm font-medium text-emerald-200">
            <BellRing className="size-4" />
            Avisos ativos neste aparelho.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              onClick={sendTest}
              disabled={busy}
              className="h-12 w-full bg-brand text-brand-foreground hover:bg-brand/90 sm:h-11 sm:w-auto"
            >
              {busy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
              Enviar aviso de teste
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={disable}
              disabled={busy}
              className="h-12 w-full sm:h-11 sm:w-auto"
            >
              <BellOff className="size-4" />
              Desativar neste aparelho
            </Button>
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

      <p className="text-xs text-muted-foreground">
        {deviceCount === 0
          ? "Nenhum aparelho com avisos ativos na sua conta."
          : `Aparelhos com avisos ativos na sua conta: ${deviceCount}.`}{" "}
        Ative os avisos em cada aparelho que você usa. Ao trocar de conta em um
        aparelho compartilhado, desative os avisos antes de sair.
      </p>
    </div>
  );
}
