import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import type { LabExercise } from "./content/lab";
import { parsePageParam } from "./lib/pagination";

function makeLab(idx: number, status: "published" | "draft" | "archived" = "published"): LabExercise {
  return {
    id: `LAB-${String(idx).padStart(3, "0")}`,
    slug: `lab-${idx}`,
    title: `Test Lab ${idx}`,
    summary: `Summary ${idx}`,
    category: idx % 2 === 0 ? "Network Security" : "Routing & Switching",
    difficulty: "Intermediate",
    completionStatus: "completed",
    publicationStatus: status,
  };
}

describe("parsePageParam", () => {
  it("handles null, invalid, negative, fractional, and out-of-range values safely", () => {
    expect(parsePageParam(null, 3)).toBe(1);
    expect(parsePageParam("", 3)).toBe(1);
    expect(parsePageParam("abc", 3)).toBe(1);
    expect(parsePageParam("0", 3)).toBe(1);
    expect(parsePageParam("-2", 3)).toBe(1);
    expect(parsePageParam("1.5", 3)).toBe(1);
    expect(parsePageParam("2", 3)).toBe(2);
    expect(parsePageParam("99", 3)).toBe(3);
  });
});

async function renderLabWithFixtures(fixtures: LabExercise[], initialEntry = "/lab") {
  vi.resetModules();
  vi.doMock("./content/lab", async () => {
    const actual = await vi.importActual<typeof import("./content/lab")>("./content/lab");
    return {
      ...actual,
      LAB_EXERCISES: fixtures,
    };
  });
  const { default: Lab } = await import("./pages/Lab");
  cleanup();
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/lab" element={<Lab />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Home Lab Pagination", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.doUnmock("./content/lab");
  });

  it("renders empty state and hides pagination for 0 published labs", async () => {
    await renderLabWithFixtures([]);
    expect(screen.getByText(/No Published Lab Exercises Yet/i)).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: /Lab pagination/i })).toBeNull();
  });

  it("hides pagination for 1 and 6 published labs", async () => {
    await renderLabWithFixtures([makeLab(1)]);
    expect(screen.getByRole("heading", { name: "Test Lab 1" })).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: /Lab pagination/i })).toBeNull();

    const six = Array.from({ length: 6 }, (_, i) => makeLab(i + 1));
    await renderLabWithFixtures(six);
    expect(screen.getByRole("heading", { name: "Test Lab 6" })).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: /Lab pagination/i })).toBeNull();
  });

  it("paginates 7, 12, and 13 published labs at 6 per page and excludes drafts", async () => {
    const sevenWithDrafts = [
      ...Array.from({ length: 7 }, (_, i) => makeLab(i + 1)),
      makeLab(99, "draft"),
      makeLab(100, "archived"),
    ];
    await renderLabWithFixtures(sevenWithDrafts);
    expect(screen.getByRole("navigation", { name: /Lab pagination/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Test Lab 1" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Test Lab 6" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Test Lab 7" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "Test Lab 99" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Page 2" }));
    expect(screen.getByRole("heading", { name: "Test Lab 7" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Test Lab 1" })).toBeNull();

    const twelve = Array.from({ length: 12 }, (_, i) => makeLab(i + 1));
    await renderLabWithFixtures(twelve, "/lab?page=2");
    expect(screen.getByRole("heading", { name: "Test Lab 7" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Test Lab 12" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();

    const thirteen = Array.from({ length: 13 }, (_, i) => makeLab(i + 1));
    await renderLabWithFixtures(thirteen, "/lab?page=3");
    expect(screen.getByRole("heading", { name: "Test Lab 13" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 3" })).toHaveAttribute("aria-current", "page");
  });

  it("resets pagination to page 1 when category filter changes", async () => {
    const thirteen = Array.from({ length: 13 }, (_, i) => makeLab(i + 1));
    await renderLabWithFixtures(thirteen, "/lab?page=2");
    expect(screen.getByRole("heading", { name: "Test Lab 7" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Network Security" }));
    expect(screen.getByRole("heading", { name: "Test Lab 2" })).toBeInTheDocument();
  });
});
