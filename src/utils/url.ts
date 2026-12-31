const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);

/** True when the value is a syntactically valid `http:` or `https:` URL. */
export const isSafeExternalUrl = (
  value: string | null | undefined,
): boolean => {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  // Reject control characters used to smuggle schemes (e.g. "java\nscript:").
  // eslint-disable-next-line no-control-regex -- intentional: reject control chars in URLs
  if (/[\u0000-\u001f\u007f]/.test(trimmed)) return false;
  try {
    return ALLOWED_PROTOCOLS.has(new URL(trimmed).protocol);
  } catch {
    return false;
  }
};

/**
 * Returns the trimmed URL when it uses `http:` or `https:`, otherwise `undefined`.
 * Safe for binding directly to `href` or `src`.
 */
export const sanitizeExternalUrl = (
  value: string | null | undefined,
): string | undefined => (isSafeExternalUrl(value) ? value!.trim() : undefined);
