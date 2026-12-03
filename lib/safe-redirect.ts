/**
 * Only same-site paths may follow sign-in. The value is appended to `origin`,
 * so `@evil.example` would become `https://app@evil.example` (another host),
 * and `//evil.example` or `/\\evil.example` are read as protocol-relative.
 */
export function safeNextPath(next: string | null, fallback = "/onboarding"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) {
    return fallback;
  }
  return next;
}
