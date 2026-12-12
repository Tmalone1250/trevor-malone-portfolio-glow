import type { ContentStatus } from "./types";

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  status: ContentStatus;
  kind: "employment" | "technical-background";
  highlights: string[];
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "securitas",
    organization: "Signal/Securitas",
    role: "Corporate Security Officer",
    period: "March 3, 2023 – Present",
    status: "active",
    kind: "employment",
    highlights: [
      "Corporate security operations",
      "CCTV monitoring",
      "Alarm response",
      "Access control and badge permissions",
      "Observation and incident reporting",
    ],
  },
  {
    id: "itrenew",
    organization: "ITRenew",
    role: "IT Infrastructure Operations (Previous Experience)",
    period: "Previous Experience",
    status: "completed",
    kind: "employment",
    highlights: [
      "Secure data erasure and drive sanitization",
      "Factory resetting network switches and routers",
      "Cisco IOS and command-line interaction",
      "Asset tracking and inventory management",
      "Equipment testing and refurbishment",
    ],
  },
  {
    id: "ai-software-dev",
    organization: "Independent & Contract Engineering",
    role: "AI & Software Development",
    period: "Technical Background",
    status: "completed",
    kind: "technical-background",
    highlights: [
      "AI-powered applications",
      "Multi-agent systems",
      "Full-stack development",
      "API integrations",
      "Software automation",
      "Blockchain and distributed application development",
    ],
  },
];
