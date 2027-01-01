import { useEffect, useState, type ReactElement } from "react";
import { ArrowLeft, ArrowUpRight, Download, Link2, Palette } from "lucide-react";
import { ThemeSpecimen, ThemeSwatches, modeNames } from "../molecules/ThemeSpecimen";
import { InvalidTheme, type Listing, type Mode } from "../theme/schema";
import type { Registry, VerifiedTheme } from "../theme/registry";
import "../styles/themes.css";

interface ThemesProps {
  readonly id?: string;
  readonly registry: Registry;
}
interface DetailProps {
  readonly item: Listing;
  readonly verified: VerifiedTheme;
}
type View =
  | { kind: "loading" | "missing" | "offline" | "invalid" }
  | { kind: "gallery"; items: readonly Listing[] }
  | { kind: "detail"; item: Listing; verified: VerifiedTheme };

const publishers = { official: "Official", verified: "Verified", community: "Community" };

export function themeIdFromHash(hash: string): string | undefined {
  const parts = /^#\/themes\/([a-z0-9-]+)\/([a-z0-9-]{1,64})$/.exec(hash);
  return parts ? `${parts[1]}.${parts[2]}` : undefined;
}

interface GalleryProps { readonly items: readonly Listing[] }

function Gallery({ items }: GalleryProps): ReactElement {
  const [filter, setFilter] = useState<Mode | "all">("all");
  const modes = Array.from(new Set(items.flatMap(item => item.modes)));
  const visible = filter === "all" ? items : items.filter(item => item.modes.includes(filter));
  if (!items.length) return (
    <div className="theme-message">
      <Palette size={36} strokeWidth={1.5} aria-hidden="true" />
      <h2>No themes yet</h2>
      <p>Approved themes will appear here when authors publish them.</p>
    </div>
  );
  return (
    <>
      {modes.length > 1 && (
        <div className="theme-filter">
          <label>Mode
            <select value={filter} onChange={event => {
              const value = event.currentTarget.value;
              setFilter(modes.find(mode => mode === value) ?? "all");
            }}>
              <option value="all">All modes</option>
              {modes.map(mode => <option key={mode} value={mode}>{modeNames[mode]}</option>)}
            </select>
          </label>
          <span role="status">{visible.length} {visible.length === 1 ? "theme" : "themes"}</span>
        </div>
      )}
      <ul className="theme-gallery">
        {visible.map(item => (
          <li key={item.id}>
            <a href={`#/themes/${item.id.replace(".", "/")}`}>
              <ThemeSwatches item={item} />
              <div className="theme-caption">
                <h2>{item.name}<ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" /></h2>
                <p>by {item.author}</p>
                <p className="theme-meta">{item.modes.map(m => modeNames[m]).join(" · ")}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function Detail({ item, verified }: DetailProps): ReactElement {
  const [url, setUrl] = useState("");
  const [share, setShare] = useState<"idle" | "copied" | "manual">("idle");
  useEffect(() => {
    const href = URL.createObjectURL(verified.file);
    setUrl(href);
    return () => URL.revokeObjectURL(href);
  }, [verified.file]);
  const link = location.origin + location.pathname + location.hash;
  async function copyLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(link);
      setShare("copied");
    } catch {
      setShare("manual");
    }
  }
  return (
    <div className="theme-detail">
      <div className="theme-info">
        <h1>{item.name}</h1>
        <p>by {item.author} · {publishers[item.publisher]}</p>
        <p>{item.description}</p>
        <dl>
          <dt>Version</dt><dd>{item.version}</dd>
          <dt>License</dt><dd>{item.license}</dd>
          <dt>File size</dt><dd>{item.size.toLocaleString()} bytes</dd>
        </dl>
        <div className="theme-buttons">
          {url && <a className="btn btn-primary" href={url} download={`${item.id}.ferro-theme.json`}>
            <Download size={16} aria-hidden="true" />Download theme
          </a>}
          <button type="button" className="btn" onClick={copyLink}>
            <Link2 size={16} aria-hidden="true" />Copy link
          </button>
        </div>
        <div role="status">
          {share === "copied" && "Link copied"}
          {share === "manual" && <label>Copy this link<input readOnly value={link} onFocus={event => event.target.select()} /></label>}
        </div>
      </div>
      <ThemeSpecimen item={item} variants={verified.variants} />
    </div>
  );
}

export function ThemesPage({ id, registry }: ThemesProps): ReactElement {
  const [view, setView] = useState<View>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    document.getElementById("main-content")?.focus({ preventScroll: true });
    const controller = new AbortController();
    const { signal } = controller;
    const timeout = window.setTimeout(() => {
      controller.abort();
      setView({ kind: "offline" });
    }, 15000);
    async function load(): Promise<View> {
      const items = await registry.catalog(signal);
      if (!id) return { kind: "gallery", items };
      const item = items.find(candidate => candidate.id === id);
      if (!item) return { kind: "missing" };
      return { kind: "detail", item, verified: await registry.download(item, signal) };
    }
    void load().then(next => {
      if (!signal.aborted) setView(next);
    }).catch((error: unknown) => {
      if (!signal.aborted) setView({ kind: error instanceof InvalidTheme ? "invalid" : "offline" });
    }).finally(() => window.clearTimeout(timeout));
    return () => { window.clearTimeout(timeout); controller.abort(); };
  }, [id, registry, attempt]);
  const title = view.kind === "detail" ? view.item.name : "Themes";
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} · Ferro`;
    return () => { document.title = previous; };
  }, [title]);
  return (
    <section className="container themes-page">
      {id ? <a className="theme-back" href="#/themes"><ArrowLeft size={16} aria-hidden="true" />All themes</a> :
        <div className="theme-intro">
          <h1>Themes</h1>
          <p>Explore colors for Ferro apps. Open a theme to try its palette and download the file.</p>
        </div>}
      {view.kind === "gallery" && <Gallery items={view.items} />}
      {view.kind === "detail" && <Detail item={view.item} verified={view.verified} />}
      {view.kind === "loading" && <p role="status">{id ? "Checking theme…" : "Loading themes…"}</p>}
      {view.kind === "missing" && <div className="theme-message"><h1>Theme not found</h1>
        <p>This theme isn’t in the current catalog. Browse all themes to find another.</p></div>}
      {(view.kind === "offline" || view.kind === "invalid") &&
        <div className="theme-message" role="alert">
          <h2>{view.kind === "invalid" ? "We couldn’t verify the theme data" : "Themes are unavailable"}</h2>
          <p>{view.kind === "invalid" ? "The data didn’t match the catalog or file format. Try again later."
            : "The registry didn’t return theme data. Check your connection and try again."}</p>
          <button className="btn" onClick={() => { setView({ kind: "loading" }); setAttempt(n => n + 1); }}>Try again</button>
        </div>}
    </section>
  );
}
