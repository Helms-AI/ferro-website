import { useEffect, useState } from "react";
import { getProjectBySlug } from "./data/ecosystem";
import { SiteHeader } from "./organisms/SiteHeader";
import { SiteFooter } from "./organisms/SiteFooter";
import { HomePage } from "./pages/HomePage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { EvaluatePage } from "./pages/EvaluatePage";
import { ThemesPage } from "./pages/ThemesPage";

type ActiveRoute =
  | { readonly kind: "home" }
  | { readonly kind: "evaluate" }
  | { readonly kind: "themes"; readonly id?: string }
  | { readonly kind: "project"; readonly slug: string };

function parseRouteFromHash(): ActiveRoute {
  const hash = window.location.hash;
  if (hash === "#/themes") return { kind: "themes" };
  const theme = /^#\/themes\/([a-z0-9-]+)\/([a-z0-9-]{1,64})$/.exec(hash);
  if (theme) return { kind: "themes", id: `${theme[1]}.${theme[2]}` };
  if (hash === "#/evaluate") {
    return { kind: "evaluate" };
  }
  const match = /^#\/project\/([a-z0-9-]+)$/.exec(hash);
  if (match?.[1]) {
    return { kind: "project", slug: match[1] };
  }
  return { kind: "home" };
}

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    return attr === "light" ? "light" : "dark";
  });
  const [route, setRoute] = useState<ActiveRoute>(() => parseRouteFromHash());

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("ferro-web-theme", theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  function openProject(slug: string) {
    window.location.hash = `#/project/${slug}`;
    setRoute({ kind: "project", slug });
    window.scrollTo({ top: 0 });
  }

  function openEvaluate() {
    window.location.hash = "#/evaluate";
    setRoute({ kind: "evaluate" });
    window.scrollTo({ top: 0 });
  }

  function navigateHome(sectionId?: string) {
    if (route.kind !== "home") {
      window.location.hash = "#/";
      setRoute({ kind: "home" });
      if (sectionId) {
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        }, 40);
      } else {
        window.scrollTo({ top: 0 });
      }
      return;
    }
    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const activeProject =
    route.kind === "project" ? getProjectBySlug(route.slug) : undefined;

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content")?.focus();
      }}>
        Skip to content
      </a>
      <SiteHeader
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        onNavigateHome={navigateHome}
        onOpenEvaluate={openEvaluate}
        isEvaluateActive={route.kind === "evaluate"}
        isThemesActive={route.kind === "themes"}
      />
      <main id="main-content" tabIndex={-1}>
        {route.kind === "themes" ? (
          <ThemesPage key={route.id ?? "gallery"} id={route.id} />
        ) : route.kind === "evaluate" ? (
          <EvaluatePage onBackHome={() => navigateHome()} />
        ) : activeProject ? (
          <ProjectDetailPage
            project={activeProject}
            onBackHome={() => navigateHome()}
            onOpenProject={openProject}
          />
        ) : (
          <HomePage
            onOpenProject={openProject}
            onScrollToSection={(sectionId) => navigateHome(sectionId)}
            onOpenEvaluate={openEvaluate}
          />
        )}
      </main>
      <SiteFooter />
    </>
  );
}
