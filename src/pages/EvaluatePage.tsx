import { ArrowLeft } from "lucide-react";

interface TargetRow {
  readonly target: string;
  readonly eventLoop: string;
  readonly output: string;
  readonly status: string;
}

const TARGET_MATRIX: readonly TargetRow[] = [
  {
    target: "macos-arm64",
    eventLoop: "kqueue",
    output: "Native executable",
    status: "Native self-hosting"
  },
  {
    target: "linux-x86_64",
    eventLoop: "epoll",
    output: "Native executable",
    status: "Native self-hosting"
  },
  {
    target: "linux-aarch64",
    eventLoop: "epoll",
    output: "Native executable / .o",
    status: "Cross-compile + native"
  },
  {
    target: "windows-x86_64",
    eventLoop: "Win32 (zero-POSIX)",
    output: "COFF .obj",
    status: "Cross-compile"
  },
  {
    target: "wasm32",
    eventLoop: "Freestanding",
    output: ".wasm module",
    status: "Cross-compile"
  }
];

const INSTALL_SNIPPET = `# macOS (Apple Silicon)
curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.3.0/ferro-v0.3.0-macos-arm64.tar.gz | tar -xz
./ferro --version

# Linux (x86_64)
curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.3.0/ferro-v0.3.0-linux-x86_64.tar.gz | tar -xz
./ferro --version

# Linux (ARM64)
curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.3.0/ferro-v0.3.0-linux-aarch64.tar.gz | tar -xz
./ferro --version`;

const BUILD_SNIPPET = `ferro check --json path/to/app.ferro
ferro test path/to/app.ferro
ferro build path/to/app.ferro -o app && ./app

# Cross-compile
ferro build --target linux-x86_64 path/to/app.ferro -o app_linux.o
ferro build --target windows-x86_64 path/to/app.ferro -o app_win64.obj
ferro build --target wasm32 path/to/app.ferro -o app.wasm`;

export interface EvaluatePageProps {
  readonly onBackHome: () => void;
}

export function EvaluatePage({ onBackHome }: EvaluatePageProps) {
  return (
    <section className="band" aria-labelledby="evaluate-title">
      <div className="container">
        <div style={{ marginBottom: "var(--space-5)" }}>
          <button type="button" className="btn btn-quiet" onClick={onBackHome}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to ecosystem</span>
          </button>
        </div>

        <div className="band-header">
          <div>
            <h1 id="evaluate-title" style={{ fontSize: "clamp(30px, 4vw, 44px)" }}>
              Evaluate Ferro v0.3.0
            </h1>
            <p className="band-subtitle">
              Release installs, verified target matrix, memory model, and
              compile-time plugin bindings for systems engineers evaluating Ferro.
            </p>
          </div>
          <a
            href="https://github.com/Helms-AI/ferro/releases/latest"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            GitHub Releases
          </a>
        </div>

        <div className="evaluate-grid">
          <div className="evaluate-block">
            <h2>Install from release</h2>
            <p className="spec-desc">
              Prebuilt archives are published directly on GitHub Releases for
              macOS Apple Silicon and Linux.
            </p>
            <pre className="cli-box">{INSTALL_SNIPPET}</pre>
          </div>

          <div className="evaluate-block">
            <h2>First build and cross-compile</h2>
            <p className="spec-desc">
              Check emits RFC 8259 diagnostics with file:line:col locations.
              Build links directly on macOS and Linux hosts.
            </p>
            <pre className="cli-box">{BUILD_SNIPPET}</pre>
          </div>
        </div>

        <div style={{ marginTop: "var(--space-7)" }}>
          <h2 style={{ fontSize: "22px", marginBottom: "var(--space-4)" }}>
            Target support matrix
          </h2>
          <div className="matrix-wrap">
            <table className="target-table">
              <thead>
                <tr>
                  <th>Target</th>
                  <th>Event loop / host</th>
                  <th>Artifact</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {TARGET_MATRIX.map((row) => (
                  <tr key={row.target}>
                    <td className="mono">{row.target}</td>
                    <td>{row.eventLoop}</td>
                    <td className="mono">{row.output}</td>
                    <td>{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="evaluate-notes">
          <div className="evaluate-note">
            <h3>Memory and type model</h3>
            <p>
              Zero garbage collector, zero vtables, strict static types,
              monomorphized generics, exhaustiveness checking (PatCover), and
              branch-sensitive use-after-move analysis.
            </p>
          </div>
          <div className="evaluate-note">
            <h3>Explicit host boundaries</h3>
            <p>
              OS integrations bind at compile time via plugger.lock and
              --plugger rather than ambient runtime imports or hidden C glue.
            </p>
          </div>
          <div className="evaluate-note">
            <h3>Diagnostics and CI proof</h3>
            <p>
              Every CLI verb emits schema_version: 1 JSON diagnostics. Self-host
              builds verify a 0-byte 3-stage fixed point across macOS ARM64 and
              Linux x86_64.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
