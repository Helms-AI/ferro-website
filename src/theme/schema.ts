export const packageLimit = 262144;
export const roles = ["bg_canvas", "bg_surface", "text_primary", "accent"] as const;
export type Role = typeof roles[number];
export type Palette = Readonly<Record<Role, string>>;

const bases = {
  dark: ["ferro", "obsidian", "cobalt"],
  light: ["ferro-light", "paper", "cobalt-light"],
  "high-contrast": ["high-contrast"]
} as const;
export type Mode = keyof typeof bases;

const colors = [
  ...roles, "bg_rail", "bg_elevated", "border_row", "border_subtle", "border_strong",
  "text_secondary", "text_muted", "accent_fg", "accent_soft", "success", "success_soft",
  "danger", "danger_soft", "info", "info_soft", "warning", "warning_soft", "reason",
  "reason_soft", "signal", "signal_node", "signal_soft", "focus_ring",
  "chart_series_1", "chart_series_2", "chart_series_3", "chart_series_4", "chart_series_5",
  "chart_series_6", "chart_series_7", "chart_series_8", "chart_grid", "chart_axis", "chart_tick",
  "chart_tooltip_bg", "chart_tooltip_fg", "chart_tooltip_border", "terminal_bg", "terminal_fg",
  "terminal_cursor", "terminal_selection_bg", "terminal_ansi_red", "terminal_ansi_green",
  "terminal_ansi_yellow", "terminal_ansi_blue", "terminal_ansi_magenta", "terminal_ansi_cyan",
  "terminal_ansi_muted"
] as const;
const fonts = ["font_sans", "font_display", "font_mono"] as const;
const radii = ["radius_sm", "atom_button_radius_px", "atom_input_radius_px", "atom_badge_radius_px"] as const;
const spacing = ["space_xs", "space_sm", "space_md", "space_lg", "space_xl"] as const;
const durations = ["dur_fast_ms", "dur_med_ms", "dur_slow_ms"] as const;
const numbers = [...radii, ...spacing, ...durations] as const;
type Tokens = Partial<Record<typeof colors[number] | typeof fonts[number], string>
  & Record<typeof numbers[number], number>>;

export interface Variant {
  readonly mode: Mode;
  readonly base: typeof bases[Mode][number];
  readonly tokens: Readonly<Tokens>;
  readonly preview?: Palette;
}

export interface Listing {
  readonly id: string;
  readonly name: string;
  readonly author: string;
  readonly publisher: "official" | "verified" | "community";
  readonly description: string;
  readonly license: "CC0-1.0" | "MIT" | "CC-BY-4.0";
  readonly version: string;
  readonly modes: readonly Mode[];
  readonly sha256: string;
  readonly size: number;
  readonly path: string;
  readonly preview: Palette;
}

export class InvalidTheme extends Error {}

function check(condition: unknown): asserts condition {
  if (!condition) throw new InvalidTheme();
}

