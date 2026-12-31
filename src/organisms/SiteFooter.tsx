export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <strong style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
            Ferro
          </strong>
          <span className="footer-meta">
            Design tokens synced from Ferro Designer (ferro-web v1.1.0, lock 4657eabde46f22ec)
          </span>
        </div>
        <div className="footer-links">
          <a href="https://github.com/Helms-AI/ferro" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://github.com/Helms-AI/ferro-designer"
            target="_blank"
            rel="noreferrer"
          >
            Ferro Designer
          </a>
          <a
            href="https://github.com/Helms-AI/ferro-marketplace"
            target="_blank"
            rel="noreferrer"
          >
            Marketplace
          </a>
          <a
            href="https://github.com/Helms-AI/ferro-website"
            target="_blank"
            rel="noreferrer"
          >
            Site source
          </a>
        </div>
      </div>
    </footer>
  );
}
