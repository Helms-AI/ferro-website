import { InvalidTheme, packageLimit, parsePalette, type Palette } from "./schema.ts";

export type PreviewEngine = (source: Uint8Array<ArrayBuffer>) => Promise<Palette>;

const pageSize = 65536;
const stringSize = 24;

// The wasm32 preview bridge takes a result pointer, then a UTF-8 pointer,
// length and capacity. Its returned string has an aligned pair of u64s.
function invoke(module: WebAssembly.Module, source: Uint8Array<ArrayBuffer>): Palette {
  const { memory, validated_theme_preview_json: validate, ferro_wasm_is_trapped: trapped } =
    new WebAssembly.Instance(module).exports;
  if (!(memory instanceof WebAssembly.Memory) || typeof validate !== "function" || typeof trapped !== "function") {
    throw new InvalidTheme();
  }
  const out = memory.grow(Math.ceil((stringSize + source.length) / pageSize)) * pageSize;
  const input = out + stringSize;
  new Uint8Array(memory.buffer, input, source.length).set(source);
  const size = BigInt(source.length);
  validate(out, input, size, size);
  if (trapped() !== 0) throw new InvalidTheme();

  const result = new DataView(memory.buffer, out, stringSize);
  const start = result.getUint32(0, true);
  const length = result.getBigUint64(8, true);
  if (length === 0n || length > 512n || start + Number(length) > memory.buffer.byteLength) {
    throw new InvalidTheme();
  }
  const bytes = new Uint8Array(memory.buffer, start, Number(length));
  return parsePalette(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)));
}

export function themeEngine(binary: Uint8Array<ArrayBuffer>): PreviewEngine {
  let compiled: Promise<WebAssembly.Module> | undefined;
  return async source => {
    if (!source.length || source.length > packageLimit) throw new InvalidTheme();
    try {
      compiled ??= WebAssembly.compile(binary);
      return invoke(await compiled, source);
    } catch {
      throw new InvalidTheme();
    }
  };
}
