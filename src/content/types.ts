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
