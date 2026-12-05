import type { PublicationStatus } from "./research";

export type LabCategory =
  | "Network Fundamentals"
  | "Routing & Switching"
  | "Network Services"
  | "Network Security"
  | "Monitoring & Troubleshooting"
  | "Infrastructure & Automation";

export type LabDifficulty = "Foundational" | "Intermediate" | "Advanced";

export type LabCompletionStatus = "planned" | "in-progress" | "completed";

export interface LabExercise {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: LabCategory;
  difficulty: LabDifficulty;
  completionStatus: LabCompletionStatus;
  publicationStatus: PublicationStatus;
  completedAt?: string;
  revisedAt?: string;
  learningObjectives?: string[];
  certificationObjectives?: string[];
  environment?: string;
  equipmentAndSoftware?: string[];
  topologyDescription?: string;
  addressingPlan?: string;
  configurationExamples?: string;
  validationMethodology?: string;
  observedResults?: string;
  troubleshootingNotes?: string[];
  lessonsLearned?: string[];
  limitations?: string[];
  references?: string[];
  relatedInitiativeIds?: string[];
  relatedProjectSlugs?: string[];
}

export const LAB_CATEGORIES: LabCategory[] = [
  "Network Fundamentals",
  "Routing & Switching",
  "Network Services",
  "Network Security",
  "Monitoring & Troubleshooting",
  "Infrastructure & Automation",
];

export const LAB_EXERCISES: LabExercise[] = [];
