import { createHash, randomBytes } from "node:crypto";

export const LINK_CODE_PATTERN = /^[A-Za-z0-9_-]{16,64}$/;
export const LINK_CODE_TTL_MINUTES = 15;

export function hashLinkCode(code: string): string {
  return createHash("sha256").update(code).digest("hex");
}

// O codigo vai no link; so o hash e guardado no banco.
export function generateLinkCode(): { code: string; hash: string } {
  const code = randomBytes(18).toString("base64url");

  return { code, hash: hashLinkCode(code) };
}