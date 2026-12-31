import { useEffect, useState } from "react";
import { getProjectBySlug } from "./data/ecosystem";
import { SiteHeader } from "./organisms/SiteHeader";
import { SiteFooter } from "./organisms/SiteFooter";
import { HomePage } from "./pages/HomePage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";

function parseSlugFromHash(): string | null {
  const hash = window.location.hash;
  const match = /^#\/project\/([a-z0-9-]+)$/.exec(hash);
  return match?.[1] ?? null;
}

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    return attr === "light" ? "light" : "dark";
  });
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    parseSlugFromHash()
  );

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
      setActiveSlug(parseSlugFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  function openProject(slug: string) {
    window.location.hash = `#/project/${slug}`;
    setActiveSlug(slug);
    window.scrollTo({ top: 0 });
  }

  function navigateHome(sectionId?: string) {
    if (activeSlug !== null) {
      window.location.hash = "#/";
      setActiveSlug(null);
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

  const activeProject = activeSlug ? getProjectBySlug(activeSlug) : undefined;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        onNavigateHome={navigateHome}
      />
      <main id="main-content">
        {activeProject ? (
          <ProjectDetailPage
            project={activeProject}
            onBackHome={() => navigateHome()}
            onOpenProject={openProject}
          />
        ) : (
          <HomePage
            onOpenProject={openProject}
            onScrollToSection={(sectionId) => navigateHome(sectionId)}
          />
        )}
      </main>
      <SiteFooter />
    </>
  );
}
