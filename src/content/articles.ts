import type { PublicationStatus } from "./research";

export type ArticleCategory =
  | "Network Fundamentals"
  | "Network Engineering"
  | "Defensive Cybersecurity"
  | "Artificial Intelligence"
  | "Secure Software Engineering"
  | "Infrastructure & Automation";

export interface ArticleEntry {
  id: string;
  slug: string;
  title: string;
  summary: string;
  author: string;
  category: ArticleCategory;
  tags: string[];
  publicationStatus: PublicationStatus;
  publishedAt?: string;
  revisedAt?: string;
  references?: string[];
  relatedArticleSlugs?: string[];
  relatedInitiativeIds?: string[];
  relatedProjectSlugs?: string[];
  bodyMarkdown: string;
}

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  "Network Fundamentals",
  "Network Engineering",
  "Defensive Cybersecurity",
  "Artificial Intelligence",
  "Secure Software Engineering",
  "Infrastructure & Automation",
];

export const ARTICLES: ArticleEntry[] = [];
