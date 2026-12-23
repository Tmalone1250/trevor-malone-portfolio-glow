import type { DisciplineItem } from "./types";

export const TECHNICAL_DISCIPLINES: DisciplineItem[] = [
  {
    id: "network-engineering",
    title: "Network Engineering",
    summary:
      "Pursuing foundational routing, switching, subnetting, and infrastructure segmentation through structured study and home lab design.",
    status: "ongoing-study",
    focusAreas: ["TCP/IP & Subnetting", "VLANs & Segmentation", "Cisco Packet Tracer"],
  },
  {
    id: "systems-administration",
    title: "Systems Administration",
    summary: "Developing practical Linux, Windows, virtualization and enterprise IT support skills through CompTIA A+ preparation and documented home lab exercises.",
    status: "ongoing-study",
    focusAreas: ["Linux Administration", "Windows & Active Directory", "Virtualization"],
  },
  {
    id: "defensive-cybersecurity",
    title: "Defensive Cybersecurity",
    summary:
      "Applying corporate security experience toward threat surface reduction, access control hygiene, and defensive system architecture.",
    status: "active",
    focusAreas: ["Security Posture", "Least Privilege", "Threat Mitigation"],
  },
  {
    id: "defensive-ai",
    title: "Defensive AI",
    summary:
      "Exploring multi-agent orchestration and evaluation frameworks applied to defensive security workflows and anomaly analysis.",
    status: "planned",
    focusAreas: ["Agentic Guardrails", "Evaluation Frameworks", "Defensive Automation"],
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    summary:
      "Building reliable full-stack applications, TypeScript frontends, Python/Node.js services, and automated testing pipelines.",
    status: "completed",
    focusAreas: ["TypeScript & React", "Python & FastAPI", "CI/CD & Testing"],
  },
];
