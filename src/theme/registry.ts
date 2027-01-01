import { InvalidTheme, parseCatalog, parseListing, parsePackage, type Listing, type Variant } from "./schema.ts";

export interface VerifiedTheme {
  readonly variants: readonly Variant[];
  readonly file: Blob;
}

export interface Registry {
  catalog(signal: AbortSignal): Promise<readonly Listing[]>;
  download(item: Listing, signal: AbortSignal): Promise<VerifiedTheme>;
}

// Bound the decoded stream even when the server compresses it or omits Content-Length.
async function readPackage(response: Response, item: Listing): Promise<VerifiedTheme> {
  const reader = response.body?.getReader();
  if (!reader) throw new InvalidTheme();
  const bytes = new Uint8Array(item.size);
  let offset = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if (offset + value.length > bytes.length) {
      await reader.cancel();
      throw new InvalidTheme();
    }
    bytes.set(value, offset);
    offset += value.length;
  }
  if (offset !== item.size) throw new InvalidTheme();
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const hex = Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2, "0")).join("");
  if (hex !== item.sha256.toLowerCase()) throw new InvalidTheme();

  let data: unknown;
  try {
    data = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new InvalidTheme();
  }
  return { variants: parsePackage(data, item), file: new Blob([bytes], { type: "application/json" }) };
}

export function themeRegistry(base?: string, request: typeof fetch = fetch): Registry {
  const prefix = (base ?? "").trim().replace(/\/+$/, "");
  async function get(path: string, signal: AbortSignal): Promise<Response> {
    const response = await request(`${prefix}/${path}`, {
      signal, credentials: "omit", redirect: "error", referrerPolicy: "no-referrer"
    });
    if (!response.ok) throw new Error("Registry unavailable");
    return response;
  }
  return {
    async catalog(signal) {
      const response = await get("v1/catalog.json", signal);
      return parseCatalog(await response.json());
    },
    async download(listing, signal) {
      const item = parseListing(listing);
      return readPackage(await get(item.path, signal), item);
    }
  };
}
