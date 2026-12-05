import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";

function renderAtRoute(path: string) {
  window.history.pushState({}, "", path);
  return render(<App />);
}

describe("Portfolio Application", () => {
  it("renders the homepage with About, Featured Projects, Certifications, and Contact sections", () => {
    renderAtRoute("/");
    expect(screen.getByRole("heading", { name: /About Trevor/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Certifications & Credentials/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Let's Work Together/i })).toBeInTheDocument();
  });

  it("renders static professional contact links with the verified email and no retired form", () => {
    renderAtRoute("/");
    const emailLinks = screen.getAllByRole("link", { name: /malonetrevor12@gmail\.com|Email Me/i });
    expect(emailLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of emailLinks) {
      expect(link).toHaveAttribute("href", "mailto:malonetrevor12@gmail.com");
    }

    const linkedinLinks = screen.getAllByRole("link", { name: /linkedin/i });
    expect(linkedinLinks.some((l) => l.getAttribute("href") === "https://www.linkedin.com/in/trevor-malone-dev/")).toBe(true);

    const githubLink = screen.getByRole("link", { name: /GitHub/i });
    expect(githubLink).toHaveAttribute("href", "https://github.com/Tmalone1250");

    expect(document.querySelector("form")).toBeNull();
    expect(screen.queryByRole("button", { name: /Send Message/i })).toBeNull();
  });

  it("renders the Projects page on /projects and supports client-side navigation back home", () => {
    renderAtRoute("/projects");
    expect(screen.getByRole("heading", { name: /Snorkel AI — Project Terminus/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /KinetiFi/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Leno AI/i).length).toBeGreaterThanOrEqual(1);

    const backLink = screen.getByRole("link", { name: /Back to Home/i });
    fireEvent.click(backLink);
    expect(window.location.pathname).toBe("/");
    expect(screen.getByRole("heading", { name: /About Trevor/i })).toBeInTheDocument();
  });

  it("renders the 404 NotFound page for unknown routes", () => {
    renderAtRoute("/nonexistent-route-123");
    expect(screen.getByText("404")).toBeInTheDocument();
  });
});
