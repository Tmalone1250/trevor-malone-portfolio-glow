import type { LabCategory, LabExercise } from "@/content/lab";
import type { ResearchInitiative, ResearchPublication } from "@/content/research";

export interface PaginatedLabsResult {
  items: LabExercise[];
  totalCount: number;
}

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

function sanitizeUrl(val: unknown): string | undefined {
  if (typeof val !== "string") return undefined;
  const trimmed = val.trim();
  if (!trimmed || trimmed.startsWith("//")) return undefined;
  if (trimmed.startsWith("/")) return trimmed;
  try {
    const u = new URL(trimmed);
    return u.protocol === "https:" || u.protocol === "http:" ? trimmed : undefined;
  } catch {
    return undefined;
  }
}

function asStringArray(val: unknown): string[] | undefined {
  if (!Array.isArray(val)) return undefined;
  return val.filter((x): x is string => typeof x === "string");
}

function adaptLabRow(row: unknown): LabExercise {
  if (!isRecord(row)) {
    throw new Error("Invalid lab record received.");
  }
  const id = row.id;
  const slug = row.slug;
  const title = row.title;
  const summary = row.summary;
  const category = row.category;
  const difficulty = row.difficulty;
  const completionStatus = row.completion_status;
  const publicationStatus = row.publication_status;

  if (
    typeof id !== "string" ||
    typeof slug !== "string" ||
    typeof title !== "string" ||
    typeof summary !== "string" ||
    typeof category !== "string" ||
    typeof difficulty !== "string" ||
    typeof completionStatus !== "string" ||
    publicationStatus !== "published"
  ) {
    throw new Error("Malformed lab record.");
  }

  const payload = isRecord(row.payload) ? row.payload : {};

  return {
    ...(payload as Partial<LabExercise>),
    id,
    slug,
    title,
    summary,
    category: category as LabExercise["category"],
    difficulty: difficulty as LabExercise["difficulty"],
    completionStatus: completionStatus as LabExercise["completionStatus"],
    publicationStatus: "published",
    completedAt: typeof row.completed_at === "string" ? row.completed_at : undefined,
    revisedAt: typeof row.revised_at === "string" ? row.revised_at : undefined,
    version: typeof row.version === "string" ? row.version : undefined,
    initiative: typeof row.initiative === "string" ? row.initiative : undefined,
    environment: typeof row.environment === "string" ? row.environment : undefined,
    technologies: asStringArray(row.technologies),
    topologyImage: sanitizeUrl(row.topology_image),
    physicalTopologyImage: sanitizeUrl(row.physical_topology_image),
  };
}

function adaptInitiativeRow(row: unknown): ResearchInitiative {
  if (!isRecord(row)) {
    throw new Error("Invalid research initiative record.");
  }
  if (
    typeof row.id !== "string" ||
    typeof row.slug !== "string" ||
    typeof row.title !== "string" ||
    typeof row.summary !== "string" ||
    typeof row.scope !== "string" ||
    typeof row.progress_status !== "string" ||
    row.publication_status !== "published"
  ) {
    throw new Error("Malformed research initiative record.");
  }

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    objectives: asStringArray(row.objectives) ?? [],
    researchQuestions: asStringArray(row.research_questions) ?? [],
    scope: row.scope,
    status: row.progress_status as ResearchInitiative["status"],
    priority: row.priority === "initial-priority" ? "initial-priority" : undefined,
    relatedTechnologies: asStringArray(row.related_technologies) ?? [],
    relatedPublicationSlugs: [],
    relatedProjectSlugs: asStringArray(row.related_project_slugs) ?? [],
    lastUpdated: typeof row.last_updated === "string" ? row.last_updated : undefined,
  };
}

function adaptPublicationRow(row: unknown): ResearchPublication {
  if (!isRecord(row)) {
    throw new Error("Invalid research publication record.");
  }
  if (
    typeof row.id !== "string" ||
    typeof row.slug !== "string" ||
    typeof row.title !== "string" ||
    typeof row.abstract !== "string" ||
    typeof row.author !== "string" ||
    typeof row.body_markdown !== "string" ||
    row.publication_status !== "published"
  ) {
    throw new Error("Malformed research publication record.");
  }

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    abstract: row.abstract,
    publicationStatus: "published",
    author: row.author,
    publishedAt: typeof row.published_at === "string" ? row.published_at : undefined,
    revisedAt: typeof row.revised_at === "string" ? row.revised_at : undefined,
    relatedInitiativeIds: asStringArray(row.related_initiative_ids) ?? [],
    bodyMarkdown: row.body_markdown,
  };
}

