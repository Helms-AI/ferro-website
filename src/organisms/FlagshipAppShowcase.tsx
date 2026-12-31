import { FERRO_PROJECTS, getRelatedProjects } from "../data/ecosystem";
import { StatusTag } from "../atoms/StatusTag";
import { ScreenshotGallery } from "../molecules/ScreenshotGallery";

export interface FlagshipAppShowcaseProps {
  readonly onOpenProject: (slug: string) => void;
}

const FLAGSHIP_SLUGS: readonly string[] = [
  "ferro-designer",
  "ferro-ai-studio",
  "ferro-capture",
  "ferro-memories",
  "ferro-disk"
];

export function FlagshipAppShowcase({
  onOpenProject
}: FlagshipAppShowcaseProps) {
  const apps = FLAGSHIP_SLUGS.flatMap((slug) => {
    const found = FERRO_PROJECTS.find((p) => p.slug === slug);
    return found ? [found] : [];
  });

  return (
    <section
      id="applications"
      className="band"
      aria-labelledby="applications-heading"
    >
      <div className="container">
        <div className="band-header">
          <div>
            <h2 id="applications-heading">Native applications</h2>
            <p className="band-subtitle">
              Five local-first studios sharing one compiler, one microkernel,
              and typed contracts across every interface.
            </p>
          </div>
        </div>

        <div className="flagship-list">
          {apps.map((app) => {
            const related = getRelatedProjects(app);
            return (
              <article
                key={app.slug}
                id={`app-${app.slug}`}
                className="flagship-row"
              >
                <div className="flagship-head">
                  <div className="flagship-title-group">
                    {app.iconSrc && (
                      <img
                        src={app.iconSrc}
                        alt=""
                        className="flagship-icon"
                        width={40}
                        height={40}
                      />
                    )}
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "var(--space-2)",
                          flexWrap: "wrap"
                        }}
                      >
                        <h3>{app.name}</h3>
                        <StatusTag status={app.status} />
                      </div>
                      <p className="flagship-tagline">{app.tagline}</p>
                    </div>
                  </div>
                  <a
                    href={`#/project/${app.slug}`}
                    className="btn btn-quiet"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenProject(app.slug);
                    }}
                  >
                    Full details
                  </a>
                </div>

                <div className="flagship-body">
                  <ScreenshotGallery
                    screenshots={app.screenshots}
                    fallbackArtwork={app.artworkSrc}
                    fallbackAlt={`${app.name} visual architecture`}
                  />

                  <div className="spec-rail">
                    <p className="spec-desc">{app.description}</p>

                    <div>
                      <div className="spec-block-label">Contracts</div>
                      <ul className="contract-list">
                        {app.contracts.map((contract) => (
                          <li key={contract}>{contract}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="spec-block-label">Works with</div>
                      <ul className="works-with-list">
                        {related.slice(0, 3).map(({ connection, target }) => (
                          <li key={`${target.slug}-${connection.contract}`}>
                            <a
                              href={`#/project/${target.slug}`}
                              className="works-with-link"
                              onClick={(e) => {
                                e.preventDefault();
                                onOpenProject(target.slug);
                              }}
                            >
                              <strong>{target.name}:</strong> {connection.summary}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="spec-block-label">CLI</div>
                      <pre className="cli-box">{app.cliExample}</pre>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
