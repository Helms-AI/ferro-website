import { ArrowLeft, Check, Copy } from "lucide-react";
import { useState } from "react";

interface TargetRow {
  readonly target: string;
  readonly eventLoop: string;
  readonly output: string;
  readonly status: string;
}

interface InstallOption {
  readonly id: string;
  readonly label: string;
  readonly command: string;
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

const INSTALL_OPTIONS: readonly InstallOption[] = [
  {
    id: "macos-arm64",
    label: "macOS ARM64",
    command: `curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.3.0/ferro-v0.3.0-macos-arm64.tar.gz | tar -xz\n./ferro --version`
  },
  {
    id: "linux-x86_64",
    label: "Linux x86_64",
    command: `curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.3.0/ferro-v0.3.0-linux-x86_64.tar.gz | tar -xz\n./ferro --version`
  },
  {
    id: "linux-aarch64",
    label: "Linux ARM64",
    command: `curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.3.0/ferro-v0.3.0-linux-aarch64.tar.gz | tar -xz\n./ferro --version`
  }
];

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
  const [selectedInstallId, setSelectedInstallId] = useState<string>("macos-arm64");
  const [copiedInstall, setCopiedInstall] = useState(false);

  const activeInstall =
    INSTALL_OPTIONS.find((opt) => opt.id === selectedInstallId) ?? INSTALL_OPTIONS[0]!;

  async function handleCopyInstall() {
    try {
      await navigator.clipboard.writeText(activeInstall.command);
      setCopiedInstall(true);
      window.setTimeout(() => setCopiedInstall(false), 1800);
    } catch {
      setCopiedInstall(false);
    }
  }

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
            <div className="proof-command-head">
              <h2>Install from release</h2>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={handleCopyInstall}
              >
                {copiedInstall ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copiedInstall ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="spec-desc">
              Prebuilt archives are published directly on GitHub Releases for
              macOS Apple Silicon and Linux.
            </p>
            <div className="filter-bar" role="tablist" aria-label="Platform">
              {INSTALL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  className="tab-btn"
                  aria-selected={opt.id === activeInstall.id}
                  aria-pressed={opt.id === activeInstall.id}
                  onClick={() => {
                    setSelectedInstallId(opt.id);
                    setCopiedInstall(false);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <pre className="cli-box" style={{ whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
              {activeInstall.command}
            </pre>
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
