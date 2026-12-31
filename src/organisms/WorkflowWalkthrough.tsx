import { useState } from "react";

export interface WorkflowStep {
  readonly id: string;
  readonly label: string;
  readonly appSlug: string;
  readonly appName: string;
  readonly command: string;
  readonly outcome: string;
}

const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    id: "design",
    label: "1. Design",
    appSlug: "ferro-designer",
    appName: "Ferro Designer",
    command: "ferro-designer ds-export --system ferro-web --target web-css",
    outcome: "Updates OKLCH tokens, verifies WCAG and APCA contrast, and live-reloads the running studio."
  },
  {
    id: "render",
    label: "2. Render",
    appSlug: "ferro-ui",
    appName: "Ferro UI & Charts",
    command: "ferro test .",
    outcome: "Compiles one typed UiNode tree and token-bound chart spec to HTML/CSS, TUI ANSI, or SwiftUI IR."
  },
  {
    id: "capture",
    label: "3. Capture",
    appSlug: "ferro-capture",
    appName: "FerroCapture",
    command: "ferro-capture-core --help",
    outcome: "Captures clean local UI frames with offline OCR and PII redaction before visual review."
  },
  {
    id: "remember",
    label: "4. Remember",
    appSlug: "ferro-memories",
    appName: "FerroMemories",
    command: "ferro-memories search \"oklch contrast\" --json",
    outcome: "Stores verified fixes and architectural decisions in a bounded local memory graph."
  },
  {
    id: "ship",
    label: "5. Ship",
    appSlug: "ferro-ai-studio",
    appName: "Ferro AI Studio",
    command: "ferro-designer audit --repo . --strict --json",
    outcome: "Coordinates multi-harness agent sessions over ACP and enforces zero adherence drift before merge."
  }
] as const;

export interface WorkflowWalkthroughProps {
  readonly onOpenProject: (slug: string) => void;
}

export function WorkflowWalkthrough({ onOpenProject }: WorkflowWalkthroughProps) {
  const [activeId, setActiveId] = useState<string>("design");
  const step = WORKFLOW_STEPS.find((s) => s.id === activeId) ?? WORKFLOW_STEPS[0]!;

  return (
    <section className="band" aria-labelledby="workflow-heading">
      <div className="container">
        <div className="band-header">
          <div>
            <h2 id="workflow-heading">From design token to shipped PR</h2>
            <p className="band-subtitle">
              Every app in the Ferro ecosystem reads and writes the same local
              contracts over CLI and stdio MCP.
            </p>
          </div>
          <div className="filter-bar" role="tablist" aria-label="Workflow steps">
            {WORKFLOW_STEPS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={item.id === step.id}
                aria-pressed={item.id === step.id}
                onClick={() => setActiveId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="workflow-panel" role="tabpanel">
          <div className="workflow-copy">
            <h3>{step.appName}</h3>
            <p>{step.outcome}</p>
            <div>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => onOpenProject(step.appSlug)}
              >
                Open {step.appName}
              </button>
            </div>
          </div>
          <pre className="cli-box">{step.command}</pre>
        </div>
      </div>
    </section>
  );
}
