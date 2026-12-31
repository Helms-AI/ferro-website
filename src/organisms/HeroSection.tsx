export interface HeroSectionProps {
  readonly onExploreApplications: () => void;
  readonly onViewArchitecture: () => void;
}

export function HeroSection({
  onExploreApplications,
  onViewArchitecture
}: HeroSectionProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            Systems speed for native apps and agent tools.
          </h1>
          <p className="hero-lead">
            Ferro is a self-hosted, zero-GC programming language powering a
            family of native desktop studios, shared UI contracts, and local
            agent runtimes without Electron.
          </p>
          <div className="hero-facts" aria-label="Compiler facts">
            <span>379 KB compiler binary</span>
            <span>~1.1s self-build</span>
            <span>0-byte 3-stage fixed point</span>
          </div>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onExploreApplications}
            >
              Explore applications
            </button>
            <button
              type="button"
              className="btn"
              onClick={onViewArchitecture}
            >
              View architecture
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="/media/artwork/hero-ferro-forge.jpg"
            alt="Layered matte anodized slate sculpture illustrating the Ferro compiler, microkernel, contracts, and native applications"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
