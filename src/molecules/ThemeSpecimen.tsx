import { useState, type CSSProperties, type ReactElement } from "react";
import { Layers, Palette as PaletteIcon } from "lucide-react";
import { roles, type Listing, type Mode, type Palette, type Role, type Variant } from "../theme/schema";

export const modeNames: Readonly<Record<Mode, string>> = {
  dark: "Dark", light: "Light", "high-contrast": "High contrast"
};
const labels: Readonly<Record<Role, string>> = {
  bg_canvas: "Canvas", bg_surface: "Surface", text_primary: "Text", accent: "Accent"
};

interface SampleProps {
  readonly item: Listing;
}
interface SpecimenProps extends SampleProps {
  readonly variants: readonly Variant[];
}
interface SampleStyle extends CSSProperties {
  "--canvas"?: string;
  "--surface"?: string;
  "--ink"?: string;
  "--highlight"?: string;
  "--corner"?: string;
}

function sampleStyle(colors: Partial<Palette>): SampleStyle {
  return {
    "--canvas": colors.bg_canvas, "--surface": colors.bg_surface,
    "--ink": colors.text_primary, "--highlight": colors.accent
  };
}

function luminance(hex: string): number {
  function linear(offset: number): number {
    const channel = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }
  return 0.2126 * linear(1) + 0.7152 * linear(3) + 0.0722 * linear(5);
}

function readable(colors: Partial<Palette>): boolean {
  if (!colors.text_primary) return false;
  const ink = luminance(colors.text_primary) + 0.05;
  return [colors.bg_canvas, colors.bg_surface].every(background => {
    if (!background) return false;
    const surface = luminance(background) + 0.05;
    return Math.max(ink, surface) / Math.min(ink, surface) >= 7;
  });
}

export function ThemeSwatches({ item }: SampleProps): ReactElement {
  return (
    <div className="theme-art" style={sampleStyle(item.preview)} aria-hidden="true">
      <div className="theme-print">
        <Layers size={30} strokeWidth={1.5} />
        <span>Aa</span>
      </div>
      <div className="theme-strip">
        {roles.map(role => <span key={role} style={{ backgroundColor: item.preview[role] }} />)}
      </div>
    </div>
  );
}

export function ThemeSpecimen({ item, variants }: SpecimenProps): ReactElement {
  const [index, setIndex] = useState(0);
  const [role, setRole] = useState<Role>("accent");
  const variant = variants[index];
  if (!variant) return <p>No preview available.</p>;
  const { tokens } = variant;
  const colors: Partial<Palette> = variant.preview ?? (index === 0 ? item.preview : tokens);
  const useSiteColors = !readable(colors);
  const radius = tokens.atom_button_radius_px ?? tokens.radius_sm;
  const style: SampleStyle = {
    ...sampleStyle(colors),
    "--corner": radius === undefined ? undefined : `${radius}px`,
    fontFamily: tokens.font_sans && `"${tokens.font_sans}", var(--font-sans)`
  };
  return (
    <section className="theme-specimen" aria-label="Theme preview">
      <div className="specimen-header">
        <h2>Live preview</h2>
        {variants.length === 1 ? <span>{modeNames[variant.mode]}</span> : (
          <fieldset className="theme-modes" aria-label="Preview mode">
            {variants.map(({ mode }, i) => (
              <label key={mode}>
                <input type="radio" name="mode" checked={i === index} onChange={() => setIndex(i)} />
                {modeNames[mode]}
              </label>
            ))}
          </fieldset>
        )}
      </div>
      <div className="palette-app" data-site-colors={useSiteColors} style={style}>
        <div className="palette-title"><PaletteIcon size={20} strokeWidth={1.5} />Palette</div>
        <div className="palette-workspace">
          <fieldset aria-label="Color role">
            {roles.map(key => (
              <label key={key}>
                <input type="radio" name="role" checked={key === role} onChange={() => setRole(key)} />
                <span className={`paint-${key}`} />
                {labels[key]}
              </label>
            ))}
          </fieldset>
          <div className="color-inspector">
            <div className={`color-sample paint-${role}`} />
            <strong>{labels[role]}</strong>
            <output className="mono">{colors[role] ?? "Inherited"}</output>
          </div>
        </div>
      </div>
      <p className="theme-meta">Base <code>{variant.base}</code>
        {useSiteColors && " · Controls use site colors for readability."}
        {roles.some(key => !colors[key]) && " Inherited swatches use site colors."}
      </p>
    </section>
  );
}
