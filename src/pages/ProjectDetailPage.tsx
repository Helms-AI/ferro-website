import { ArrowLeft } from "lucide-react";
import { getRelatedProjects } from "../data/ecosystem";
import type { ProjectSpec } from "../types/ecosystem";
import { StatusTag } from "../atoms/StatusTag";
import { ScreenshotGallery } from "../molecules/ScreenshotGallery";

export interface ProjectDetailPageProps {
  readonly project: ProjectSpec;
  readonly onBackHome: () => void;
  readonly onOpenProject: (slug: string) => void;
}

export function ProjectDetailPage({
  project,
  onBackHome,
  onOpenProject
}: ProjectDetailPageProps) {
  const related = getRelatedProjects(project);

  return (
    <section className="band" aria-labelledby="project-title">
      <div className="container">
        <div style={{ marginBottom: "24px" }}>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={onBackHome}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to ecosystem</span>
          </button>
        </div>

        <div className="flagship-head" style={{ marginBottom: "28px" }}>
          <div className="flagship-title-group">
            {project.iconSrc && (
              <img
                src={project.iconSrc}
                alt=""
                className="flagship-icon"
                width={44}
                height={44}
              />
            )}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", flexWrap: "wrap" }}>
                <h1 id="project-title" style={{ fontSize: "clamp(28px, 3.6vw, 42px)" }}>
                  {project.name}
                </h1>
                <StatusTag status={project.status} />
              </div>
              <p className="flagship-tagline">{project.tagline}</p>
            </div>
          </div>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            View on GitHub
          </a>
        </div>

        <div className="detail-layout">
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)", minWidth: 0 }}>
            <ScreenshotGallery
              screenshots={project.screenshots}
              fallbackArtwork={project.artworkSrc}
              fallbackAlt={`${project.name} architecture visual`}
            />

            <div>
              <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>Overview</h2>
              <p style={{ color: "var(--text-secondary)", maxWidth: "68ch", lineHeight: 1.65 }}>
                {project.description}
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>Capabilities</h2>
              <ul className="highlight-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="spec-rail">
            <div>
              <div className="spec-block-label">Repository</div>
              <pre className="cli-box">{project.repo}</pre>
            </div>

            <div>
              <div className="spec-block-label">Version</div>
              <pre className="cli-box">{project.version}</pre>
            </div>

            <div>
              <div className="spec-block-label">Contracts</div>
              <ul className="contract-list">
                {project.contracts.map((contract) => (
                  <li key={contract}>{contract}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="spec-block-label">Quick start</div>
              <pre className="cli-box">{project.cliExample}</pre>
            </div>

            {related.length > 0 && (
              <div>
                <div className="spec-block-label">Works with</div>
                <ul className="works-with-list">
                  {related.map(({ connection, target }) => (
                    <li key={`${target.slug}-${connection.contract}`}>
                      <a
                        href={`#/project/${target.slug}`}
                        className="works-with-link"
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenProject(target.slug);
                        }}
                      >
                        <strong>{target.name}</strong> ({connection.direction === "uses" ? "uses" : "powers"} {connection.contract}): {connection.summary}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
