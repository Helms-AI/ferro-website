import { HeroSection } from "../organisms/HeroSection";
import { ProofSection } from "../organisms/ProofSection";
import { StrataArchitectureExplorer } from "../organisms/StrataArchitectureExplorer";
import { WorkflowWalkthrough } from "../organisms/WorkflowWalkthrough";
import { FlagshipAppShowcase } from "../organisms/FlagshipAppShowcase";
import { ProjectDirectorySection } from "../organisms/ProjectDirectorySection";

export interface HomePageProps {
  readonly onOpenProject: (slug: string) => void;
  readonly onScrollToSection: (sectionId: string) => void;
  readonly onOpenEvaluate: () => void;
}

export function HomePage({ onOpenProject, onScrollToSection, onOpenEvaluate }: HomePageProps) {
  return (
    <>
      <HeroSection
        onExploreApplications={() => onScrollToSection("applications")}
        onViewArchitecture={() => onScrollToSection("architecture")}
      />

      <ProofSection onOpenEvaluate={onOpenEvaluate} />

      <StrataArchitectureExplorer onOpenProject={onOpenProject} />

      <WorkflowWalkthrough onOpenProject={onOpenProject} />

      <section className="band" aria-labelledby="runtime-story-heading">
        <div className="container editorial-split">
          <div className="editorial-copy">
            <h2 id="runtime-story-heading">
              One compiled core, native OS shells everywhere
            </h2>
            <p>
              Instead of shipping a separate Chromium runtime per application,
              every Ferro studio links a compact pure-Ferro MVU core to native
              macOS, Linux, Windows, or WASM shells via plugger.lock and
              zero-vtable traits.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", paddingTop: "var(--space-2)" }}>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => onOpenProject("ferro")}
              >
                Ferro compiler
              </button>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => onOpenProject("ferro-plugger")}
              >
                Ferro Plugger
              </button>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => onOpenProject("ferro-ui")}
              >
                Ferro UI
              </button>
            </div>
          </div>
          <div className="editorial-media">
            <img
              src="/media/artwork/editorial-compiler-runtime.jpg"
              alt="Precision milled graphite lattice modules linked by a single crimson trace representing the pure-Ferro compiler and runtime stack"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <FlagshipAppShowcase onOpenProject={onOpenProject} />

      <section className="band" aria-labelledby="agent-story-heading">
        <div className="container editorial-split">
          <div className="editorial-media">
            <img
              src="/media/artwork/editorial-agent-ecosystem.jpg"
              alt="Four dark glass and anodized metal nodes exchanging crimson and cobalt signals representing multi-agent protocol coordination"
              loading="lazy"
            />
          </div>
          <div className="editorial-copy">
            <h2 id="agent-story-heading">
              Built for multi-harness agent workflows
            </h2>
            <p>
              Every Ferro app speaks native CLI and stdio MCP using the same
              contracts. Discovery finds installed harnesses automatically, ACP
              handles deterministic JSON-RPC framing, and Memories supplies
              concise, secret-free context across tools.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", paddingTop: "var(--space-2)" }}>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => onOpenProject("ferro-harness-detection")}
              >
                Harness Detection
              </button>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => onOpenProject("ferro-acp")}
              >
                Ferro ACP
              </button>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => onOpenProject("ferro-marketplace")}
              >
                Marketplace
              </button>
            </div>
          </div>
        </div>
      </section>

      <ProjectDirectorySection onOpenProject={onOpenProject} />
    </>
  );
}
