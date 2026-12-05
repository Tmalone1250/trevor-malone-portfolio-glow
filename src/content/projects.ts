import type { ProjectItem } from "./types";

export const PROJECTS: ProjectItem[] = [
  {
    id: "leno-ai",
    slug: "leno-ai",
    title: "Leno AI",
    summary:
      "Open-source, modular multi-agent framework for building, orchestrating, and testing AI agent systems across LLM APIs and tool integrations.",
    status: "completed",
    domain: "defensive-ai",
    technologies: ["Python", "Multi-Agent", "LLM APIs", "Google ADK"],
    featured: true,
    image: "https://github.com/Tmalone1250/lenoai/blob/main/media/logo.jpg?raw=true",
    link: "https://lenoai.dev",
  },
  {
    id: "snorkel-terminus",
    slug: "snorkel-terminus",
    title: "Snorkel AI — Project Terminus",
    summary:
      "Engineered complex, multi-step software engineering evaluation scenarios and reproducible Docker test environments to assess autonomous AI agent reasoning.",
    status: "completed",
    domain: "defensive-ai",
    technologies: ["Docker", "Python", "Agent Evaluation", "LLM Benchmarks"],
    featured: true,
    badge: "Contract",
    image: "/snorkel-terminus.png",
    link: "https://snorkel.ai",
  },
  {
    id: "kinetifi",
    slug: "kinetifi",
    title: "KinetiFi",
    summary:
      "Autonomous DeFi orchestrator featuring a Sandbox vs. Production simulation environment and specialized agents for risk-adjusted capital rotation.",
    status: "completed",
    domain: "software",
    technologies: ["TypeScript", "React", "Python", "Autonomous Agents"],
    featured: true,
    image: "/kinetifi-hero.png",
    link: "https://github.com/Tmalone1250/kineti-fi",
  },
  {
    id: "acemyinterview",
    slug: "acemyinterview",
    title: "AceMyInterview",
    summary:
      "AI-powered interview preparation platform providing personalized feedback on user responses, realistic scenario simulation, and STAR method coaching.",
    status: "completed",
    domain: "software",
    technologies: ["React", "TypeScript", "AI Feedback", "Full-Stack"],
    featured: true,
    link: "https://acemyinterview.vercel.app/",
  },
  {
    id: "auto-tensor",
    slug: "auto-tensor",
    title: "Auto-Tensor",
    summary:
      "Automated machine learning and tensor workflow project.",
    status: "completed",
    domain: "software",
    technologies: ["Python", "ML", "Automation"],
    featured: false,
    image: "/auto-tensor.png",
    link: "https://github.com/tmalone1250/auto-tensor",
  },
  {
    id: "alchemy-guild",
    slug: "alchemy-guild",
    title: "Alchemy Guild",
    summary:
      "Gamified DeFi dApp on Ethereum Sepolia with verified smart contracts (ElementNFT, YieldVault, Alchemist, Treasury) and automated liquidity management.",
    status: "completed",
    domain: "blockchain-archive",
    technologies: ["Solidity", "React", "Ethereum Sepolia", "Smart Contracts"],
    featured: false,
    image: "/alchemy-guild-logo.png",
    link: "https://alchemy-vault.vercel.app",
  },
];
