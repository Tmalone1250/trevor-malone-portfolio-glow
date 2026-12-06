import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

vi.mock("./content/research", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./content/research")>();
  return {
    ...actual,
    RESEARCH_PUBLICATIONS: [
      {
        id: "pub-1",
        slug: "published-research-paper",
        title: "Published Research Paper",
        abstract: "Synthetic published research abstract.",
        publicationStatus: "published",
        author: "Trevor Malone",
        publishedAt: "2026-12-01",
        relatedInitiativeIds: ["R-001"],
        bodyMarkdown: "## Methodology\n\nSynthetic research body.",
      },
      {
        id: "pub-draft",
        slug: "draft-research-paper",
        title: "Draft Research Paper",
        abstract: "Should not render.",
        publicationStatus: "draft",
        author: "Trevor Malone",
        relatedInitiativeIds: ["R-001"],
        bodyMarkdown: "Secret draft.",
      },
    ],
  };
});

vi.mock("./content/articles", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./content/articles")>();
  return {
    ...actual,
    ARTICLES: [
      {
        id: "art-1",
        slug: "published-network-article",
        title: "Published Network Article",
        summary: "Synthetic published article summary.",
        author: "Trevor Malone",
        category: "Network Fundamentals",
        tags: ["vlan", "routing"],
        publicationStatus: "published",
        publishedAt: "2026-12-01",
        bodyMarkdown: "## Overview\n\nSynthetic article body.",
      },
      {
        id: "art-arch",
        slug: "archived-article",
        title: "Archived Article",
        summary: "Should not render.",
        author: "Trevor Malone",
        category: "Network Security" as never,
        tags: [],
        publicationStatus: "archived",
        bodyMarkdown: "Secret archived.",
      },
    ],
  };
});

vi.mock("./content/lab", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./content/lab")>();
  return {
    ...actual,
    LAB_EXERCISES: [
      {
        id: "lab-1",
        slug: "published-vlan-lab",
        title: "Published VLAN Lab",
        summary: "Synthetic published lab summary.",
        category: "Routing & Switching",
        difficulty: "Foundational",
        completionStatus: "completed",
        publicationStatus: "published",
        completedAt: "2026-12-01",
        addressingPlan: "192.0.2.0/24 - Management VLAN 10",
        configurationExamples: "interface GigabitEthernet0/1\n switchport mode trunk",
      },
      {
        id: "lab-draft",
        slug: "draft-lab",
        title: "Draft Lab",
        summary: "Should not render.",
        category: "Network Security",
        difficulty: "Intermediate",
        completionStatus: "in-progress",
        publicationStatus: "draft",
      },
    ],
  };
});

import App from "./App";

function renderAtRoute(path: string) {
  cleanup();
  window.history.pushState({}, "", path);
  return render(<App />);
}

describe("Published Detail Routes & Category Filters (Synthetic Fixtures)", () => {
  it("renders published research detail and returns 404 for draft research", () => {
    renderAtRoute("/research/published-research-paper");
    expect(screen.getByRole("heading", { level: 1, name: "Published Research Paper" })).toBeInTheDocument();
    expect(screen.getByText("Synthetic research body.")).toBeInTheDocument();

    renderAtRoute("/research/draft-research-paper");
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it("renders published article detail, filters /articles by category, and returns 404 for archived articles", () => {
    renderAtRoute("/articles");
    expect(screen.getByRole("heading", { name: "Published Network Article" })).toBeInTheDocument();

    const aiFilter = screen.getByRole("button", { name: "Artificial Intelligence" });
    fireEvent.click(aiFilter);
    expect(aiFilter).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByRole("heading", { name: "Published Network Article" })).toBeNull();

    const nfFilter = screen.getByRole("button", { name: "Network Fundamentals" });
    fireEvent.click(nfFilter);
    expect(screen.getByRole("heading", { name: "Published Network Article" })).toBeInTheDocument();

    renderAtRoute("/articles/published-network-article");
    expect(screen.getByRole("heading", { level: 1, name: "Published Network Article" })).toBeInTheDocument();

    renderAtRoute("/articles/archived-article");
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it("renders published lab detail with preformatted addressing/config blocks, filters /lab, and returns 404 for draft labs", () => {
    renderAtRoute("/lab");
    expect(screen.getByRole("heading", { name: "Published VLAN Lab" })).toBeInTheDocument();

    const secFilter = screen.getByRole("button", { name: "Network Security" });
    fireEvent.click(secFilter);
    expect(secFilter).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByRole("heading", { name: "Published VLAN Lab" })).toBeNull();

    const rsFilter = screen.getByRole("button", { name: "Routing & Switching" });
    fireEvent.click(rsFilter);
    expect(screen.getByRole("heading", { name: "Published VLAN Lab" })).toBeInTheDocument();

    renderAtRoute("/lab/published-vlan-lab");
    expect(screen.getByRole("heading", { level: 1, name: "Published VLAN Lab" })).toBeInTheDocument();
    const codeBlocks = document.querySelectorAll("pre code");
    expect(codeBlocks.length).toBe(2);
    expect(codeBlocks[0].textContent).toContain("192.0.2.0/24");
    expect(codeBlocks[1].textContent).toContain("switchport mode trunk");

    renderAtRoute("/lab/draft-lab");
    expect(screen.getByText("404")).toBeInTheDocument();
  });
});
