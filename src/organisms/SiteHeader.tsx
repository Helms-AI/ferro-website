import { ThemeSwitch } from "../atoms/ThemeSwitch";

export interface SiteHeaderProps {
  readonly theme: "dark" | "light";
  readonly onToggleTheme: () => void;
  readonly onNavigateHome: (sectionId?: string) => void;
}

export function SiteHeader({
  theme,
  onToggleTheme,
  onNavigateHome
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#/"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
        >
          <img src="/media/icons/ferro.png" alt="" width={24} height={24} />
          <span>Ferro</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a
            href="#architecture"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome("architecture");
            }}
          >
            Architecture
          </a>
          <a
            href="#applications"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome("applications");
            }}
          >
            Applications
          </a>
          <a
            href="#ecosystem"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome("ecosystem");
            }}
          >
            Projects
          </a>
        </nav>
        <div className="header-actions">
          <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
          <a
            className="btn btn-quiet"
            href="https://github.com/Helms-AI/ferro"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
