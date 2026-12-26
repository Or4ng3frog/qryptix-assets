/** Only allow same-site paths, so a crafted login link cannot send users elsewhere. */
export function safeRedirect(target: string | null | undefined, fallback = '/dashboard') {
  if (!target || !target.startsWith('/')) return fallback;
  try {
    const base = 'https://internal.invalid';
    const url = new URL(target, base);
    return url.origin === base ? `${url.pathname}${url.search}${url.hash}` : fallback;
  } catch {
    return fallback;
  }
}
