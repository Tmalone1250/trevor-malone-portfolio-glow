import type { ContentStatus } from "./types";

export interface SkillCategory {
  id: string;
  title: string;
  status: ContentStatus;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "network-infra",
    title: "Network Engineering & Infrastructure",
    status: "ongoing-study",
    items: [
      "Cisco IOS CLI (hardware reset & basic interaction)",
      "Switch & router refurbishment / sanitization",
      "TCP/IP & subnetting (ongoing study)",
      "VLANs & segmentation (Cisco Packet Tracer)",
      "Alta Labs networking fundamentals",
      "Wireless networking (WPA2-PSK AES)",
    ],
  },
  {
    id: "defensive-security",
    title: "Defensive Security",
    status: "active",
    items: [
      "Corporate security operations",
      "Access control & badge permissions",
      "CCTV monitoring & alarm response",
      "Observation & incident reporting",
      "Secure data erasure & drive sanitization",
    ],
  },
  {
    id: "ai-agentic",
    title: "Artificial Intelligence & Agentic Systems",
    status: "completed",
    items: [
      "Multi-agent orchestration (Leno AI)",
      "LLM evaluation & benchmarking",
      "Reproducible agent test environments",
      "Defensive AI & anomaly triage (planned research)",
    ],
  },
  {
    id: "software-eng",
    title: "Software Engineering",
    status: "completed",
    items: [
      "TypeScript & React",
      "Python & FastAPI",
      "Node.js & REST APIs",
      "Software automation",
      "Solidity & distributed applications",
    ],
  },
  {
    id: "tools-platforms",
    title: "Development Tools & Platforms",
    status: "completed",
    items: [
      "Git & GitHub Actions CI",
      "Docker",
      "Vite & Vitest",
      "Linux (Ubuntu)",
      "Cisco Packet Tracer (lab study)",
    ],
  },
];
