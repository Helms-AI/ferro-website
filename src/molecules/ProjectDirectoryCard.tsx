import type { ProjectSpec } from "../types/ecosystem";
import { StatusTag } from "../atoms/StatusTag";

export interface ProjectDirectoryCardProps {
  readonly project: ProjectSpec;
  readonly onOpenProject: (slug: string) => void;
}

export function ProjectDirectoryCard({
  project,
  onOpenProject
}: ProjectDirectoryCardProps) {
  return (
    <a
      href={`#/project/${project.slug}`}
      className="dir-cell"
      onClick={(e) => {
        e.preventDefault();
        onOpenProject(project.slug);
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div className="dir-top">
          <span className="dir-title">{project.name}</span>
          <StatusTag status={project.status} />
        </div>
        <p className="dir-tagline">{project.tagline}</p>
      </div>
      <div className="dir-meta">
        <span>{project.version}</span>
        <span>{project.contracts[0] ?? project.repo}</span>
      </div>
    </a>
  );
}