function object(value: unknown): value is { [key: string]: unknown } {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function fields<const K extends string>(value: unknown, keys: readonly K[]): value is Record<K, unknown> {
  return object(value) && Object.keys(value).length === keys.length && keys.every(k => Object.hasOwn(value, k));
}

function oneOf<const T extends string>(values: readonly T[], value: unknown): value is T {
  return values.some(v => v === value);
}

function list(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

function plain(value: unknown): value is string {
  return typeof value === "string" && !/[<>\p{Cc}\p{Bidi_Control}]/u.test(value);
}

function color(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

function mode(value: unknown): value is Mode {
  return typeof value === "string" && Object.hasOwn(bases, value);
}

export function parsePalette(value: unknown): Palette {
  check(fields(value, roles));
  const { bg_canvas, bg_surface, text_primary, accent } = value;
  check(color(bg_canvas) && color(bg_surface) && color(text_primary) && color(accent));
  return { bg_canvas, bg_surface, text_primary, accent };
}

export function parseListing(value: unknown): Listing {
  check(fields(value, ["id", "name", "author", "publisher", "description", "license", "version",
    "modes", "sha256", "size", "path", "preview"]));
  const { id, name, author, publisher, description, license, version, modes, sha256, size, path, preview } = value;
  check(typeof author === "string" && /^[a-z0-9-]+$/.test(author));
  check(typeof id === "string" && id.startsWith(author + "."));
  const slug = id.slice(author.length + 1);
  check(slug.length <= 64 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug));
  check(plain(name) && name.length > 0 && !name.startsWith(" ") && !name.endsWith(" ")
    && Array.from(name).length <= 80 && plain(description));
  check(oneOf(["official", "verified", "community"], publisher));
  check(oneOf(["CC0-1.0", "MIT", "CC-BY-4.0"], license));
  check(typeof version === "string" && /^(0|[1-9]\d*)(\.(0|[1-9]\d*)){2}$/.test(version));
  check(path === `v1/themes/${author}/${slug}/${version}/theme.ferro-theme.json`);
  check(list(modes) && modes.length >= 1 && modes.length <= 3 && modes.every(mode)
    && new Set(modes).size === modes.length);
  check(typeof sha256 === "string" && /^[a-f0-9]{64}$/i.test(sha256));
  check(typeof size === "number" && Number.isInteger(size) && size > 0 && size <= packageLimit);
  return { id, name, author, publisher, description, license, version, modes, sha256, size, path,
    preview: parsePalette(preview) };
}

export function parseCatalog(value: unknown): readonly Listing[] {
  check(fields(value, ["schema_version", "revision", "themes"]) && value.schema_version === 1);
  check(typeof value.revision === "number" && Number.isSafeInteger(value.revision) && value.revision >= 0);
  check(list(value.themes));
  const items = value.themes.map(parseListing);
  check(new Set(items.map(item => item.id)).size === items.length);
  return items;
}

function resolveTokens(input: unknown): Tokens {
  check(object(input));
  const source = input;
  const result: Tokens = {};
  const resolving = new Set<string>();
  function resolve(key: string): string | number {
    check(oneOf([...colors, ...fonts, ...numbers], key) && Object.hasOwn(source, key) && !resolving.has(key));
    const prior = result[key];
    if (prior !== undefined) return prior;
    resolving.add(key);
    const raw = source[key];
    const reference = typeof raw === "string" && /^\{([a-z0-9_]+)\}$/.exec(raw);
    const value = reference && reference[1] ? resolve(reference[1]) : raw;
    if (oneOf(colors, key)) {
      check(color(value));
      result[key] = value;
    } else if (oneOf(fonts, key)) {
      check(typeof value === "string" && /^[a-zA-Z0-9 _-]{1,64}$/.test(value)
        && /[a-zA-Z]/.test(value) && value.trim() === value);
      result[key] = value;
    } else {
      const max = oneOf(radii, key) ? 24 : oneOf(spacing, key) ? 128 : 5000;
      check(typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= max);
      result[key] = value;
    }
    resolving.delete(key);
    return value;
  }
  Object.keys(source).forEach(resolve);
  return result;
}

export function parsePackage(value: unknown, item: Listing): readonly Variant[] {
  check(fields(value, ["schema_version", "contract_id", "id", "name", "version", "variants"]));
  check(value.schema_version === 1 && value.contract_id === "@ferro/theme-schema@1");
  check(value.id === item.id.slice(item.author.length + 1) && value.name === item.name && value.version === item.version);
  check(list(value.variants) && value.variants.length === item.modes.length);
  return value.variants.map((variant, index): Variant => {
    check(fields(variant, ["mode", "base", "tokens"]));
    const { mode: appearance, base } = variant;
    check(mode(appearance) && appearance === item.modes[index] && oneOf(bases[appearance], base));
    const tokens = resolveTokens(variant.tokens);
    if (index === 0) {
      for (const role of roles) {
        const override = tokens[role];
        check(!override || override.toLowerCase() === item.preview[role].toLowerCase());
      }
    }
    return { mode: appearance, base, tokens };
  });
}
