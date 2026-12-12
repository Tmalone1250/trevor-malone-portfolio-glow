import type { ContentStatus } from "./types";

export const PROFILE_BIO = [
  "I am a software developer and corporate security professional focused on the intersection of network engineering, cybersecurity, and artificial intelligence.",
  "My background spans AI-powered application development, intelligent agent systems, IT infrastructure operations, and corporate security. Through these experiences, I have developed an interest in how intelligent software systems can improve network visibility, threat detection, and defensive security operations.",
  "I am currently expanding my expertise in network infrastructure, cybersecurity fundamentals, and defensive AI through structured technical study, practical networking labs, and independent research.",
  "My long-term objective is to engineer intelligent defensive systems that strengthen the security, reliability, and resilience of modern digital infrastructure.",
];

export interface DevelopmentFocusItem {
  id: string;
  title: string;
  status: ContentStatus;
  summary: string;
}

export const CURRENT_DEVELOPMENT: DevelopmentFocusItem[] = [
  {
    id: "network-plus-prep",
    title: "CompTIA Network+ Preparation",
    status: "ongoing-study",
    summary: "Completed Alta Labs Altitude 1000 Networking Foundations training and currently preparing for the CompTIA Network+ certification exam.",
  },
  {
    id: "packet-tracer-labs",
    title: "Cisco Packet Tracer Networking Labs",
    status: "ongoing-study",
    summary: "Hands-on topology exercises covering VLAN segmentation, routing protocols, and access control.",
  },
  {
    id: "defensive-ai-research",
    title: "Defensive AI Research & Development",
    status: "planned",
    summary: "Exploring how multi-agent systems and evaluation frameworks can support defensive security.",
  },
  {
    id: "network-intelligence-agents",
    title: "Network Intelligence Agents",
    status: "planned",
    summary: "Conceptualizing agentic workflows for network visibility and configuration verification.",
  },
  {
    id: "network-anomaly-detection",
    title: "Network Anomaly Detection",
    status: "planned",
    summary: "Studying statistical and ML-assisted approaches to identifying anomalous traffic patterns.",
  },
  {
    id: "ai-secops",
    title: "AI-Assisted Security Operations",
    status: "planned",
    summary: "Investigating human-in-the-loop AI triage and incident documentation workflows.",
  },
  {
    id: "agentic-network-defense",
    title: "Agentic Network Defense Systems",
    status: "planned",
    summary: "Long-term research direction combining segmented network infrastructure with defensive AI.",
  },
];
