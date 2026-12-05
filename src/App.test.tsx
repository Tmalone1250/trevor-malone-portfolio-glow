import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";

function renderAtRoute(path: string) {
  window.history.pushState({}, "", path);
  return render(<App />);
}

describe("Mission 2028 Portfolio Application", () => {
  it("renders the redesigned homepage with approved headline, 4 disciplines, and featured projects", () => {
    renderAtRoute("/");
    expect(
      screen.getByRole("heading", { name: /Building Intelligent Defensive Systems\./i })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^Network Engineering$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^Defensive Cybersecurity$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^Defensive AI$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^Software Engineering$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Leno AI/i })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Snorkel AI — Project Terminus/i })
    ).toBeInTheDocument();
  });

  it("renders static professional contact links with verified email and no retired form", () => {
    renderAtRoute("/");
    const emailLinks = screen.getAllByRole("link", {
      name: /malonetrevor12@gmail\.com/i,
    });
    expect(emailLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of emailLinks) {
      expect(link).toHaveAttribute("href", "mailto:malonetrevor12@gmail.com");
    }

    const linkedinLinks = screen.getAllByRole("link", { name: /linkedin/i });
    expect(
      linkedinLinks.some(
        (l) => l.getAttribute("href") === "https://www.linkedin.com/in/trevor-malone-dev/"
      )
    ).toBe(true);

    const githubLinks = screen.getAllByRole("link", { name: /github/i });
    expect(
      githubLinks.some((l) => l.getAttribute("href") === "https://github.com/Tmalone1250")
    ).toBe(true);

    expect(document.querySelector("form")).toBeNull();
  });

  it("renders /projects with the 6 retained projects, domain filters, and no removed projects", () => {
    renderAtRoute("/projects");
    expect(screen.getByRole("heading", { name: /^Projects$/i })).toBeInTheDocument();
    for (const title of [
      "Leno AI",
      "Snorkel AI — Project Terminus",
      "KinetiFi",
      "AceMyInterview",
      "Auto-Tensor",
      "Alchemy Guild",
    ]) {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    }

    for (const removed of [
      "Aetherium RPG",
      "Auto Yield DeFi Vault",
      "LENOAI Stake Rewards dApp",
      "LENOAI Faucet dApp",
      "DeFi Lending Pool",
      "DeFi Vault dApp",
    ]) {
      expect(screen.queryByRole("heading", { name: removed })).toBeNull();
    }

    const allLinks = Array.from(document.querySelectorAll("a"));
    expect(allLinks.some((a) => a.getAttribute("href") === "#")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: /Defensive AI/i }));
    expect(screen.getByRole("heading", { name: /Leno AI/i })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /Alchemy Guild/i })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Blockchain Archive/i }));
    expect(screen.getByRole("heading", { name: /Alchemy Guild/i })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /Leno AI/i })).toBeNull();
  });

  it("renders /about, /research, /lab, /certifications, /articles, /contact, and 404 routes", () => {
    renderAtRoute("/about");
    expect(screen.getByRole("heading", { name: /About Trevor Malone/i })).toBeInTheDocument();
    expect(screen.getByText(/Securitas/i)).toBeInTheDocument();
    expect(screen.getByText(/ITRenew/i)).toBeInTheDocument();
    expect(screen.getByText(/Technical Capabilities/i)).toBeInTheDocument();

    renderAtRoute("/research");
    expect(
      screen.getByRole("heading", { name: /Defensive AI & Cybersecurity Research/i })
    ).toBeInTheDocument();

    renderAtRoute("/lab");
    expect(
      screen.getByRole("heading", { name: /Network Engineering Home Lab/i })
    ).toBeInTheDocument();

    renderAtRoute("/certifications");
    expect(
      screen.getByRole("heading", { name: /Certifications & Professional Development/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Texas Level II Security Officer Registration/i)).toBeInTheDocument();
    expect(screen.getByText(/Current Certification Preparation/i)).toBeInTheDocument();
    expect(screen.getByText(/Future Certification Objectives/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^CompTIA Network\+$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^CompTIA Security\+$/i })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /AWS Solutions Architect – Associate/i })
    ).toBeInTheDocument();

    renderAtRoute("/articles");
    expect(screen.getByRole("heading", { name: /Technical Articles/i })).toBeInTheDocument();

    renderAtRoute("/contact");
    expect(screen.getByRole("heading", { name: /Professional Contact/i })).toBeInTheDocument();

    renderAtRoute("/nonexistent-route-123");
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it("renders /projects/:slug for valid slugs and 404 for unknown project slugs", () => {
    renderAtRoute("/projects/leno-ai");
    expect(screen.getByRole("heading", { name: /^Leno AI$/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View Project/i })).toHaveAttribute(
      "href",
      "https://lenoai.dev"
    );
    expect(screen.getByRole("link", { name: /Back to Engineering Archive/i })).toHaveAttribute(
      "href",
      "/projects"
    );
    // Optional sections without verified content must not render
    expect(screen.queryByRole("heading", { name: /System Architecture/i })).toBeNull();

    renderAtRoute("/projects/unknown-slug-xyz");
    expect(screen.getByText("404")).toBeInTheDocument();
  });
});
