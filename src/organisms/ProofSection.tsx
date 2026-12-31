import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface ProofFact {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
}

const PROOF_FACTS: readonly ProofFact[] = [
  {
    label: "Compiler binary",
    value: "379 KB",
    detail: "Pure Ferro native executable"
  },
  {
    label: "Self-build",
    value: "~1.1 s",
    detail: "macOS ARM64 compiler/drive"
  },
  {
    label: "Fixed point",
    value: "0 bytes",
    detail: "stage2.ll equals stage3.ll"
  },
  {
    label: "Real-app parity",
    value: "24 / 24",
    detail: "Verified against upstream suites"
  }
];

const BOOTSTRAP_CMD = `./target/release/ferro build compiler/drive -o /tmp/ferro-stage1
/tmp/ferro-stage1 build compiler/drive --emit-llvm /tmp/s2.ll -o /tmp/ferro-stage2
/tmp/ferro-stage2 build compiler/drive --emit-llvm /tmp/s3.ll -o target/release/ferro
cmp -s /tmp/s2.ll /tmp/s3.ll && echo "0-byte self-hosting fixed point"`;

export interface ProofSectionProps {
  readonly onOpenEvaluate: () => void;
}

export function ProofSection({ onOpenEvaluate }: ProofSectionProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(BOOTSTRAP_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="proof-band" aria-labelledby="proof-heading">
      <div className="container">
        <div className="proof-grid">
          <div className="proof-facts">
            <h2 id="proof-heading" className="sr-only">
              Reproducible compiler proof
            </h2>
            {PROOF_FACTS.map((fact) => (
              <div key={fact.label} className="proof-cell">
                <span className="proof-value mono">{fact.value}</span>
                <span className="proof-label">{fact.label}</span>
                <span className="proof-detail">{fact.detail}</span>
              </div>
            ))}
          </div>

          <div className="proof-command-box">
            <div className="proof-command-head">
              <span className="spec-block-label" style={{ marginBottom: 0 }}>
                Verify 3-stage fixed point (Ferro v0.3.0)
              </span>
              <div style={{ display: "flex", gap: "var(--space-2)" }}>
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={handleCopy}
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={onOpenEvaluate}
                >
                  Evaluate Ferro
                </button>
              </div>
            </div>
            <pre className="cli-box">{BOOTSTRAP_CMD}</pre>
          </div>
        </div>
      </div>
    </section>
  );
}
