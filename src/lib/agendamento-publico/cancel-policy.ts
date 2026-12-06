export const CANCEL_OPTIONS = [
  { value: 0, label: "Sem prazo (até o horário)" },
  { value: 60, label: "1 hora antes" },
  { value: 120, label: "2 horas antes" },
  { value: 240, label: "4 horas antes" },
  { value: 720, label: "12 horas antes" },
  { value: 1440, label: "24 horas antes" },
  { value: 2880, label: "48 horas antes" },
];

export const CANCEL_VALUES: number[] = CANCEL_OPTIONS.map((option) => option.value);

export function describeCancelNotice(minutes: number): string {
  if (minutes <= 0) {
    return "até o horário do atendimento";
  }

  const hours = minutes / 60;

  return `até ${hours} ${hours === 1 ? "hora" : "horas"} antes do horário`;
}

export type CancelDecision = {
  allowed: boolean;
  reason: "ok" | "past" | "too_late" | "closed";
};

export function decideCancel(
  status: string,
  startMs: number,
  nowMs: number,
  cancelMin: number,
): CancelDecision {
  if (status !== "aguardando" && status !== "agendado") {
    return { allowed: false, reason: "closed" };
  }

  if (startMs <= nowMs) {
    return { allowed: false, reason: "past" };
  }

  // Pedido ainda nao confirmado pode ser retirado a qualquer momento.
  if (status === "aguardando") {
    return { allowed: true, reason: "ok" };
  }

  const deadlineMs = startMs - Math.max(cancelMin, 0) * 60000;

  return nowMs <= deadlineMs
    ? { allowed: true, reason: "ok" }
    : { allowed: false, reason: "too_late" };
}

export const CANCEL_REASON_SUGGESTIONS = [
  "Imprevisto com o profissional",
  "Profissional indisponível",
  "Problema no estabelecimento",
  "Não vamos abrir neste dia",
];