import { getSupabaseClient } from "@/lib/supabase";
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

export async function getPublishedLabsPage(params: {
  page: number;
  pageSize: number;
  category: "all" | LabCategory;
}): Promise<PaginatedLabsResult> {
  const client = getSupabaseClient();
  const from = (params.page - 1) * params.pageSize;
  const to = from + params.pageSize - 1;

  let query = client
    .from("labs")
    .select("*", { count: "exact" })
    .eq("publication_status", "published")
    .order("sort_order", { ascending: true })
    .order("id", { ascending: true })
    .range(from, to);

  if (params.category !== "all") {
    query = query.eq("category", params.category);
  }

  const { data, count, error } = await query;
  if (error) {
    throw new Error("Unable to load lab exercises.");
  }
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response format.");
  }

  const rows: unknown[] = data;
  return {
    items: rows.map(adaptLabRow),
    totalCount: typeof count === "number" ? count : rows.length,
  };
}

export async function getPublishedLabBySlug(slug: string): Promise<LabExercise | null> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from("labs")
    .select("*")
    .eq("slug", slug)
    .eq("publication_status", "published")
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load lab details.");
  }
  if (!data) {
    return null;
  }
  return adaptLabRow(data);
}

export async function getPublishedResearchInitiatives(): Promise<ResearchInitiative[]> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from("research_initiatives")
    .select("*")
    .eq("publication_status", "published")
    .order("sort_order", { ascending: true })
    .order("id", { ascending: true });

  if (error) {
    throw new Error("Unable to load research initiatives.");
  }
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response format.");
  }
  return data.map(adaptInitiativeRow);
}

export async function getPublishedResearchPublications(): Promise<ResearchPublication[]> {
  const client = getSupabaseClient();
  const { data, error } = await client
    .from("research_publications")
    .select("*")
    .eq("publication_status", "published")
    .order("published_at", { ascending: false })
    .order("id", { ascending: true });

  if (error) {
    throw new Error("Unable to load research publications.");
  }
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response format.");
  }
  return data.map(adaptPublicationRow);
}

export async function getPublishedResearchBySlug(slug: string): Promise<{
  initiative: ResearchInitiative | null;
  publication: ResearchPublication | null;
}> {
  const client = getSupabaseClient();
  const [{ data: initData, error: initErr }, { data: pubData, error: pubErr }] =
    await Promise.all([
      client
        .from("research_initiatives")
        .select("*")
        .eq("slug", slug)
        .eq("publication_status", "published")
        .maybeSingle(),
      client
        .from("research_publications")
        .select("*")
        .eq("slug", slug)
        .eq("publication_status", "published")
        .maybeSingle(),
    ]);

  if (initErr || pubErr) {
    throw new Error("Unable to load research details.");
  }

  return {
    initiative: initData ? adaptInitiativeRow(initData) : null,
    publication: pubData ? adaptPublicationRow(pubData) : null,
  };
}
