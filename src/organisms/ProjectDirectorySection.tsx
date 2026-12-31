import { useState } from "react";
import { FERRO_PROJECTS } from "../data/ecosystem";
import type { ProjectCategory } from "../types/ecosystem";
import { ProjectDirectoryCard } from "../molecules/ProjectDirectoryCard";

export interface ProjectDirectorySectionProps {
  readonly onOpenProject: (slug: string) => void;
}

const FILTER_OPTIONS: readonly { readonly id: ProjectCategory; readonly label: string }[] = [
  { id: "all", label: "All repositories" },
  { id: "applications", label: "Applications" },
  { id: "compiler-ui", label: "Compiler & UI" },
  { id: "agent-infra", label: "Agent infrastructure" }
];

export function ProjectDirectorySection({
  onOpenProject
}: ProjectDirectorySectionProps) {
  const [category, setCategory] = useState<ProjectCategory>("all");

  const visible =
    category === "all"
      ? FERRO_PROJECTS
      : FERRO_PROJECTS.filter((p) => p.category === category);

  return (
    <section
      id="ecosystem"
      className="band"
      aria-labelledby="ecosystem-heading"
    >
      <div className="container">
        <div className="band-header">
          <div>
            <h2 id="ecosystem-heading">Ecosystem directory</h2>
            <p className="band-subtitle">
              All 16 public repositories spanning the compiler, shared UI and
              microkernel runtimes, agent protocols, and native applications.
            </p>
          </div>
          <div className="filter-bar" role="group" aria-label="Filter projects">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="tab-btn"
                aria-pressed={category === opt.id}
                onClick={() => setCategory(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="directory-grid">
          {visible.map((project) => (
            <ProjectDirectoryCard
              key={project.slug}
              project={project}
              onOpenProject={onOpenProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
