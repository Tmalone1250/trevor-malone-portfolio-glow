export type ContentStatus =
  | "completed"
  | "active"
  | "ongoing-study"
  | "planned"
  | "proposed";

export type TechnicalDomain =
  | "network"
  | "cybersecurity"
  | "defensive-ai"
  | "software"
  | "blockchain-archive";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  status: ContentStatus;
  domain: TechnicalDomain;
  technologies: string[];
  featured: boolean;
  badge?: string;
  image?: string;
  link?: string;
  // Optional technical detail fields (rendered only when verified content exists)
  overview?: string;
  problemStatement?: string;
  objectives?: string[];
  architecture?: string;
  implementation?: string;
  contributions?: string[];
  testing?: string;
  limitations?: string[];
  lessonsLearned?: string[];
  links?: {
    live?: string;
    repo?: string;
    docs?: string;
  };
  relatedSlugs?: string[];
}

export interface DisciplineItem {
  id: string;
  title: string;
  summary: string;
  status: ContentStatus;
  focusAreas: string[];
}

export interface ContactInfo {
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  location: string;
}
