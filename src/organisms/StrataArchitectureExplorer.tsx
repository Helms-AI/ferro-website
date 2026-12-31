import { useState } from "react";
import {
  ECOSYSTEM_LAYERS,
  FERRO_PROJECTS,
  getProjectBySlug
} from "../data/ecosystem";
import type { ProjectSpec } from "../types/ecosystem";

export interface StrataArchitectureExplorerProps {
  readonly onOpenProject: (slug: string) => void;
}

const SUPPORT_RAIL_SLUGS: readonly string[] = [
  "ferro-marketplace",
  "ferro-rulebook-hub",
  "ferro-workflows"
];

export function StrataArchitectureExplorer({
  onOpenProject
}: StrataArchitectureExplorerProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>("ferro-designer");
  const selectedProject: ProjectSpec =
    getProjectBySlug(selectedSlug) ?? FERRO_PROJECTS[0]!;

  const connectedSlugs = new Set(
    selectedProject.connections.map((c) => c.targetSlug)
  );
  const reverseConnectedSlugs = new Set(
    FERRO_PROJECTS.filter((p) =>
      p.connections.some((c) => c.targetSlug === selectedProject.slug)
    ).map((p) => p.slug)
  );

  function nodeStateClass(slug: string): string {
    if (slug === selectedProject.slug) return "is-selected";
    if (connectedSlugs.has(slug) || reverseConnectedSlugs.has(slug)) {
      return "is-connected";
    }
    return "is-dimmed";
  }

  return (
    <section
      id="architecture"
      className="band"
      aria-labelledby="architecture-heading"
    >
      <div className="container">
        <div className="band-header">
          <div>
            <h2 id="architecture-heading">How every Ferro project fits together</h2>
            <p className="band-subtitle">
              Select any layer node to highlight the contracts it uses and the
              applications it powers. No tangled graph at rest.
            </p>
          </div>
        </div>

        <div className="strata-shell">
          <div className="strata-stack" role="list" aria-label="Architecture strata">
            {ECOSYSTEM_LAYERS.map((layer) => {
              const projects = layer.projectSlugs
                .filter((slug) => !SUPPORT_RAIL_SLUGS.includes(slug))
                .map((slug) => getProjectBySlug(slug))
                .filter((p): p is ProjectSpec => Boolean(p));

              return (
                <div key={layer.id} className="stratum-row" role="listitem">
                  <div className="stratum-meta">
                    <span className="stratum-name">{layer.name}</span>
                    <span className="stratum-desc">{layer.summary}</span>
                  </div>
                  <div className="stratum-nodes">
                    {projects.map((project) => (
                      <button
                        key={project.slug}
                        type="button"
                        className={`node-btn ${nodeStateClass(project.slug)}`}
                        aria-pressed={project.slug === selectedProject.slug}
                        onClick={() => setSelectedSlug(project.slug)}
                      >
                        {project.shortName}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="strata-detail" aria-live="polite">
            <div>
              <h3>{selectedProject.name}</h3>
              <p className="stratum-desc" style={{ marginTop: "4px" }}>
                {selectedProject.tagline}
              </p>
            </div>

            {selectedProject.connections.length > 0 && (
              <ul className="strata-detail-list">
                {selectedProject.connections.map((conn) => {
                  const target = getProjectBySlug(conn.targetSlug);
                  if (!target) return null;
                  return (
                    <li
                      key={`${conn.targetSlug}-${conn.contract}`}
                      className="strata-detail-item"
                    >
                      <span className="strata-detail-contract">
                        {conn.direction === "uses" ? "Uses" : "Powers"} {conn.contract}
                      </span>
                      <strong>{target.name}:</strong> {conn.summary}
                    </li>
                  );
                })}
              </ul>
            )}

            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => onOpenProject(selectedProject.slug)}
            >
              Open {selectedProject.shortName} page
            </button>
          </aside>
        </div>

        <div className="strata-rail" aria-label="Shared ecosystem infrastructure">
          <span className="strata-rail-label">Supporting rails</span>
          {SUPPORT_RAIL_SLUGS.map((slug) => {
            const p = getProjectBySlug(slug);
            if (!p) return null;
            return (
              <button
                key={p.slug}
                type="button"
                className={`node-btn ${nodeStateClass(p.slug)}`}
                aria-pressed={p.slug === selectedProject.slug}
                onClick={() => setSelectedSlug(p.slug)}
              >
                {p.shortName}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
