import type { ContentStatus } from "./types";

export type CertificationCategory =
  | "registration-license"
  | "earned-credential"
  | "completed-training"
  | "current-preparation"
  | "future-objective";

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  category: CertificationCategory;
  status: ContentStatus;
  notes?: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: "tx-level-ii",
    title: "Texas Level II Security Officer Registration",
    issuer: "State of Texas",
    category: "registration-license",
    status: "active",
  },
  {
    id: "alta-labs-altitude-1000",
    title: "Altitude 1000 – Alta Labs Networking Foundations",
    issuer: "Alta Labs",
    date: "December 2026",
    category: "earned-credential",
    status: "completed",
    notes: "Completed networking foundations training and earned the Altitude 1000 Certificate with a final assessment score of 90%.",
  },
  {
    id: "ibm-full-stack",
    title: "IBM Full Stack Software Developer Certification",
    issuer: "Coursera (IBM)",
    date: "2024",
    category: "earned-credential",
    status: "completed",
  },
  {
    id: "ibm-ai-dev",
    title: "IBM AI Developer Certification",
    issuer: "Coursera (IBM)",
    date: "2025",
    category: "earned-credential",
    status: "completed",
  },
  {
    id: "buffalo-defi",
    title: "DeFi (Decentralized Finance) For Everyone",
    issuer: "Coursera (University at Buffalo)",
    date: "2025",
    category: "earned-credential",
    status: "completed",
  },
  {
    id: "metana-solidity",
    title: "Web3 Solidity Developer",
    issuer: "Metana.io",
    date: "2025",
    category: "earned-credential",
    status: "completed",
  },
  {
    id: "dion-network-plus",
    title: "CompTIA Network+ Training Course",
    issuer: "Jason Dion",
    category: "completed-training",
    status: "completed",
    notes: "Training course completed; focused exam preparation will resume after A+ while networking labs continue.",
  },
  {
    id: "comptia-a-plus",
    title: "CompTIA A+",
    issuer: "CompTIA",
    category: "current-preparation",
    status: "ongoing-study",
    notes: "Primary certification focus: Core 1 (220-1201) and Core 2 (220-1202); foundational systems administration training in progress.",
  },
  {
    id: "comptia-network-plus",
    title: "CompTIA Network+",
    issuer: "CompTIA",
    category: "current-preparation",
    status: "ongoing-study",
    notes: "Networking practice continues; focused certification preparation will resume after A+.",
  },
  {
    id: "comptia-security-plus",
    title: "CompTIA Security+",
    issuer: "CompTIA",
    category: "future-objective",
    status: "planned",
  },
  {
    id: "aws-saa",
    title: "AWS Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    category: "future-objective",
    status: "planned",
  },
];
