"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BellRing, X } from "lucide-react";

import {
  getSoundEnabled,
  markAlerted,
  playAlertSound,
  unlockAudio,
  wasAlerted,
} from "@/lib/painel/alert-sound";

type Upcoming = {
  id: string;
  startIso: string;
  cliente: string;
  servico: string;
  funcionario: string;
};

type Toast = Upcoming & { key: string; minutes: number; expiresAt: number };

type Payload = { items: Upcoming[]; serverNow: string };

const POLL_MS = 60000;
const CHECK_MS = 15000;
const PRUNE_MS = 5000;
const WINDOW_MS = 10 * 60000;
const TOAST_MS = 120000;

function keyOf(item: Upcoming): string {
  return `${item.id}@${item.startIso}`;
}

function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(iso));
}

export function UpcomingAlerts() {
  const [items, setItems] = useState<Upcoming[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  // Diferenca entre o relogio do servidor e o do aparelho.
  const offsetRef = useRef(0);

  // Busca os proximos atendimentos.
  useEffect(() => {
    let active = true;
    let inFlight = false;
    let reloadPending = false;
    let intervalId: ReturnType<typeof setInterval> | undefined;
    const controller = new AbortController();

    function load(afterCurrent = false) {
      if (inFlight) {
        reloadPending ||= afterCurrent;
        return;
      }

      inFlight = true;
      fetch("/api/painel/proximos", {
        cache: "no-store",
        signal: controller.signal,
      })
        .then((response) =>
          response.ok ? (response.json() as Promise<Payload>) : null,
        )
        .then((data) => {
          if (!active || !data) {
            return;
          }

          offsetRef.current = Date.parse(data.serverNow) - Date.now();
          setItems((current) =>
            JSON.stringify(current) === JSON.stringify(data.items)
              ? current
              : data.items,
          );
        })
        .catch(() => undefined)
        .finally(() => {
          inFlight = false;
          if (active && reloadPending && !document.hidden) {
            reloadPending = false;
            load();
          }
        });
    }

    function onVisible() {
      clearInterval(intervalId);
      if (document.hidden) {
        reloadPending = false;
      } else {
        load(true);
        intervalId = setInterval(load, POLL_MS);
      }
    }

    document.addEventListener("visibilitychange", onVisible);
    onVisible();

    return () => {
      active = false;
      controller.abort();
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  // Libera o audio no primeiro toque (regra dos navegadores).
  useEffect(() => {
    const unlock = () => unlockAudio();

    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  // Confere o relogio e mostra o alerta quando faltar 10 minutos ou menos.
  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    const intervalId = setInterval(() => {
      const nowMs = Date.now() + offsetRef.current;
      const due = items.filter((item) => {
        const diff = Date.parse(item.startIso) - nowMs;

        return diff > 0 && diff <= WINDOW_MS && !wasAlerted(keyOf(item));
      });

      if (due.length === 0) {
        return;
      }

      for (const item of due) {
        markAlerted(keyOf(item));
      }

      const expiresAt = Date.now() + TOAST_MS;
      const created: Toast[] = due.map((item) => ({
        ...item,
        key: keyOf(item),
        expiresAt,
        minutes: Math.max(
          1,
          Math.ceil((Date.parse(item.startIso) - nowMs) / 60000),
        ),
      }));

      setToasts((current) => [...current, ...created].slice(-3));

      if (getSoundEnabled()) {
        playAlertSound();
      }

      if ("vibrate" in navigator) {
        navigator.vibrate([200, 100, 200]);
      }
    }, CHECK_MS);

    return () => clearInterval(intervalId);
  }, [items]);

  // Remove sozinho os alertas vencidos (sem temporizadores soltos).
  const hasToasts = toasts.length > 0;

  useEffect(() => {
    if (!hasToasts) {
      return;
    }

    const intervalId = setInterval(() => {
      const nowMs = Date.now();

      setToasts((current) => {
        const next = current.filter((toast) => toast.expiresAt > nowMs);

        return next.length === current.length ? current : next;
      });
    }, PRUNE_MS);

    return () => clearInterval(intervalId);
  }, [hasToasts]);

  function dismiss(key: string) {
    setToasts((current) => current.filter((toast) => toast.key !== key));
  }

  if (!hasToasts) {
    return null;
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed inset-x-3 top-3 z-[60] flex flex-col gap-2 sm:left-auto sm:right-4 sm:w-96"
    >
      {toasts.map((toast) => (
        <div
          key={toast.key}
          className="rounded-xl border border-amber-500/50 bg-surface p-3 shadow-lg"
        >
          <div className="flex items-start gap-3">
            <BellRing className="mt-0.5 size-5 shrink-0 text-amber-300" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground">
                Atendimento em {toast.minutes} min
              </p>
              <p className="truncate text-sm text-muted-foreground">
                {toast.cliente} · {toast.servico} · {formatTime(toast.startIso)}
              </p>
              {toast.funcionario ? (
                <p className="truncate text-xs text-muted-foreground">
                  Com {toast.funcionario}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              aria-label="Dispensar alerta"
              onClick={() => dismiss(toast.key)}
              className="-m-2 flex size-11 shrink-0 items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
          <Link
            href="/painel/agendamentos"
            onClick={() => dismiss(toast.key)}
            className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-brand"
          >
            Ver agenda
          </Link>
        </div>
      ))}
    </div>
  );
}
