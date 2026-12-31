import type { EcosystemLayerSpec, ProjectSpec } from "../types/ecosystem";

export const ECOSYSTEM_LAYERS: readonly EcosystemLayerSpec[] = [
  {
    id: "compiler",
    order: 1,
    name: "Core language & compiler",
    summary: "Self-hosted pure-Ferro compiler, zero-GC memory model, and multi-target LLVM backend.",
    projectSlugs: ["ferro", "ferro-workflows", "ferro-rulebook-hub"]
  },
  {
    id: "runtime",
    order: 2,
    name: "Microkernel, UI & runtimes",
    summary: "Zero-vtable compile-time DI, cross-platform UI trees, pure-Ferro charts, and sandboxed JS.",
    projectSlugs: ["ferro-plugger", "ferro-ui", "ferro-charts", "ferro-js"]
  },
  {
    id: "agents",
    order: 3,
    name: "Agent protocols & distribution",
    summary: "Harness discovery, ACP transport, desktop automation, and universal plugin marketplace.",
    projectSlugs: ["ferro-harness-detection", "ferro-acp", "ferro-desktop", "ferro-marketplace"]
  },
  {
    id: "applications",
    order: 4,
    name: "Native applications",
    summary: "Local-first, zero-Electron macOS and cross-platform studios built directly on Ferro.",
    projectSlugs: [
      "ferro-designer",
      "ferro-ai-studio",
      "ferro-capture",
      "ferro-disk",
      "ferro-memories"
    ]
  }
] as const;

