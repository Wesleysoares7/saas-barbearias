const SOUND_KEY = "suavez:alerta-som";
const ALERTED_KEY = "suavez:alertas-vistos";
const MAX_ALERTED = 100;

const listeners = new Set<() => void>();
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") {
    return null;
  }

  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!Ctor) {
    return null;
  }

  audioContext ??= new Ctor();

  return audioContext;
}

// Navegadores so liberam audio depois de um toque do usuario.
export function unlockAudio(): void {
  const context = getAudioContext();

  if (context?.state === "suspended") {
    context.resume().catch(() => undefined);
  }
}

export function playAlertSound(): void {
  const context = getAudioContext();

  if (!context) {
    return;
  }

  if (context.state === "suspended") {
    context.resume().catch(() => undefined);
  }

  const start = context.currentTime;

  [0, 0.28].forEach((offset, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = index === 0 ? 880 : 1175;
    gain.gain.setValueAtTime(0.0001, start + offset);
    gain.gain.exponentialRampToValueAtTime(0.25, start + offset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + offset + 0.25);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start + offset);
    oscillator.stop(start + offset + 0.26);
  });
}

export function subscribeSound(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function getSoundEnabled(): boolean {
  try {
    return window.localStorage.getItem(SOUND_KEY) === "1";
  } catch {
    return false;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(SOUND_KEY, enabled ? "1" : "0");
  } catch {
    // Armazenamento indisponivel: a preferencia nao e salva.
  }

  listeners.forEach((listener) => listener());
}

function readAlerted(): string[] {
  try {
    const parsed: unknown = JSON.parse(
      window.localStorage.getItem(ALERTED_KEY) ?? "[]",
    );

    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === "string")
      : [];
  } catch {
    return [];
  }
}

export function wasAlerted(key: string): boolean {
  return readAlerted().includes(key);
}

export function markAlerted(key: string): void {
  try {
    const next = [...readAlerted().filter((value) => value !== key), key];

    window.localStorage.setItem(
      ALERTED_KEY,
      JSON.stringify(next.slice(-MAX_ALERTED)),
    );
  } catch {
    // Sem armazenamento, o alerta pode repetir apos recarregar a pagina.
  }
}