interface PublicContent {
  labs: unknown[];
  initiatives: unknown[];
  publications: unknown[];
}
let pending: Promise<PublicContent> | undefined;
function getContent(): Promise<PublicContent> {
  if (!pending) {
    pending = (async () => {
      // Preserve same-origin Vercel preview authentication; Airtable credentials stay server-side.
      const res = await fetch("/api/content", { cache: "no-store", credentials: "same-origin" });
      if (!res.ok) throw new Error("Content unavailable.");
      const body: unknown = await res.json();
      if (!isRecord(body) || !Array.isArray(body.labs) || !Array.isArray(body.initiatives) || !Array.isArray(body.publications)) {
        throw new Error("Unexpected response format.");
      }
      return { labs: body.labs, initiatives: body.initiatives, publications: body.publications };
    })().finally(() => { pending = undefined; });
  }
  return pending;
}
export async function getPublishedLabsPage(params: { page: number; pageSize: number; category: "all" | LabCategory }): Promise<PaginatedLabsResult> {
  const rows = (await getContent()).labs.map(adaptLabRow);
  const filtered = params.category === "all" ? rows : rows.filter(row => row.category === params.category);
  const from = (params.page - 1) * params.pageSize;
  return { items: filtered.slice(from, from + params.pageSize), totalCount: filtered.length };
}
export async function getPublishedLabBySlug(slug: string): Promise<LabExercise | null> {
  return (await getContent()).labs.map(adaptLabRow).find(row => row.slug === slug) ?? null;
}
export async function getPublishedResearchInitiatives(): Promise<ResearchInitiative[]> {
  return (await getContent()).initiatives.map(adaptInitiativeRow);
}
export async function getPublishedResearchPublications(): Promise<ResearchPublication[]> {
  return (await getContent()).publications.map(adaptPublicationRow);
}
export async function getPublishedResearchBySlug(slug: string): Promise<{ initiative: ResearchInitiative | null; publication: ResearchPublication | null }> {
  const content = await getContent();
  return {
    initiative: content.initiatives.map(adaptInitiativeRow).find(row => row.slug === slug) ?? null,
    publication: content.publications.map(adaptPublicationRow).find(row => row.slug === slug) ?? null,
  };
}


export interface SystemsAdminDetailSection {
  title: string;
  markdown: string;
}

export interface SystemsAdminRecord {
  id: string;
  slug: string;
  title: string;
  summary: string;
  kind: "baseline" | "roadmap" | "lab";
  status: import("@/content/types").ContentStatus;
  href?: string;
  detailSections?: SystemsAdminDetailSection[];
}

export async function getPublishedSystemsAdmin(): Promise<SystemsAdminRecord[]> {
  const res = await fetch("/api/systems-admin", { cache: "no-store", credentials: "same-origin" });
  if (!res.ok) throw new Error("Systems administration content unavailable.");
  const body: unknown = await res.json();
  if (!isRecord(body) || !Array.isArray(body.records)) throw new Error("Unexpected response format.");
  return body.records.map((row: unknown) => {
    if (!isRecord(row) || row.publication_status !== "published" ||
        typeof row.id !== "string" || typeof row.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.slug) || typeof row.title !== "string" || typeof row.summary !== "string" ||
        !["baseline","roadmap","lab"].includes(String(row.kind)) ||
        !["ongoing-study","planned","active","completed","proposed"].includes(String(row.status))) {
      throw new Error("Malformed systems administration record.");
    }
    const href = sanitizeUrl(row.documentation_url);
    if ((row.documentation_url !== undefined && !href?.startsWith("https://")) ||
        (row.kind === "lab" && row.status === "completed" && !href)) throw new Error("Invalid documentation link.");
    let detailSections: SystemsAdminDetailSection[] | undefined;
    if (row.kind === "lab" && row.detail_sections !== undefined) {
      if (!Array.isArray(row.detail_sections) || row.detail_sections.length > 30) throw new Error("Invalid systems detail sections.");
      detailSections = row.detail_sections.map((section: unknown) => {
        if (!isRecord(section) || typeof section.title !== "string" || !section.title.trim() || section.title.length > 160 ||
            typeof section.markdown !== "string" || !section.markdown.trim() || section.markdown.length > 30000) throw new Error("Invalid systems detail section.");
        return {title:section.title,markdown:section.markdown};
      });
    }
    return {id:row.id, slug:row.slug, title:row.title, summary:row.summary, kind:row.kind as SystemsAdminRecord["kind"], status:row.status as SystemsAdminRecord["status"], href, detailSections};
  });
}
