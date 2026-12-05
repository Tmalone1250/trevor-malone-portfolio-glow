import type { ContentStatus } from "./types";

export type PublicationStatus = "draft" | "published" | "archived";

export interface ResearchInitiative {
  id: string;
  slug: string;
  title: string;
  summary: string;
  objectives: string[];
  researchQuestions: string[];
  scope: string;
  status: ContentStatus;
  priority?: "initial-priority";
  relatedTechnologies: string[];
  relatedPublicationSlugs: string[];
  relatedProjectSlugs: string[];
  lastUpdated?: string;
}

export interface ResearchPublication {
  id: string;
  slug: string;
  title: string;
  abstract: string;
  publicationStatus: PublicationStatus;
  author: string;
  publishedAt?: string;
  revisedAt?: string;
  researchQuestion?: string;
  background?: string;
  hypothesis?: string;
  methodology?: string;
  experimentalEnvironment?: string;
  results?: string;
  limitations?: string;
  reproducibilityNotes?: string;
  ethicalBoundaries?: string;
  relatedInitiativeIds: string[];
  bodyMarkdown: string;
}

export const RESEARCH_INITIATIVES: ResearchInitiative[] = [
  {
    id: "R-001",
    slug: "network-intelligence-agent",
    title: "R-001 — Network Intelligence Agent",
    summary:
      "Read-only network observation, asset discovery, and contextual infrastructure analysis.",
    objectives: [
      "Design a read-only observation model for authorized laboratory networks.",
      "Correlate interface state, routing tables, and topology context.",
    ],
    researchQuestions: [
      "How can an AI agent summarize network topology state without modifying device configurations?",
    ],
    scope: "Authorized home lab and synthetic Packet Tracer / container topologies only.",
    status: "planned",
    priority: "initial-priority",
    relatedTechnologies: ["Python", "Multi-Agent Systems", "Cisco IOS", "Docker"],
    relatedPublicationSlugs: [],
    relatedProjectSlugs: ["leno-ai"],
  },
  {
    id: "R-002",
    slug: "ai-network-anomaly-detection",
    title: "R-002 — AI Network Anomaly Detection",
    summary:
      "Investigating behavioral baselines and intelligent identification of unusual network activity.",
    objectives: [
      "Evaluate baseline traffic modeling in controlled laboratory environments.",
      "Reduce false-positive alert fatigue through contextual feature correlation.",
    ],
    researchQuestions: [
      "Which lightweight telemetry features best distinguish benign lab bursts from anomalous flows?",
    ],
    scope: "Synthetic and controlled lab traffic datasets.",
    status: "planned",
    relatedTechnologies: ["Python", "ML", "Network Telemetry"],
    relatedPublicationSlugs: [],
    relatedProjectSlugs: ["auto-tensor"],
  },
  {
    id: "R-003",
    slug: "ai-assisted-security-operations",
    title: "R-003 — AI-Assisted Security Operations",
    summary:
      "Exploring intelligent alert triage, evidence correlation, and analyst assistance.",
    objectives: [
      "Design human-in-the-loop triage summaries for security events.",
      "Ensure transparent evidence provenance without autonomous destructive actions.",
    ],
    researchQuestions: [
      "How can structured agent outputs improve analyst triage speed while preserving auditability?",
    ],
    scope: "Simulated alert queues and reproducible evaluation scenarios.",
    status: "planned",
    relatedTechnologies: ["LLM Evaluation", "Python", "TypeScript"],
    relatedPublicationSlugs: [],
    relatedProjectSlugs: ["snorkel-terminus", "leno-ai"],
  },
  {
    id: "R-004",
    slug: "cyber-threat-intelligence-agents",
    title: "R-004 — Cyber Threat Intelligence Agents",
    summary:
      "Researching threat intelligence collection, enrichment, and contextual analysis.",
    objectives: [
      "Investigate automated enrichment of public advisories and CVEs.",
      "Map threat context to defensive architectural controls.",
    ],
    researchQuestions: [
      "How can agentic workflows normalize heterogeneous advisory feeds into actionable defensive context?",
    ],
    scope: "Publicly available advisories and synthetic infrastructure profiles.",
    status: "planned",
    relatedTechnologies: ["Python", "Multi-Agent Systems", "OSINT"],
    relatedPublicationSlugs: [],
    relatedProjectSlugs: ["leno-ai"],
  },
  {
    id: "R-005",
    slug: "agentic-network-defense-framework",
    title: "R-005 — Agentic Network Defense Framework",
    summary:
      "Investigating coordinated defensive agents operating under explicit security policies and authorization boundaries.",
    objectives: [
      "Define policy-enforced boundaries for multi-agent defensive coordination.",
      "Establish deterministic verification before any recommended state change.",
    ],
    researchQuestions: [
      "What authorization and guardrail primitives are required for safe multi-agent defensive coordination?",
    ],
    scope: "Conceptual architecture and isolated simulation environments.",
    status: "planned",
    relatedTechnologies: ["Multi-Agent Systems", "Policy Guardrails", "Docker"],
    relatedPublicationSlugs: [],
    relatedProjectSlugs: ["leno-ai", "snorkel-terminus"],
  },
];

export const RESEARCH_PUBLICATIONS: ResearchPublication[] = [];
