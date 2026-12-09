/**
 * Pure validation helpers for the NEXUS Link Bot.
 * This is a first-pass input policy, not a complete SSRF defense.
 * The server must additionally resolve DNS and reject private/reserved IPs
 * immediately before storing and resolving destinations.
 */

export type LinkValidation =
  | { ok: true; url: string }
  | { ok: false; reason: string };

export function validateDestination(input: string, allowHttp = false): LinkValidation {
  const value = input.trim();
  if (!value || value.length > 2048) {
    return { ok: false, reason: "URL is empty or exceeds 2048 characters." };
  }

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return { ok: false, reason: "Destination must be an absolute URL." };
  }

  const allowedProtocols = allowHttp ? ["https:", "http:"] : ["https:"];
  if (!allowedProtocols.includes(parsed.protocol)) {
    return { ok: false, reason: "Only HTTPS destinations are allowed by default." };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, reason: "URLs containing embedded credentials are not allowed." };
  }
  if (!parsed.hostname || parsed.hostname === "localhost" ||
      parsed.hostname.endsWith(".localhost") ||
      parsed.hostname.endsWith(".local")) {
    return { ok: false, reason: "Local and non-public hostnames are not allowed." };
  }

  // IP literals need server-side classification; do not treat this check as sufficient.
  if (parsed.hostname.startsWith("[") || /^\d{1,3}(\.\d{1,3}){3}$/.test(parsed.hostname)) {
    return { ok: false, reason: "IP-literal destinations require a separate server-side review." };
  }

  parsed.hash = parsed.hash.slice(0, 512);
  return { ok: true, url: parsed.toString() };
}

export function createOpaqueLinkId(randomBytes: Uint8Array): string {
  if (randomBytes.length < 16) {
    throw new Error("At least 128 bits of cryptographically secure randomness are required.");
  }
  return Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
