export type EcosystemLayerId =
  | "compiler"
  | "runtime"
  | "agents"
  | "applications";

export type ProjectCategory =
  | "all"
  | "applications"
  | "compiler-ui"
  | "agent-infra";

export interface ProjectScreenshot {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly theme?: "dark" | "light";
}

export interface ProjectConnection {
  readonly targetSlug: string;
  readonly contract: string;
  readonly direction: "uses" | "powers";
  readonly summary: string;
}

export interface ProjectSpec {
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
  readonly repo: string;
  readonly githubUrl: string;
  readonly version: string;
  readonly status: "Active" | "Preview" | "Planned";
  readonly layer: EcosystemLayerId;
  readonly category: Exclude<ProjectCategory, "all">;
  readonly tagline: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly contracts: readonly string[];
  readonly cliExample: string;
  readonly iconSrc?: string;
  readonly artworkSrc?: string;
  readonly screenshots: readonly ProjectScreenshot[];
  readonly connections: readonly ProjectConnection[];
}

export interface EcosystemLayerSpec {
  readonly id: EcosystemLayerId;
  readonly order: number;
  readonly name: string;
  readonly summary: string;
  readonly projectSlugs: readonly string[];
}
