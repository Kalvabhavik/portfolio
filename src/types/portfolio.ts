/** Supported visual studio lighting modes matching the 3D scene and UI palette. */
export type ThemeMode = "day" | "dusk" | "night";

/** Ordered sections along the scroll/timeline stage. */
export type SectionId =
  | "hero"
  | "about"
  | "craft"
  | "ai"
  | "work"
  | "path"
  | "contact";

/** Navigation metadata for the bottom scrubber timeline and menu overlay. */
export interface SectionMeta {
  id: SectionId;
  index: string;
  label: string;
  shortLabel: string;
  timestamp: string;
}

/** Category filter for showcased engineering projects. */
export type ProjectCategory =
  | "AI & LLM"
  | "Systems & Security"
  | "Full-Stack"
  | "Mobile & Flutter";

/** Delivery/verification maturity status for honest project representation. */
export type ProjectStatus =
  | "Complete"
  | "Active / In Development"
  | "Experimental";

/** Node inside a project's structured system architecture diagram. */
export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  layer: "client" | "gateway" | "compute" | "ai" | "data" | "security";
  tech?: string;
}

/** Directed connection between two architecture nodes. */
export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

/** System architecture blueprint displayed in project case study views. */
export interface ArchitectureDiagram {
  summary: string;
  dataFlow: string[];
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

/** Key engineering decision and trade-off recorded for a project. */
export interface ProjectDecision {
  title: string;
  choice: string;
  rationale: string;
  tradeoff?: string;
}

/** Measurable outcome or verified engineering result for a project. */
export interface ProjectResult {
  metric: string;
  label: string;
  detail: string;
  verified: boolean;
}

/** Visual media asset attached to a project card or case study modal. */
export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
  isFallbackMockup?: boolean;
}

/** Mobile/cross-platform metadata for Flutter projects. */
export interface FlutterShowcase {
  platforms: Array<"Android" | "iOS" | "Web" | "Desktop">;
  stateManagement: string;
  sdkPackages: string[];
  highlightFeature: string;
  accentGradient: [string, string];
  screenTitles: string[];
}

/** Complete portfolio project record with architecture, decisions, and caveats. */
export interface Project {
  id: string;
  slug: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: ProjectCategory;
  tags: string[];
  status: ProjectStatus;
  featuredInCarousel: boolean;
  accentColor: string;
  problem: string;
  solution: string;
  implementation: string;
  highlights: string[];
  caveats?: string[];
  stack: string[];
  architecture: ArchitectureDiagram;
  decisions: ProjectDecision[];
  results: ProjectResult[];
  repoUrl: string;
  demoUrl?: string;
  screenshots: ProjectScreenshot[];
  flutterShowcase?: FlutterShowcase;
}

/** Accent color assigned to a milestone marker along the 3D walking path. */
export type ExperienceMarkerColor = "cyan" | "violet" | "pink" | "lime";

/** Classification for timeline entries in the "Where I've been" section. */
export type ExperienceType =
  | "experience"
  | "education"
  | "leadership"
  | "milestone";

/** Career, community, or academic milestone rendered on the 3D timeline. */
export interface ExperienceItem {
  id: string;
  indexLabel: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: ExperienceType;
  markerColor: ExperienceMarkerColor;
  summary: string;
  highlights: string[];
  skills: string[];
  verified: boolean;
}

/** Competitive programming or engineering recognition entry. */
export interface Achievement {
  id: string;
  title: string;
  event: string;
  year: string;
  badge: string;
  organization: string;
  description: string;
  highlights: string[];
  verified: boolean;
}

/** Professional certification or course credential. */
export interface Certification {
  id: string;
  indexLabel: string;
  title: string;
  issuer: string;
  category: "AI & ML" | "Cloud & Systems" | "Software Engineering" | "Algorithms & CS";
  issuedDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  skills: string[];
  verified: boolean;
}

/** One of the three primary engineering crafts shown in the "Craft" section. */
export interface CraftItem {
  id: string;
  title: string;
  description: string;
  accentColor: "violet" | "lime" | "pink";
  iconKey: "code" | "ai" | "mobile";
  tags: string[];
}

/** One of the six interactive workflow pillars in the "Fourth craft: AI & Prompting" section. */
export interface PromptPillar {
  id: string;
  title: string;
  description: string;
  accentColor: "cyan" | "lime" | "pink" | "green" | "violet" | "slate";
  iconKey: "research" | "speed" | "precision" | "security" | "deployment" | "agents";
  tags: string[];
}

/** Categorized skill group for technical depth drawer / overview. */
export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

/** Key quantitative stat card displayed in the About section. */
export interface AboutStat {
  value: string;
  label: string;
  sublabel?: string;
}

/** Top-level configurable profile metadata for Kalva Bhavik. */
export interface ProfileConfig {
  monogram: string;
  fullName: string;
  headline: string;
  subheadline: string;
  heroCallout: string;
  email: string;
  location: string;
  githubHandle: string;
  githubUrl: string;
  linkedinUrl: string;
  availableFor: string[];
  aboutHeadline: string;
  aboutBio: string;
  stats: AboutStat[];
}
