"use client";

import { useState, useSyncExternalStore } from "react";
import { CheckCircle2, Download, Plus, Share } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  canPromptInstall,
  promptInstall,
  subscribeInstallPrompt,
} from "@/lib/pwa/install-prompt";

type Platform = "ios" | "android" | "other";

const subscribeNoop = () => () => {};

function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  const isIpad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;

  if (/iPhone|iPad|iPod/.test(ua) || isIpad) {
    return "ios";
  }

  if (/Android/.test(ua)) {
    return "android";
  }

  return "other";
}

function detectStandalone(): boolean {
  const nav = navigator as Navigator & { standalone?: boolean };

  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    nav.standalone === true
  );
}

export function InstallAppCard() {
  const platform = useSyncExternalStore(
    subscribeNoop,
    detectPlatform,
    (): Platform => "other",
  );
  const standalone = useSyncExternalStore(
    subscribeNoop,
    detectStandalone,
    () => false,
  );
  const canInstall = useSyncExternalStore(
    subscribeInstallPrompt,
    canPromptInstall,
    () => false,
  );
  const [message, setMessage] = useState("");

  function install() {
    promptInstall()
      .then((result) => {
        if (result === "accepted") {
          setMessage("Instalando o aplicativo...");
        }
      })
      .catch(() => setMessage("Não foi possível instalar agora."));
  }

  if (standalone) {
    return (
      <p className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-600/10 p-4 text-sm font-medium text-emerald-200">
        <CheckCircle2 className="size-5 shrink-0" />O aplicativo já está
        instalado neste aparelho.
      </p>
    );
  }

  if (platform === "ios") {
    return (
      <div className="space-y-3 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">No iPhone ou iPad:</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            Abra esta página no{" "}
            <strong className="text-foreground">Safari</strong>.
          </li>
          <li>
            Toque em <Share className="inline size-4 align-text-bottom" />{" "}
            <strong className="text-foreground">Compartilhar</strong>, na barra
            do Safari.
          </li>
          <li>
            Escolha{" "}
            <strong className="text-foreground">
              Adicionar à Tela de Início
            </strong>{" "}
            <Plus className="inline size-4 align-text-bottom" /> e toque em{" "}
            <strong className="text-foreground">Adicionar</strong>.
          </li>
          <li>Abra o aplicativo pelo novo ícone na tela inicial.</li>
        </ol>
        <p className="text-xs">
          Precisa do iOS 16.4 ou mais novo. Os avisos de atendimento só
          funcionam com o aplicativo aberto por esse ícone.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 text-sm text-muted-foreground">
      {canInstall ? (
        <Button
          type="button"
          onClick={install}
          className="h-12 w-full bg-brand text-brand-foreground hover:bg-brand/90 sm:h-11 sm:w-auto"
        >
          <Download className="size-4" />
          Instalar aplicativo
        </Button>
      ) : (
        <>
          <p className="font-medium text-foreground">
            {platform === "android"
              ? "No Android (Chrome):"
              : "No computador (Chrome ou Edge):"}
          </p>
          <ol className="list-decimal space-y-2 pl-5">
            {platform === "android" ? (
              <>
                <li>Toque no menu (três pontinhos) do navegador.</li>
                <li>
                  Escolha{" "}
                  <strong className="text-foreground">
                    Instalar aplicativo
                  </strong>{" "}
                  ou{" "}
                  <strong className="text-foreground">
                    Adicionar à tela inicial
                  </strong>
                  .
                </li>
              </>
            ) : (
              <li>
                Clique no ícone de instalar, no fim da barra de endereço, ou em
                Menu →{" "}
                <strong className="text-foreground">Instalar SuaVez</strong>.
              </li>
            )}
          </ol>
        </>
      )}
      {message ? <p aria-live="polite">{message}</p> : null}
    </div>
  );
}