export const FERRO_PROJECTS: readonly ProjectSpec[] = [
  {
    slug: "ferro-designer",
    name: "Ferro Designer",
    shortName: "Designer",
    repo: "Helms-AI/ferro-designer",
    githubUrl: "https://github.com/Helms-AI/ferro-designer",
    version: "v0.1.0",
    status: "Active",
    layer: "applications",
    category: "applications",
    tagline: "Design system studio, live app drift inspector, and 2D/3D asset forge.",
    description:
      "A local-first native studio that manages W3C DTCG 2025.10 design systems, verifies WCAG 2.1 and APCA contrast in OKLCH space, runs live repo previews with click-to-inspect drift patching, and exposes 1:1 CLI and stdio MCP parity so coding agents can update design systems in real time.",
    highlights: [
      "OKLCH tonal ramps with automatic Dark, Light, and High-Contrast twins",
      "Live WKWebView preview with click-to-inspect token overrides and visual regression diffs",
      "Interactive iconography, motion springs, colorblind-safe data viz, microcopy, and page pattern studios",
      "Full CLI and stdio MCP parity driving live hot-reload inside the running macOS app"
    ],
    contracts: [
      "@ferro/design-studio@1",
      "@ferro/theme@1",
      "@ferro/ai-capability@1",
      "@ferro/design-gate@1"
    ],
    cliExample: "ferro-designer audit --repo . --json",
    iconSrc: "/media/icons/ferro-designer.png",
    screenshots: [
      {
        src: "/media/screenshots/designer-studio.png",
        alt: "Live capture of Ferro Designer macOS app showing the Ferro Web v1.1.0 design system synced over CLI and MCP",
        caption: "Live Ferro Designer running Ferro Web v1.1.0 with real-time MCP hot-reload.",
        theme: "dark"
      },
      {
        src: "/media/screenshots/designer-forge.png",
        alt: "Ferro Designer progressive 2D and 3D Asset Forge viewport",
        caption: "Asset Forge streaming 3D geometry conditioned on the active design system palette.",
        theme: "dark"
      }
    ],
    connections: [
      {
        targetSlug: "ferro-ui",
        contract: "@ferro/theme@1",
        direction: "powers",
        summary: "Compiles .ferro-ds bundles into live Dark and Light token sheets consumed by Ferro UI."
      },
      {
        targetSlug: "ferro-harness-detection",
        contract: "@ferro/harness-discovery@1",
        direction: "uses",
        summary: "Discovers installed local AI harnesses to populate the bottom assistant dock."
      },
      {
        targetSlug: "ferro-plugger",
        contract: "@ferro/shell@1",
        direction: "uses",
        summary: "Binds pure-Ferro MVU core to native macOS shells via plugger.lock."
      },
      {
        targetSlug: "ferro-ai-studio",
        contract: "@ferro/design-studio@1",
        direction: "powers",
        summary: "Supplies verified tokens, llms.txt contracts, and adherence audits to agent coding sessions."
      }
    ]
  },
  {
    slug: "ferro-ai-studio",
    name: "Ferro AI Studio",
    shortName: "AI Studio",
    repo: "Helms-AI/ferro-ai-studio",
    githubUrl: "https://github.com/Helms-AI/ferro-ai-studio",
    version: "Preview",
    status: "Preview",
    layer: "applications",
    category: "applications",
    tagline: "Zero-Electron AI coding control plane and multi-interface cockpit.",
    description:
      "A local-first, remote-ready control plane for orchestrating multi-provider coding agents, review decks, integrated terminals, workflows, and companion views on pure Ferro without Electron, React, or Node in the core runtime.",
    highlights: [
      "Unified thread, review, fleet, and systems decks across dockable layouts",
      "Built on pluggable zero-vtable seams for agent drivers, hosts, and transports",
      "SQLite WAL + FTS5 local event store paired with encrypted remote relay options",
      "Clean-room pure-Ferro UI architecture with native dark and light themes"
    ],
    contracts: [
      "@ferro/acp-transport@1",
      "@ferro/harness-discovery@1",
      "@ferro/shell@1"
    ],
    cliExample: "ferro-harness-detect acp-ready --json",
    iconSrc: "/media/icons/ferro-ai-studio.png",
    screenshots: [
      {
        src: "/media/screenshots/ai-studio-cockpit.png",
        alt: "Ferro AI Studio fullscreen cockpit workspace",
        caption: "Fullscreen agent cockpit coordinating active coding threads and live diffs.",
        theme: "dark"
      },
      {
        src: "/media/screenshots/ai-studio-dockable.png",
        alt: "Ferro AI Studio dockable responsive panel layout",
        caption: "Dockable multi-pane layout adapting across wide and compact screens.",
        theme: "dark"
      },
      {
        src: "/media/screenshots/ai-studio-review.png",
        alt: "Ferro AI Studio code review deck",
        caption: "Integrated review deck inspecting repository changes and test verification.",
        theme: "dark"
      }
    ],
    connections: [
      {
        targetSlug: "ferro-acp",
        contract: "@ferro/acp-transport@1",
        direction: "uses",
        summary: "Streams structured JSON-RPC 2.0 NDJSON turns across local and CLI agent drivers."
      },
      {
        targetSlug: "ferro-memories",
        contract: "MCP",
        direction: "uses",
        summary: "Recalls concise cognitive memories and verified fixes before prompting agents."
      },
      {
        targetSlug: "ferro-designer",
        contract: "@ferro/design-studio@1",
        direction: "uses",
        summary: "Syncs UI theme tokens and runs design adherence checks against generated code."
      },
      {
        targetSlug: "ferro-desktop",
        contract: "MCP",
        direction: "uses",
        summary: "Automates accessibility-first desktop and browser verification checks."
      }
    ]
  },
  {
    slug: "ferro-capture",
    name: "FerroCapture",
    shortName: "Capture",
    repo: "Helms-AI/ferro-capture",
    githubUrl: "https://github.com/Helms-AI/ferro-capture",
    version: "v0.2.1",
    status: "Active",
    layer: "applications",
    category: "applications",
    tagline: "Native screen capture, offline Vision OCR, and PII redaction.",
    description:
      "A cross-platform screen capture, video recording, annotation, and local-first media workflow utility backed by a 100 KB pure-Ferro MVU core cross-compiled across macOS, Linux, and Windows with zero cloud hosting or subscriptions.",
    highlights: [
      "Offline Vision OCR and local PII redaction before screenshots reach any agent",
      "Unified Capture Hub, Image Studio, and Video Studio workflows",
      "Compact pure-Ferro core (ferro-capture-core, 100.1 KB) bound via plugger.lock",
      "AI-native CLI and MCP endpoints for automated screenshot pipelines"
    ],
    contracts: [
      "@ferro/shell@1",
      "@ferro/theme@1"
    ],
    cliExample: "ferro-capture-core --help",
    iconSrc: "/media/icons/ferro-capture.png",
    screenshots: [
      {
        src: "/media/screenshots/capture-hub.png",
        alt: "FerroCapture central hub showing recent captures and quick workflows",
        caption: "Capture Hub organizing local screenshots, recordings, and redaction pipelines.",
        theme: "dark"
      },
      {
        src: "/media/screenshots/capture-image-studio.png",
        alt: "FerroCapture image studio annotation and OCR editor",
        caption: "Image Studio with crisp annotations, offline OCR, and PII masking.",
        theme: "dark"
      },
      {
        src: "/media/screenshots/capture-video-studio.png",
        alt: "FerroCapture video studio trimming and export interface",
        caption: "Video Studio for local screen recordings without cloud uploads.",
        theme: "dark"
      }
    ],
    connections: [
      {
        targetSlug: "ferro-designer",
        contract: "PNG / DNA",
        direction: "powers",
        summary: "Captures clean local UI frames to feed Reference DNA extraction and visual critiques."
      },
      {
        targetSlug: "ferro-memories",
        contract: "OCR / MCP",
        direction: "powers",
        summary: "Extracts redacted visual text into searchable long-term project memory."
      },
      {
        targetSlug: "ferro-plugger",
        contract: "@ferro/shell@1",
        direction: "uses",
        summary: "Runs a single compiled MVU core inside native OS window shells."
      }
    ]
  },
  {
    slug: "ferro-memories",
    name: "FerroMemories",
    shortName: "Memories",
    repo: "Helms-AI/ferro-memories",
    githubUrl: "https://github.com/Helms-AI/ferro-memories",
    version: "v0.1.0",
    status: "Active",
    layer: "applications",
    category: "applications",
    tagline: "Local-first 4-strata cognitive memory engine for coding agents.",
    description:
      "A cross-harness cognitive memory engine and collective Synapse Merkle-DAG mesh that keeps bounded, secret-free verified fixes and architectural facts ready across Claude Code, Codex, Antigravity, and Ferro applications.",
    highlights: [
      "4-strata living memory model preventing stale fact buildup and transcript bloat",
      "Unified MemoryRouter with strict secret filtering and zero raw vectors on the wire",
      "Ring 0-3 Synapse mesh for scoped team and local memory sharing",
      "1:1 CLI and MCP surface with knowledge graph and search debugger views"
    ],
    contracts: [
      "@ferro/harness-discovery@1",
      "@ferro/theme@1"
    ],
    cliExample: "ferro-memories search \"oklch contrast\" --json",
    iconSrc: "/media/icons/ferro-memories.png",
    screenshots: [
      {
        src: "/media/screenshots/memories-overview.png",
        alt: "FerroMemories brain overview dashboard",
        caption: "4-strata memory overview tracking active facts, verified fixes, and decay health.",
        theme: "dark"
      },
      {
        src: "/media/screenshots/memories-graph.png",
        alt: "FerroMemories interactive knowledge graph",
        caption: "Knowledge graph linking architectural decisions, errors, and verified solutions.",
        theme: "dark"
      },
      {
        src: "/media/screenshots/memories-synapse.png",
        alt: "FerroMemories Synapse mesh airlock console",
        caption: "Synapse Merkle-DAG mesh managing Ring 0-3 sharing boundaries.",
        theme: "dark"
      }
    ],
    connections: [
      {
        targetSlug: "ferro-ai-studio",
        contract: "MCP",
        direction: "powers",
        summary: "Provides bounded-token recall briefings and verified fix history to active sessions."
      },
      {
        targetSlug: "ferro-disk",
        contract: "MCP",
        direction: "powers",
        summary: "Feeds learned cleanup safety context into Disk Detective audits."
      },
      {
        targetSlug: "ferro-harness-detection",
        contract: "@ferro/harness-discovery@1",
        direction: "uses",
        summary: "Discovers installed harnesses for automatic embedding and MCP wiring."
      }
    ]
  },
  {
    slug: "ferro-disk",
    name: "FerroDisk",
    shortName: "Disk",
    repo: "Helms-AI/ferro-disk",
    githubUrl: "https://github.com/Helms-AI/ferro-disk",
    version: "v0.3.0",
    status: "Active",
    layer: "applications",
    category: "applications",
    tagline: "Native macOS disk analyzer, dev footprint detective, and 21-tool MCP server.",
    description:
      "A native SwiftUI 6 and pure-Ferro MVU disk analyzer using Darwin getattrlistbulk across 6 concurrent workers to surface Docker, simulator, ML model, and build cache footprints while strictly protecting dirty or unmerged Git worktrees.",
    highlights: [
      "3-stage progressive streaming scan surfacing developer caches in about one second",
      "Strict safety classification protecting dirty, unmerged, and primary Git worktrees",
      "Zero WebView, zero Canvas overhead, hydrated directly from @ferro/theme@1 tokens",
      "21-tool universal ferrodisk-mcp server and background sentinel daemon"
    ],
    contracts: [
      "@ferro/theme@1",
      "@ferro/shell@1"
    ],
    cliExample: "ferrodisk-mcp --list-tools",
    iconSrc: "/media/icons/ferro-disk.png",
    artworkSrc: "/media/artwork/editorial-ferro-disk.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro-memories",
        contract: "MCP",
        direction: "uses",
        summary: "Reuses learned machine footprint history to explain unaccounted storage gaps."
      },
      {
        targetSlug: "ferro-designer",
        contract: "@ferro/theme@1",
        direction: "uses",
        summary: "Renders native macOS SwiftUI views using shared @ferro/theme@1 tokens."
      },
      {
        targetSlug: "ferro-plugger",
        contract: "@ferro/shell@1",
        direction: "uses",
        summary: "Binds pure-Ferro core state transitions into a native macOS app shell."
      }
    ]
  },
  {
    slug: "ferro",
    name: "Ferro",
    shortName: "Compiler",
    repo: "Helms-AI/ferro",
    githubUrl: "https://github.com/Helms-AI/ferro",
    version: "v0.3.0",
    status: "Active",
    layer: "compiler",
    category: "compiler-ui",
    tagline: "Self-hosted, zero-GC systems language and multi-target LLVM compiler.",
    description:
      "The core language powering every Ferro library and native application. Written in 100% pure Ferro with a 379 KB compiler binary, ~1.1 s self-build, and exact 0-byte 3-stage bootstrap fixed point targeting macOS, Linux, Windows, and WASM32.",
    highlights: [
      "379 KB native compiler binary with ~1.1 second self-build",
      "Exact 0-byte 3-stage self-hosting fixed point (stage2.ll equals stage3.ll)",
      "Zero garbage collector, zero vtables, strict static types, and monomorphized generics",
      "Multi-target LLVM backend: macOS arm64, Linux x86_64/aarch64, Windows x86_64, wasm32"
    ],
    contracts: [
      "ferro CLI",
      "schema_version: 1 JSON diagnostics"
    ],
    cliExample: "ferro check --json . && ferro test .",
    iconSrc: "/media/icons/ferro.png",
    artworkSrc: "/media/artwork/hero-ferro-forge.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro-plugger",
        contract: "LLVM / ABI",
        direction: "powers",
        summary: "Compiles zero-vtable microkernel modules and native shell bindings."
      },
      {
        targetSlug: "ferro-ui",
        contract: "Generics",
        direction: "powers",
        summary: "Monomorphizes typed UiNode trees and static Anti-AI-Slop visitors."
      },
      {
        targetSlug: "ferro-workflows",
        contract: "CI Gate",
        direction: "uses",
        summary: "Validates 3-stage bootstrap parity and policy rules through reusable CI workflows."
      }
    ]
  },
  {
    slug: "ferro-plugger",
    name: "Ferro Plugger",
    shortName: "Plugger",
    repo: "Helms-AI/ferro-plugger",
    githubUrl: "https://github.com/Helms-AI/ferro-plugger",
    version: "v0.4.0",
    status: "Active",
    layer: "runtime",
    category: "compiler-ui",
    tagline: "Zero-vtable compile-time DI microkernel and 4-OS shell matrix.",
    description:
      "A 100% pure-Ferro microkernel providing compile-time dependency injection, SHA-256-sealed plugger.lock manifests, guarded message pipelines, and cross-platform native WebView and TUI shell providers across macOS, Linux, Windows, and WASM.",
    highlights: [
      "Fail-closed plugger.lock parser with SHA-256 verification and allowlisted link flags",
      "9-stage monomorphized guarded pipeline with audit wire tap and dead letter sink",
      "@ferro/shell@1 abstract factory creating platform-native shells at compile time",
      "ferro-architect CLI and stdio MCP server for scaffolding and validating plugins"
    ],
    contracts: ["@ferro/shell@1", "plugger.lock v1"],
    cliExample: "ferro-architect verify --lock plugger.lock --json",
    artworkSrc: "/media/artwork/editorial-compiler-runtime.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro",
        contract: "Pure Ferro",
        direction: "uses",
        summary: "Uses compile-time monomorphization instead of dynamic vtables."
      },
      {
        targetSlug: "ferro-ui",
        contract: "@ferro/shell@1",
        direction: "powers",
        summary: "Mounts HTML/CSS, TUI ANSI, and SwiftUI IR UI renderers into native hosts."
      },
      {
        targetSlug: "ferro-designer",
        contract: "plugger.lock",
        direction: "powers",
        summary: "Seals native host bindings between Ferro Designer's pure-Ferro core and macOS."
      }
    ]
  },
  {
    slug: "ferro-ui",
    name: "Ferro UI",
    shortName: "UI",
    repo: "Helms-AI/ferro-ui",
    githubUrl: "https://github.com/Helms-AI/ferro-ui",
    version: "v0.4.0",
    status: "Active",
    layer: "runtime",
    category: "compiler-ui",
    tagline: "Pure-Ferro Atomic Design UI framework with pluggable themes and renderers.",
    description:
      "A typed, themeable, zero-React UI framework implementing Atoms through Pages in pure Ferro. One UiNode tree renders cleanly to HTML/CSS, 24-bit ANSI terminal UI, or native SwiftUI IR, validated statically by UiAuditVisitor.",
    highlights: [
      "Pluggable @ferro/theme@1 token providers with executable WCAG 2.1 AA contrast TCK",
      "Three pluggable @ferro/renderer@1 backends: HTML/CSS, TUI ANSI, and SwiftUI IR",
      "Static UiAuditVisitor enforcing badge caps, primary CTA budget, and clean casing",
      "Zero React, zero Node, and zero dynamic vtables in rendered control trees"
    ],
    contracts: ["@ferro/theme@1", "@ferro/renderer@1"],
    cliExample: "ferro test .",
    iconSrc: "/media/icons/ferro-ui.png",
    artworkSrc: "/media/artwork/editorial-compiler-runtime.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro-designer",
        contract: "@ferro/theme@1",
        direction: "uses",
        summary: "Consumes design token bundles authored and contrast-checked in Ferro Designer."
      },
      {
        targetSlug: "ferro-charts",
        contract: "CSS Tokens",
        direction: "powers",
        summary: "Shares semantic surface, accent, border, and tabular-mono variables with charts."
      },
      {
        targetSlug: "ferro-plugger",
        contract: "@ferro/shell@1",
        direction: "uses",
        summary: "Delivers rendered surfaces into native macOS, Linux, Windows, and WASM shells."
      }
    ]
  },
  {
    slug: "ferro-charts",
    name: "Ferro Charts",
    shortName: "Charts",
    repo: "Helms-AI/ferro-charts",
    githubUrl: "https://github.com/Helms-AI/ferro-charts",
    version: "v0.4.0",
    status: "Active",
    layer: "runtime",
    category: "compiler-ui",
    tagline: "Zero-JS, zero-vtable pure-Ferro data visualization library.",
    description:
      "Ultra-low-memory data visualization components implementing ChartRenderer for SVG/HTML, Unicode TUI ANSI, and RFC 8259 IR JSON outputs — inheriting Ferro UI's semantic tokens directly.",
    highlights: [
      "Sparkline, multi-series LineChart, grouped/stacked BarChart, and zero-trig DonutChart",
      "Single chart definition renders to SVG+CSS, terminal block glyphs, or IR JSON",
      "Zero client-side JavaScript bundle overhead for dashboards and developer consoles",
      "Aligned directly with Ferro Designer's colorblindness-checked DataViz tokens"
    ],
    contracts: ["@ferro/charts@1"],
    cliExample: "ferro test .",
    artworkSrc: "/media/artwork/editorial-compiler-runtime.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro-ui",
        contract: "--ui-* tokens",
        direction: "uses",
        summary: "Inherits live surface, gridline, accent, and monospace tokens from Ferro UI."
      },
      {
        targetSlug: "ferro-designer",
        contract: "DataVizSpec",
        direction: "uses",
        summary: "Uses OKLCH categorical, sequential, and diverging palettes checked for CVD separation."
      }
    ]
  },
  {
    slug: "ferro-js",
    name: "Ferro JS",
    shortName: "JS Runtime",
    repo: "Helms-AI/ferro-js",
    githubUrl: "https://github.com/Helms-AI/ferro-js",
    version: "v0.1.0",
    status: "Active",
    layer: "runtime",
    category: "compiler-ui",
    tagline: "Capability-sandboxed, pluggable JavaScript runtime contract.",
    description:
      "A fail-closed JavaScript evaluation contract with swappable pure-Ferro expression VM, WebView JIT, and native Apple JavaScriptCore FTL JIT providers guarded against ambient filesystem, network, and eval escapes.",
    highlights: [
      "Fail-closed JsSandboxPolicy enforcing 8 MB memory, 5 ms time, and 64 KB output limits",
      "Blocks require, process.env, fs, fetch, eval, and Function escapes with E_JS_DENIED_API",
      "Zero embedded engine overhead on macOS via Apple JavaScriptCore.framework",
      "Executable 6-check conformance TCK plus 1,000-row DataGrid formula benchmark"
    ],
    contracts: ["@ferro/js-runtime@1"],
    cliExample: "ferro test .",
    artworkSrc: "/media/artwork/editorial-compiler-runtime.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro",
        contract: "Pure Ferro",
        direction: "uses",
        summary: "Enforces capability sandboxing via zero-vtable traits and monomorphized guards."
      },
      {
        targetSlug: "ferro-ui",
        contract: "@ferro/js-runtime@1",
        direction: "powers",
        summary: "Evaluates sandboxed DataGrid formulas and interactive expressions safely."
      }
    ]
  },
  {
    slug: "ferro-acp",
    name: "Ferro ACP",
    shortName: "ACP",
    repo: "Helms-AI/ferro-acp",
    githubUrl: "https://github.com/Helms-AI/ferro-acp",
    version: "v0.1.0",
    status: "Active",
    layer: "agents",
    category: "agent-infra",
    tagline: "Clean-room pure-Ferro Agent Client Protocol JSON-RPC 2.0 transport.",
    description:
      "Implements @ferro/acp-transport@1 with fail-closed NDJSON framing, strict allowlisted stdio ACP adapters, CLI JSON fallbacks, and an executable transport TCK for deterministic multi-agent orchestration.",
    highlights: [
      "Canonical initialize, session/new, session/prompt, and session/cancel JSON-RPC 2.0 framing",
      "Strict 10 MiB cap, fail-closed malformed-JSON parser, and explicit permission denial hooks",
      "Swappable Scripted, StdioProcess, and CliJsonFallback transport implementations",
      "Pure-Ferro executable TCK validating every adapter against the same contract"
    ],
    contracts: ["@ferro/acp-transport@1"],
    cliExample: "ferro-acp prompt --harness claude --text \"Review diff\" --json",
    artworkSrc: "/media/artwork/editorial-agent-ecosystem.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro-harness-detection",
        contract: "@ferro/harness-discovery@1",
        direction: "uses",
        summary: "Resolves verified local CLI binaries and ACP adapter launch specs."
      },
      {
        targetSlug: "ferro-ai-studio",
        contract: "@ferro/acp-transport@1",
        direction: "powers",
        summary: "Drives live agent turns inside thread, fleet, and review decks."
      }
    ]
  },
  {
    slug: "ferro-harness-detection",
    name: "Ferro Harness Detection",
    shortName: "Harness Detection",
    repo: "Helms-AI/ferro-harness-detection",
    githubUrl: "https://github.com/Helms-AI/ferro-harness-detection",
    version: "v0.1.0",
    status: "Active",
    layer: "agents",
    category: "agent-infra",
    tagline: "Pure-Ferro discovery of 16 local AI coding agent harnesses.",
    description:
      "Implements @ferro/harness-discovery@1 with a built-in 16-harness catalog and composable discovery chain combining the live ~/.config/harness-detection/ registry with PATH and app-bundle scanning.",
    highlights: [
      "16-harness catalog covering Claude, Codex, Antigravity, Gemini CLI, Cursor, and more",
      "Chain-of-Responsibility CompositeDiscovery merging registry, live system, and mock sources",
      "Outputs RFC 8259 JSON snapshots with confidence levels and ACP adapter readiness",
      "Zero external runtime dependencies; compiles cleanly across targets"
    ],
    contracts: ["@ferro/harness-discovery@1"],
    cliExample: "ferro-harness-detect status --json",
    artworkSrc: "/media/artwork/editorial-agent-ecosystem.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro-designer",
        contract: "@ferro/harness-discovery@1",
        direction: "powers",
        summary: "Populates available models and routes capabilities in Ferro Designer."
      },
      {
        targetSlug: "ferro-acp",
        contract: "@ferro/harness-discovery@1",
        direction: "powers",
        summary: "Supplies verified executable paths for ACP stdio and CLI fallback sessions."
      },
      {
        targetSlug: "ferro-memories",
        contract: "@ferro/harness-discovery@1",
        direction: "powers",
        summary: "Detects installed coding harnesses for automatic memory integration."
      }
    ]
  },
  {
    slug: "ferro-desktop",
    name: "Ferro Desktop",
    shortName: "Desktop",
    repo: "Helms-AI/ferro-desktop",
    githubUrl: "https://github.com/Helms-AI/ferro-desktop",
    version: "Planned",
    status: "Planned",
    layer: "agents",
    category: "agent-infra",
    tagline: "Accessibility-first desktop automation and browser control for agents.",
    description:
      "Planned pure-Ferro implementation of accessibility-tree desktop automation and browser control enabling coding agents to inspect, operate, and verify native desktop apps and web interfaces deterministically.",
    highlights: [
      "Accessibility-tree snapshot references instead of brittle coordinate clicking",
      "Designed for deterministic verification alongside Ferro Capture and Ferro Designer",
      "Architectural blueprints documented for both dark and light system surfaces",
      "Zero-Electron pure-Ferro control architecture"
    ],
    contracts: ["MCP (planned)"],
    cliExample: "gh repo view Helms-AI/ferro-desktop",
    screenshots: [
      {
        src: "/media/screenshots/desktop-architecture-dark.png",
        alt: "Ferro Desktop accessibility automation architecture diagram in dark mode",
        caption: "Planned accessibility-first desktop and browser automation architecture (Dark).",
        theme: "dark"
      },
      {
        src: "/media/screenshots/desktop-architecture-light.png",
        alt: "Ferro Desktop accessibility automation architecture diagram in light mode",
        caption: "Planned accessibility-first desktop and browser automation architecture (Light).",
        theme: "light"
      }
    ],
    connections: [
      {
        targetSlug: "ferro-ai-studio",
        contract: "MCP",
        direction: "powers",
        summary: "Will allow studio agents to run interactive UI checks end to end."
      },
      {
        targetSlug: "ferro-capture",
        contract: "Frames",
        direction: "uses",
        summary: "Pairs accessibility trees with verified visual frames during audits."
      }
    ]
  },
  {
    slug: "ferro-marketplace",
    name: "Ferro Marketplace",
    shortName: "Marketplace",
    repo: "Helms-AI/ferro-marketplace",
    githubUrl: "https://github.com/Helms-AI/ferro-marketplace",
    version: "Active",
    status: "Active",
    layer: "agents",
    category: "agent-infra",
    tagline: "Universal plugin catalog for Claude Code, Codex, Antigravity, and Cursor.",
    description:
      "The single @ferro marketplace distributing vendored Ferro ecosystem plugins, MCP servers, and skills uniformly across Claude Code, OpenAI Codex, Google Antigravity, and Cursor.",
    highlights: [
      "One catalog (Helms-AI/ferro-marketplace) installing @ferro plugins across 4 harnesses",
      "Shared vendored plugin manifests ensuring consistent CLI and MCP contracts",
      "Automated verification via centralized ferro-workflows checks"
    ],
    contracts: ["Universal Plugin Manifest"],
    cliExample: "claude plugin marketplace add Helms-AI/ferro-marketplace",
    artworkSrc: "/media/artwork/editorial-agent-ecosystem.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro-designer",
        contract: "ferro-designer@ferro",
        direction: "powers",
        summary: "Distributes the Ferro Designer plugin and stdio MCP runtime."
      },
      {
        targetSlug: "ferro-capture",
        contract: "ferro-capture@ferro",
        direction: "powers",
        summary: "Distributes the FerroCapture plugin and media automation tools."
      },
      {
        targetSlug: "ferro-memories",
        contract: "ferro-memories@ferro",
        direction: "powers",
        summary: "Distributes the FerroMemories cognitive memory MCP plugin."
      }
    ]
  },
  {
    slug: "ferro-rulebook-hub",
    name: "Ferro Rulebook Hub",
    shortName: "Rulebook Hub",
    repo: "Helms-AI/ferro-rulebook-hub",
    githubUrl: "https://github.com/Helms-AI/ferro-rulebook-hub",
    version: "Active",
    status: "Active",
    layer: "compiler",
    category: "agent-infra",
    tagline: "Shared engineering rules and policies across all Ferro repositories.",
    description:
      "Centralized Rulebook v3 hub distributing modular base, compiler, and app rule packs — enforcing repository segregation, cross-repo handoffs, zero-vtable pure-Ferro discipline, TDD, and GitFlow across every repo.",
    highlights: [
      "Modular packs: base (required), compiler, and app rule sets",
      "Single canonical source projecting cleanly into Claude Code, Codex, and Antigravity",
      "Automated drift checks verifying every repo stays synchronized"
    ],
    contracts: ["Rulebook v3 Hub"],
    cliExample: "node .rules/sync.mjs --check",
    artworkSrc: "/media/artwork/editorial-compiler-runtime.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro",
        contract: "compiler pack",
        direction: "powers",
        summary: "Enforces 3-stage fixed-point and zero-application-code rules on the compiler repo."
      },
      {
        targetSlug: "ferro-designer",
        contract: "base + app pack",
        direction: "powers",
        summary: "Enforces CLI/MCP parity, strict typing, and GitFlow across Ferro Designer."
      }
    ]
  },
  {
    slug: "ferro-workflows",
    name: "Ferro Workflows",
    shortName: "Workflows",
    repo: "Helms-AI/ferro-workflows",
    githubUrl: "https://github.com/Helms-AI/ferro-workflows",
    version: "v1.1.0",
    status: "Active",
    layer: "compiler",
    category: "agent-infra",
    tagline: "Reusable GitHub Actions CI and thin-caller policy guards.",
    description:
      "Centralized CI workflows enforcing a single thin-caller .github/workflows/ferro.yml per Ferro repository — zero inline step sprawl, consistent verification gates, and automated policy guards.",
    highlights: [
      "Thin-caller-only contract preventing duplicated CI pipelines across 16 repos",
      "Shared verify and workflow-policy-guard checks protecting main and develop",
      "Consistent release and marketplace vendoring automation"
    ],
    contracts: ["Reusable Actions v1.1.0"],
    cliExample: "gh pr checks --watch",
    artworkSrc: "/media/artwork/editorial-compiler-runtime.jpg",
    screenshots: [],
    connections: [
      {
        targetSlug: "ferro",
        contract: "verify",
        direction: "powers",
        summary: "Guards compiler bootstrap, ratchet, and test checks on every pull request."
      },
      {
        targetSlug: "ferro-marketplace",
        contract: "vendor",
        direction: "powers",
        summary: "Publishes verified release artifacts into the universal Ferro marketplace."
      }
    ]
  }
] as const;

export function getProjectBySlug(slug: string): ProjectSpec | undefined {
  return FERRO_PROJECTS.find((p) => p.slug === slug);
}

export function getRelatedProjects(project: ProjectSpec): readonly {
  readonly connection: ProjectSpec["connections"][number];
  readonly target: ProjectSpec;
}[] {
  return project.connections.flatMap((connection) => {
    const target = getProjectBySlug(connection.targetSlug);
    return target ? [{ connection, target }] : [];
  });
}
