import { useEffect, useState, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { Layers } from "lucide-react";
import "../src/theme/tokens.css";
import "../src/theme/ferro-tokens.css";
import "../src/styles/base.css";
import { ThemeSwitch } from "../src/atoms/ThemeSwitch";
import { ThemesPage, themeIdFromHash } from "../src/pages/ThemesPage";
import { themeEngine } from "../src/theme/engine";
import { themeRegistry } from "../src/theme/registry";

declare const __THEME_ENGINE__: string;
const engine = themeEngine(Uint8Array.from(atob(__THEME_ENGINE__), c => c.charCodeAt(0)));
const registry = themeRegistry(undefined, fetch, engine);

function Catalog(): ReactElement {
  const [id, setId] = useState(() => themeIdFromHash(location.hash));
  const [light, setLight] = useState(() => matchMedia("(prefers-color-scheme: light)").matches);
  const theme = light ? "light" : "dark";
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    function navigate(): void {
      setId(themeIdFromHash(location.hash));
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content" onClick={event => {
        event.preventDefault();
        document.getElementById("main-content")?.focus();
      }}>Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <span className="brand-mark"><Layers aria-hidden="true" strokeWidth={1.5} />Ferro</span>
          <ThemeSwitch theme={theme} onToggle={() => setLight(previous => !previous)} />
        </div>
      </header>
      <main tabIndex={-1} id="main-content">
        <ThemesPage key={id ?? "gallery"} id={id} registry={registry} />
      </main>
    </>
  );
}

const root = document.getElementById("root");
if (root) createRoot(root).render(<Catalog />);
