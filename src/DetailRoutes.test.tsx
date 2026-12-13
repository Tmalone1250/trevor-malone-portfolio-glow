import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";
import * as contentRepo from "./services/contentRepository";
import type { LabExercise } from "./content/lab";
import type { ResearchPublication } from "./content/research";

const MOCK_PUBS: ResearchPublication[] = [
  {
    id: "pub-1",
    slug: "published-research-paper",
    title: "Published Research Paper",
    abstract: "Synthetic published research abstract.",
    publicationStatus: "published",
    author: "Trevor Malone",
    publishedAt: "2026-12-01",
    relatedInitiativeIds: ["R-001"],
    bodyMarkdown: "## Methodology\n\nControlled lab experiment.",
  },
];

const MOCK_LABS: LabExercise[] = [
  {
    id: "LAB-SYN-1",
    slug: "published-vlan-lab",
    title: "Published VLAN Segmentation Lab",
    summary: "Synthetic published lab summary.",
    category: "Routing & Switching",
    difficulty: "Intermediate",
    completionStatus: "completed",
    publicationStatus: "published",
    addressingPlan: "VLAN 10: 192.0.2.0/24",
    configurationExamples: "switchport mode trunk",
  },
];

function renderAtRoute(path: string) {
  cleanup();
  window.history.pushState({}, "", path);
  return render(<App />);
}

describe("Published Detail Routes & Category Filters (Synthetic Fixtures)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(contentRepo, "getPublishedResearchInitiatives").mockResolvedValue([]);
    vi.spyOn(contentRepo, "getPublishedResearchPublications").mockResolvedValue(MOCK_PUBS);
    vi.spyOn(contentRepo, "getPublishedResearchBySlug").mockImplementation(async (slug) => ({
      initiative: null,
      publication: MOCK_PUBS.find((p) => p.slug === slug) ?? null,
    }));
    vi.spyOn(contentRepo, "getPublishedLabsPage").mockImplementation(async ({ category }) => {
      const items = category === "all" ? MOCK_LABS : MOCK_LABS.filter((l) => l.category === category);
      return { items, totalCount: items.length };
    });
    vi.spyOn(contentRepo, "getPublishedLabBySlug").mockImplementation(
      async (slug) => MOCK_LABS.find((l) => l.slug === slug) ?? null
    );
  });

  it("renders published research detail and returns 404 for draft research", async () => {
    renderAtRoute("/research/published-research-paper");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Published Research Paper" })
    ).toBeInTheDocument();

    renderAtRoute("/research/draft-research-paper");
    expect(await screen.findByText("404")).toBeInTheDocument();
  });

  it("renders published lab detail with preformatted addressing/config blocks, filters /lab, and returns 404 for draft labs", async () => {
    renderAtRoute("/lab");
    expect(await screen.findByText("Published VLAN Segmentation Lab")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Network Security" }));
    expect(await screen.findByText(/No Published Lab Exercises Yet/i)).toBeInTheDocument();

    renderAtRoute("/lab/published-vlan-lab");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Published VLAN Segmentation Lab" })
    ).toBeInTheDocument();
    const codeBlocks = document.querySelectorAll("pre code");
    expect(codeBlocks.length).toBe(2);
    expect(codeBlocks[0].textContent).toContain("192.0.2.0/24");
    expect(codeBlocks[1].textContent).toContain("switchport mode trunk");

    renderAtRoute("/lab/draft-vlan-lab");
    expect(await screen.findByText("404")).toBeInTheDocument();
  });
});
