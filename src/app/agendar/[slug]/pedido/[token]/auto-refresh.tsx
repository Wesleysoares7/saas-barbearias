"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function AutoRefresh({
  everyMs = 30000,
  enabled = true,
}: Readonly<{ everyMs?: number; enabled?: boolean }>) {
  const router = useRouter();

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const id = setInterval(() => {
      if (document.visibilityState === "visible") {
        router.refresh();
      }
    }, everyMs);

    return () => clearInterval(id);
  }, [router, everyMs, enabled]);

  return null;
}
