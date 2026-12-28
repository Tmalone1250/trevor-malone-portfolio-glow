import { describe, it, expect, vi, beforeEach } from "vitest";
import * as contentRepo from "./services/contentRepository";
import { LAB_EXERCISES } from "./content/lab";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";
import { validateAndFilterPublished } from "./content/publishing";
import { RESEARCH_INITIATIVES } from "./content/research";
import { SafeMarkdown } from "./components/common/SafeMarkdown";
import { filterPublishedContentSource } from "../scripts/publish-filter";
import { CERTIFICATIONS } from "./content/certifications";
import { PROJECTS } from "./content/projects";

function renderAtRoute(path: string) {
  cleanup();
  window.history.pushState({}, "", path);
  return render(<App />);
}

describe("Mission 2028 Portfolio Application", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(contentRepo, "getPublishedSystemsAdmin").mockResolvedValue([
      {id:"SYS-LNX",slug:"linux-administration",title:"Linux Administration",summary:"System inventory",kind:"roadmap",status:"ongoing-study"},
      {id:"LAB-LNX-001",slug:"linux-system-inventory",detailSections:[{title:"Objective",markdown:"Verify **Ubuntu** inventory."},{title:"Verification",markdown:"| Check | Result |\n| --- | --- |\n| CPU | Verified |"}],title:"Linux System Inventory",summary:"Completed read-only inventory. VM deployment remains pending.",kind:"lab",status:"completed",href:"https://github.com/Tmalone1250/a_plus/blob/main/labs/LAB-LNX-001-Linux-System-Inventory/README.md"},
    ]);
    vi.spyOn(contentRepo, "getPublishedLabsPage").mockImplementation(async ({ page, pageSize, category }) => {
      const published = LAB_EXERCISES.filter((l) => l.publicationStatus === "published");
      const filtered = category === "all" ? published : published.filter((l) => l.category === category);
      const start = (page - 1) * pageSize;
      return { items: filtered.slice(start, start + pageSize), totalCount: filtered.length };
    });
    vi.spyOn(contentRepo, "getPublishedLabBySlug").mockImplementation(
      async (slug) => LAB_EXERCISES.find((l) => l.slug === slug && l.publicationStatus === "published") ?? null
    );
    vi.spyOn(contentRepo, "getPublishedResearchInitiatives").mockResolvedValue(RESEARCH_INITIATIVES);
    vi.spyOn(contentRepo, "getPublishedResearchPublications").mockResolvedValue([]);
    vi.spyOn(contentRepo, "getPublishedResearchBySlug").mockImplementation(async (slug) => ({
      initiative: RESEARCH_INITIATIVES.find((i) => i.slug === slug) ?? null,
      publication: null,
    }));
  });
  it("renders the redesigned homepage with approved headline, 5 disciplines, and featured projects", () => {
    renderAtRoute("/");
    expect(
      screen.getByRole("heading", { name: /Building Intelligent Defensive Systems\./i })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^Network Engineering$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^Systems Administration$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^Defensive Cybersecurity$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^Defensive AI$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^Software Engineering$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Leno AI/i })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Snorkel AI — Project Terminus/i })
    ).toBeInTheDocument();
  });

  it("renders systems administration study and accurately labels the completed first inventory lab", async () => {
    renderAtRoute("/systems-admin");
    expect(screen.getByRole("heading", { name: /^Systems Administration$/i })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: /Linux System Inventory/i })).toBeInTheDocument();
    expect(screen.getByText(/Completed read-only inventory/i)).toBeInTheDocument();
    expect(screen.getByText(/VM deployment remains pending/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /A\+ Study Repository/i })).toHaveAttribute("href", "https://github.com/Tmalone1250/a_plus");
    expect(document.title).toBe("Systems Administration — Trevor Malone");
    expect(screen.getByRole("link", {name: /View Lab Documentation/i})).toHaveAttribute("href", "/systems-admin/linux-system-inventory");
  });

  it("renders a systems lab detail from the CMS with evidence and return navigation", async () => {
    renderAtRoute("/systems-admin/linux-system-inventory");
    expect(await screen.findByRole("heading",{name:"Linux System Inventory",level:1})).toBeInTheDocument();
    expect(screen.getByRole("heading",{name:"Objective",level:2})).toBeInTheDocument();
    expect(screen.getByText("Ubuntu")).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByRole("link",{name:"Lab README"})).toHaveAttribute("href",expect.stringContaining("LAB-LNX-001"));
    expect(screen.getByRole("link",{name:/Back to Systems Administration/i})).toHaveAttribute("href","/systems-admin");
  });

  it("rejects a roadmap slug as a lab detail", async () => {
    renderAtRoute("/systems-admin/linux-administration");
    expect(await screen.findByText(/page not found/i)).toBeInTheDocument();
  });

  it("shows a lab detail API failure without a static fallback", async () => {
    vi.spyOn(contentRepo,"getPublishedSystemsAdmin").mockRejectedValue(new Error("Unavailable"));
    renderAtRoute("/systems-admin/linux-system-inventory");
    expect(await screen.findByRole("alert")).toHaveTextContent(/Unable to load lab details/i);
    expect(screen.queryByRole("heading",{name:"Linux System Inventory"})).not.toBeInTheDocument();
  });

  it("shows a systems CMS error without static lab fallback", async () => {
    vi.spyOn(contentRepo, "getPublishedSystemsAdmin").mockRejectedValue(new Error("Unavailable"));
    renderAtRoute("/systems-admin");
    expect(await screen.findByRole("alert")).toHaveTextContent(/temporarily unavailable/i);
    expect(screen.queryByRole("heading", {name: /Linux System Inventory/i})).not.toBeInTheDocument();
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
    expect(screen.getByText(/Alta Labs networking fundamentals/i)).toBeInTheDocument();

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
    const earned = CERTIFICATIONS.filter((c) => c.category === "earned-credential");
    expect(earned).toHaveLength(5);
    expect(screen.queryByText(/IBM AI Engineering Professional Certificate/i)).toBeNull();
    expect(screen.getByText(/IBM Full Stack Software Developer Certification/i)).toBeInTheDocument();
    expect(screen.getByText(/IBM AI Developer Certification/i)).toBeInTheDocument();
    expect(screen.getByText(/DeFi \(Decentralized Finance\) For Everyone/i)).toBeInTheDocument();
    expect(screen.getByText(/Web3 Solidity Developer/i)).toBeInTheDocument();
    expect(screen.getByText(/Texas Level II Security Officer Registration/i)).toBeInTheDocument();
    expect(screen.getByText(/Altitude 1000 – Alta Labs Networking Foundations/i)).toBeInTheDocument();
    expect(screen.getByText(/CompTIA Network\+ Training Course/i)).toBeInTheDocument();
    expect(screen.getByText(/Current Certification Preparation/i)).toBeInTheDocument();
    expect(screen.getByText(/Future Certification Objectives/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^CompTIA Network\+$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^CompTIA A\+$/i })).toBeInTheDocument();
    expect(CERTIFICATIONS.find((c) => c.id === "comptia-a-plus")?.category).toBe("current-preparation");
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

  it("renders all 5 planned research initiatives, initiative detail, and honest empty states", async () => {
    expect(RESEARCH_INITIATIVES).toHaveLength(5);
    renderAtRoute("/research");
    expect(await screen.findByText(/R-001 — Network Intelligence Agent/i)).toBeInTheDocument();
    expect(screen.getByText(/R-005 — Agentic Network Defense Framework/i)).toBeInTheDocument();
    expect(screen.getByText(/Initial Priority/i)).toBeInTheDocument();
    expect(screen.getByText(/No Publications Yet/i)).toBeInTheDocument();

    renderAtRoute("/research/network-intelligence-agent");
    expect(
      await screen.findByRole("heading", { name: /R-001 — Network Intelligence Agent/i })
    ).toBeInTheDocument();

    renderAtRoute("/research/unknown-initiative-xyz");
    expect(await screen.findByText("404")).toBeInTheDocument();

    renderAtRoute("/articles");
    expect(screen.getByText(/Articles in Preparation/i)).toBeInTheDocument();

    renderAtRoute("/articles/unpublished-or-unknown");
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it.each([0, 1, 6, 7, 8, 12, 13])("paginates %i research publications", async (count) => {
    const pubs = Array.from({ length: count }, (_, i) => ({
      id: `DAI-FN-${String(i + 1).padStart(3, "0")}`,
      slug: `publication-${i + 1}`,
      title: `Publication ${i + 1}`,
      abstract: "Test abstract",
      publicationStatus: "published" as const,
      author: "Test",
      publishedAt: "2026-12-27",
      relatedInitiativeIds: [],
      bodyMarkdown: "",
    }));
    vi.spyOn(contentRepo, "getPublishedResearchPublications").mockResolvedValue(pubs);
    renderAtRoute("/research");
    if (count === 0) {
      expect(await screen.findByText("No Publications Yet")).toBeInTheDocument();
    } else {
      expect(await screen.findByRole("heading", { name: `Publication ${count}`, exact: true })).toBeInTheDocument();
    }
    expect(screen.queryAllByRole("link", { name: /Read Publication/i })).toHaveLength(Math.min(count, 6));
    if (count <= 6) {
      expect(screen.queryByRole("navigation", { name: "Research publication pagination" })).not.toBeInTheDocument();
      return;
    }
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getAllByRole("link", { name: /Read Publication/i })).toHaveLength(Math.min(count - 6, 6));
    expect(screen.queryByRole("heading", { name: `Publication ${count}`, exact: true })).not.toBeInTheDocument();
    const last = Math.ceil(count / 6);
    fireEvent.click(screen.getByRole("button", { name: `Page ${last}` }));
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    expect(screen.getAllByRole("link", { name: /Read Publication/i })).toHaveLength(count - (last - 1) * 6);
    fireEvent.click(screen.getByRole("button", { name: "Page 1" }));
    expect(screen.getByRole("heading", { name: `Publication ${count}`, exact: true })).toBeInTheDocument();
  });

  it("excludes drafts, rejects duplicate slugs/invalid metadata, and blocks unsafe markdown URLs", () => {
    const filtered = validateAndFilterPublished([
      { id: "1", slug: "pub-1", title: "Published", publicationStatus: "published" },
      { id: "2", slug: "draft-1", title: "Draft", publicationStatus: "draft" },
    ]);
    expect(filtered).toHaveLength(1);
    expect(filtered[0].slug).toBe("pub-1");

    expect(() =>
      validateAndFilterPublished([
        { id: "1", slug: "dup", title: "A", publicationStatus: "published" },
        { id: "2", slug: "dup", title: "B", publicationStatus: "draft" },
      ])
    ).toThrow(/Duplicate publication slug/i);

    expect(() =>
      validateAndFilterPublished([
        { id: "", slug: "bad", title: "Bad", publicationStatus: "published" },
      ])
    ).toThrow(/Invalid publication metadata/i);

    render(
      <SafeMarkdown
        content={
          "## Heading\n\n[Bad](javascript:alert(1)) [Mixed](JaVaScRiPt:alert(1)) [ProtoRel](//evil.com) [DataBad](data:text/html,<script>alert(1)</script>) and [Good](https://example.com)\n\n<script>alert(1)</script>\n\n| ColA | ColB |\n| --- | --- |\n| Val1 | Val2 |\n\n```\nconst x = 1;\n```"
        }
      />
    );
    expect(screen.getByRole("heading", { name: "Heading" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Bad" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Mixed" })).toBeNull();
    expect(screen.queryByRole("link", { name: "ProtoRel" })).toBeNull();
    expect(screen.queryByRole("link", { name: "DataBad" })).toBeNull();
    expect(screen.getByRole("link", { name: "Good" })).toHaveAttribute(
      "href",
      "https://example.com/"
    );
    expect(document.querySelector("script")).toBeNull();
    expect(screen.getByText("Val1")).toBeInTheDocument();
  });

  it("renders /lab with 6 categories, LAB-002, and /lab/:slug detail page", async () => {
    renderAtRoute("/lab");
    expect(await screen.findByRole("heading", { name: /Alchemy Guild Corporate Campus Network/i })).toBeInTheDocument();
    for (const cat of [
      "Network Fundamentals",
      "Routing & Switching",
      "Network Services",
      "Network Security",
      "Monitoring & Troubleshooting",
      "Infrastructure & Automation",
    ]) {
      expect(screen.getByRole("button", { name: cat })).toBeInTheDocument();
    }
    const labHeadings = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(labHeadings[0]).toContain("Alchemy Guild Corporate Campus Network");
    expect(labHeadings[1]).toContain("VLAN Segmentation & Inter-VLAN Routing");
    expect(labHeadings[2]).toContain("OSPF Fundamentals & Dynamic Routing");
    expect(labHeadings[3]).toContain("Extended ACLs & Network Access Control");
    expect(labHeadings[4]).toContain("Wireless Networking & Security");
    expect(labHeadings[5]).toContain("DHCP Relay & Centralized Network Services");

    renderAtRoute("/lab/vlan-segmentation-inter-vlan-routing");
    expect(
      await screen.findByRole("heading", { name: /VLAN Segmentation & Inter-VLAN Routing/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/CORE-SW/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/192\.168\.10\.0\/24/i)).toBeInTheDocument();
    expect(screen.getByText(/Missing VLAN database entries on CORE-SW/i)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /LAB-002/i })).toHaveAttribute(
      "src",
      "/labs/002.png"
    );

    renderAtRoute("/lab/unknown-lab-xyz");
    expect(await screen.findByText("404")).toBeInTheDocument();
  });

  it("strips draft and archived entries at build time via filterPublishedContentSource", () => {
    const sampleSource = `
      export const ARTICLES = [
        { id: "a1", slug: "pub", title: "Public", publicationStatus: "published" },
        { id: "a2", slug: "dft", title: "SENTINEL_DRAFT_SECRET", publicationStatus: "draft" },
        { id: "a3", slug: "arc", title: "SENTINEL_ARCHIVED_SECRET", publicationStatus: "archived" },
      ];
    `;
    const transformed = filterPublishedContentSource(sampleSource, "/repo/src/content/articles.ts");
    expect(transformed).not.toBeNull();
    expect(transformed).toContain("Public");
    expect(transformed).not.toContain("SENTINEL_DRAFT_SECRET");
    expect(transformed).not.toContain("SENTINEL_ARCHIVED_SECRET");

    expect(() =>
      filterPublishedContentSource(
        "const secret = { id: '1', slug: 's', title: 'S', publicationStatus: 'draft' }; export const LAB_EXERCISES = [secret];",
        "/repo/src/content/lab.ts"
      )
    ).toThrow(/inline object literals/i);
  });

  it("blocks backslash protocol-relative URLs, external images, and renders h4/nested bold links/lists/escaped markdown/parens URLs/empty table cells in SafeMarkdown", () => {
    render(
      <SafeMarkdown
        content={[
          "#### Subheading Four",
          "",
          "[SlashBackslash](/\\evil.com) [DoubleBackslash](/\\\\evil.com) [EncodedBackslash](/%5cevil.com) [WinUNC](\\\\evil.com) [HttpCleartext](http://example.com) **[BoldLink](https://example.com)** [ParenLink](https://example.com/a(b)c)",
          "",
          "Escaped: \\[not-a-link\\](https://example.com)",
          "",
          "- Unordered one",
          "- Unordered two",
          "",
          "1. Ordered one",
          "2. Ordered two",
          "",
          "![ExtTracker](https://evil.example/pixel.png) ![LocalMedia](/media/portfolio_image.jpg)",
          "",
          "| Col1 | Col2 | Col3 |",
          "| --- | --- | --- |",
          "| Left | | Right |",
        ].join("\n")}
      />
    );

    expect(screen.getByRole("heading", { level: 4, name: "Subheading Four" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "SlashBackslash" })).toBeNull();
    expect(screen.queryByRole("link", { name: "DoubleBackslash" })).toBeNull();
    expect(screen.queryByRole("link", { name: "EncodedBackslash" })).toBeNull();
    expect(screen.queryByRole("link", { name: "WinUNC" })).toBeNull();
    expect(screen.queryByRole("link", { name: "HttpCleartext" })).toBeNull();
    expect(screen.queryByRole("link", { name: "not-a-link" })).toBeNull();
    expect(screen.getByRole("link", { name: "BoldLink" })).toHaveAttribute(
      "href",
      "https://example.com/"
    );
    expect(screen.getByRole("link", { name: "ParenLink" })).toHaveAttribute(
      "href",
      "https://example.com/a(b)c"
    );
    expect(screen.getByText("Unordered one")).toBeInTheDocument();
    expect(screen.getByText("Ordered two")).toBeInTheDocument();

    expect(screen.queryByRole("img", { name: "ExtTracker" })).toBeNull();
    expect(screen.getByRole("img", { name: "LocalMedia" })).toHaveAttribute(
      "src",
      "/media/portfolio_image.jpg"
    );

    const cells = screen.getAllByRole("cell");
    expect(cells).toHaveLength(3);
    expect(cells[0]).toHaveTextContent("Left");
    expect(cells[1]).toHaveTextContent("");
    expect(cells[2]).toHaveTextContent("Right");

    expect(PROJECTS).toHaveLength(6);
    expect(PROJECTS.filter((p) => p.featured)).toHaveLength(4);
  });

  it("renders exactly one h1 on every top-level page and supports skip link, aria-pressed, aria-current, and Escape mobile nav", () => {
    for (const route of [
      "/",
      "/about",
      "/projects",
      "/research",
      "/lab",
      "/systems-admin",
      "/certifications",
      "/articles",
      "/contact",
    ]) {
      renderAtRoute(route);
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(screen.getByRole("link", { name: /Skip to main content/i })).toHaveAttribute(
        "href",
        "#main-content"
      );
    }

    renderAtRoute("/projects");
    const allBtn = screen.getByRole("button", { name: /^All$/i });
    const aiBtn = screen.getByRole("button", { name: /Defensive AI/i });
    expect(allBtn).toHaveAttribute("aria-pressed", "true");
    expect(aiBtn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(aiBtn);
    expect(allBtn).toHaveAttribute("aria-pressed", "false");
    expect(aiBtn).toHaveAttribute("aria-pressed", "true");

    renderAtRoute("/contact");
    const contactNav = screen.getByRole("link", { name: /^Contact$/i });
    expect(contactNav).toHaveAttribute("aria-current", "page");

    const toggle = screen.getByRole("button", { name: /Open navigation menu/i });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
  it("renders /lab/alchemy-guild-corporate-campus-network with topology images, audit, and roadmap", async () => {
    renderAtRoute("/lab/alchemy-guild-corporate-campus-network");
    expect(
      await screen.findByRole("heading", { name: /Alchemy Guild Corporate Campus Network/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/In Development/i)).toBeInTheDocument();
    expect(screen.getAllByText(/v0\.1\.0/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/CAN-001/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/CAN-012/i)).toBeInTheDocument();
    expect(screen.getByText(/Validated campus simulation/i)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /LAB-001.*network topology diagram/i })).toHaveAttribute(
      "src",
      "/media/lab-001-logical-topology.png"
    );
    expect(screen.getByRole("img", { name: /LAB-001.*physical campus topology diagram/i })).toHaveAttribute(
      "src",
      "/media/lab-001-physical-topology.png"
    );
  });
  it("renders all supported engineering roadmap statuses", async () => {
    const lab = LAB_EXERCISES.find((entry) => entry.id === "LAB-001")!;
    vi.mocked(contentRepo.getPublishedLabBySlug).mockResolvedValue({
      ...lab,
      roadmap: [
        { version: "v0.1.0", title: "Historical baseline", status: "baseline" },
        { version: "v0.2.0", title: "Main HQ checkpoint", status: "verified" },
        { version: "v0.3.0", title: "Campus backbone", status: "verified" },
        { version: "v0.4.0", title: "Access networks", status: "in-progress" },
        { version: "v0.5.0", title: "Services", status: "planned" },
      ],
    });
    renderAtRoute("/lab/alchemy-guild-corporate-campus-network");
    expect(await screen.findByText("Established Baseline")).toBeInTheDocument();
    expect(screen.getAllByText("Verified Checkpoint")).toHaveLength(2);
    expect(screen.getByText("In Progress")).toBeInTheDocument();
    expect(screen.getByText("Planned")).toBeInTheDocument();
  });
  it("renders /lab/ospf-fundamentals-dynamic-routing with OSPF results, findings, and topology", async () => {
    renderAtRoute("/lab/ospf-fundamentals-dynamic-routing");
    expect(
      await screen.findByRole("heading", { name: /OSPF Fundamentals & Dynamic Routing/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/1\.1\.1\.1/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/2\.2\.2\.2/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/10\.0\.0\.0\/30/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/OSPF-001/i)).toBeInTheDocument();
    expect(screen.getByText(/OSPF-002/i)).toBeInTheDocument();
    expect(screen.getByText(/OSPF-003/i)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /LAB-003.*network topology diagram/i })).toHaveAttribute(
      "src",
      "/media/lab-003-topology.png"
    );
  });
  it("renders /lab/extended-acls-network-access-control with ACL results, ACL-001, and topology", async () => {
    renderAtRoute("/lab/extended-acls-network-access-control");
    expect(
      await screen.findByRole("heading", { name: /Extended ACLs & Network Access Control/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/20\/20/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/25 cumulative matches/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/ACL-001/i)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /LAB-004.*network topology diagram/i })).toHaveAttribute(
      "src",
      "/media/lab-004-topology.png"
    );
    expect(screen.getByRole("link", { name: /Packet Tracer \(\.pkt\)/i })).toHaveAttribute(
      "href",
      "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-004-Extended-ACLs/packet-tracer/LAB-004-Extended_ALCs_and_NACs.pkt"
    );
  });
  it("renders /lab/wireless-networking-and-security with WLAN findings, ACL 110, and topology", async () => {
    renderAtRoute("/lab/wireless-networking-and-security");
    expect(
      await screen.findByRole("heading", { name: /Wireless Networking & Security/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/AG-Corporate/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/AG-Guest/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/192\.168\.10\.50/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/WLAN-001/i)).toBeInTheDocument();
    expect(screen.getByText(/WLAN-002/i)).toBeInTheDocument();
    expect(screen.getByText(/WLAN-003/i)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /LAB-005.*network topology diagram/i })).toHaveAttribute(
      "src",
      "/media/lab-005-topology.png"
    );
    expect(screen.getByRole("link", { name: /Packet Tracer \(\.pkt\)/i })).toHaveAttribute(
      "href",
      "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-005-Wireless-Networking/packet-tracer/LAB-005_Wireless_Networking_and_Security.pkt"
    );
  });
  it("renders /lab/dhcp-relay-centralized-network-services with relay, DNS, and topology", async () => {
    renderAtRoute("/lab/dhcp-relay-centralized-network-services");
    expect(
      await screen.findByRole("heading", { name: /DHCP Relay & Centralized Network Services/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/192\.168\.30\.250/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/infra\.ag\.lan/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/2\/2 successful/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole("img", { name: /LAB-006.*network topology diagram/i })).toHaveAttribute(
      "src",
      "/media/lab-006-topology.png"
    );
    expect(screen.getByRole("link", { name: /Packet Tracer \(\.pkt\)/i })).toHaveAttribute(
      "href",
      "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-006_DHCP_Relay_and_Centralized_Network_Services/packet-tracer/LAB-006_DHCP_Relay_and_Centralized_Network_Services.pkt"
    );
  });
  it("shows sanitized error on database failure without falling back to static content", async () => {
    vi.spyOn(contentRepo, "getPublishedLabsPage").mockRejectedValueOnce(new Error("DB down"));
    renderAtRoute("/lab");
    expect(await screen.findByText(/Unable to load lab documentation right now/i)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /Alchemy Guild Corporate Campus Network/i })).toBeNull();
  });
});
