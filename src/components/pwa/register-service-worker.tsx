"use client";

import { useEffect } from "react";

import { initInstallPromptCapture } from "@/lib/pwa/install-prompt";

export function RegisterServiceWorker() {
  useEffect(() => {
    initInstallPromptCapture();

    if (!("serviceWorker" in navigator)) {
      return;
    }

    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      // Sem service worker o painel continua funcionando normalmente.
    });
  }, []);

  return null;
}
