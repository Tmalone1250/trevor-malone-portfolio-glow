const LOCAL_VALIDATION_ORIGIN = "https://portfolio.local";

function hasControlOrBackslash(value: string): boolean {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f || code === 0x5c) {
      return true;
    }
  }
  return false;
}

function safeDecode(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

function isSafeRelativeDestination(trimmed: string): string | null {
  if (!trimmed.startsWith("/")) return null;
  if (trimmed.startsWith("//") || trimmed.startsWith("/\\") || hasControlOrBackslash(trimmed)) {
    return null;
  }
  const decoded = safeDecode(trimmed);
  if (decoded === null || hasControlOrBackslash(decoded)) {
    return null;
  }
  if (decoded.startsWith("//") || decoded.startsWith("/\\")) {
    return null;
  }
  try {
    const resolved = new URL(trimmed, LOCAL_VALIDATION_ORIGIN);
    if (resolved.origin !== LOCAL_VALIDATION_ORIGIN) {
      return null;
    }
    return `${resolved.pathname}${resolved.search}${resolved.hash}`;
  } catch {
    return null;
  }
}

/**
 * Validates link destinations for SafeMarkdown and external-link policies.
 * Permits https:, mailto:, #fragments, and safe same-origin relative paths.
 */
export function validateSafeLinkUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || hasControlOrBackslash(trimmed)) return null;

  const decoded = safeDecode(trimmed);
  if (decoded !== null && hasControlOrBackslash(decoded)) {
    return null;
  }

  if (trimmed.startsWith("#")) {
    return trimmed;
  }

  if (trimmed.startsWith("/")) {
    return isSafeRelativeDestination(trimmed);
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      if (parsed.origin === "null" || hasControlOrBackslash(parsed.href)) {
        return null;
      }
      return parsed.href;
    }
    if (parsed.protocol === "mailto:") {
      if (!parsed.pathname || hasControlOrBackslash(parsed.href)) {
        return null;
      }
      return trimmed;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Validates image sources for SafeMarkdown.
 * Restricts images strictly to safe same-origin relative paths (e.g. /media/...).
 */
export function validateSafeImageUrl(rawSrc: string | undefined): string | null {
  if (!rawSrc) return null;
  const trimmed = rawSrc.trim();
  if (!trimmed) return null;
  return isSafeRelativeDestination(trimmed);
}
