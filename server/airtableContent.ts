// Server-only Airtable adapter. Never import this module into the browser bundle.
const TABLES = {
  systems: "Systems Administration",
  labs: "Labs",
  initiatives: "Research Initiatives",
  publications: "Research Publications",
} as const;
type Table = keyof typeof TABLES;
type Row = Record<string, unknown>;
const object = (v: unknown): v is Row => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown): v is string => typeof v === "string";
const strings = (v: unknown): v is string[] => Array.isArray(v) && v.every(text);
const required = (r: Row, keys: string[]) => {
  if (!keys.every(k => text(r[k]) && (r[k] as string).trim())) throw new Error("Invalid required content");
};
const json = (value: unknown): unknown => {
  if (!text(value)) throw new Error("Missing JSON field");
  return JSON.parse(value);
};
const array = (v: unknown): string[] => {
  const parsed = json(v);
  if (!strings(parsed)) throw new Error("Invalid text array");
  return parsed;
};
const pick = (r: Row, keys: string[]): Row => Object.fromEntries(keys.filter(k => text(r[k])).map(k => [k, r[k]]));
const common = ["id", "slug", "title", "publication_status"];
const safeLink = (v: unknown): v is string => {
  if (!text(v) || !v || Array.from(v).some(c => c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127 || c.charCodeAt(0) === 92)) return false;
  if (v.startsWith("/") && !v.startsWith("//")) return true;
  try { return ["https:", "http:"].includes(new URL(v).protocol); } catch { return false; }
};
function payload(value: unknown): Row {
  const p = json(value);
  if (!object(p)) throw new Error("Invalid lab payload");
  const result: Row = {};
  const texts = ["topologyDescription","topologyCaption","physicalTopologyCaption","securityDisclosure","addressingPlan","configurationExamples","validationMethodology"];
  const lists = ["learningObjectives","certificationObjectives","equipmentAndSoftware","implementationSteps","observedResults","troubleshootingNotes","securityConsiderations","lessonsLearned","limitations","references","relatedInitiativeIds","relatedProjectSlugs"];
  for (const k of texts) if (k in p) { if (!text(p[k])) throw new Error("Invalid lab text"); result[k] = p[k]; }
  for (const k of lists) if (k in p) { if (!strings(p[k])) throw new Error("Invalid lab list"); result[k] = p[k]; }
  const objects: Record<string, string[]> = {
    deviceInventory:["device","model","role"], vlanAddressing:["vlan","name","subnet","gateway","ports"],
    baselineMetrics:["label","value"], auditFindings:["id","finding","classification","notes"],
    roadmap:["version","title","status"], troubleshootingIncidents:["issue","symptoms","rootCause","resolution","verification"],
  };
  for (const [k, fields] of Object.entries(objects)) {
    if (!(k in p)) continue;
    const entries = p[k];
    if (!Array.isArray(entries)) throw new Error("Invalid lab details");
    result[k] = entries.map(entry => {
      if (!object(entry) || !fields.every(f => text(entry[f]))) throw new Error("Invalid lab detail");
      const output = pick(entry, fields);
      if (k === "roadmap" && !["baseline","verified","in-progress","planned"].includes(String(entry.status))) throw new Error("Invalid roadmap state");
      if (k === "troubleshootingIncidents") {
        if (!strings(entry.diagnosticCommands)) throw new Error("Invalid diagnostic commands");
        output.diagnosticCommands = entry.diagnosticCommands;
      }
      return output;
    });
  }
  if ("links" in p) {
    if (!object(p.links)) throw new Error("Invalid evidence links");
    const links = p.links;
    result.links = Object.fromEntries(["repo","readme","verification","troubleshooting","pkt","topology","audit","roadmap","security"].filter(k => safeLink(links[k])).map(k => [k, links[k]]));
  }
  return result;
}

function systemsDetailSections(value: unknown): Row[] {
  const parsed = json(value);
  if (!Array.isArray(parsed) || parsed.length > 30) throw new Error("Invalid systems detail sections");
  return parsed.map(section => {
    if (!object(section)) throw new Error("Invalid systems detail section");
    required(section, ["title","markdown"]);
    if (String(section.title).length > 160 || String(section.markdown).length > 30000) throw new Error("Oversized systems detail section");
    return pick(section, ["title","markdown"]);
  });
}

function project(table: Table, row: Row): Row {
  required(row, common);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(row.slug))) throw new Error("Invalid slug");
  const base = pick(row, common);
  if (table === "systems") {
    required(row, ["summary","kind","status"]);
    if (!["baseline","roadmap","lab"].includes(String(row.kind)) ||
        !["ongoing-study","planned","active","completed","proposed"].includes(String(row.status))) throw new Error("Invalid systems classification");
    const link = row.documentation_url;
    if (link !== undefined && (!safeLink(link) || !link.startsWith("https://"))) throw new Error("Invalid documentation URL");
    if (row.kind === "lab" && row.status === "completed" && !link) throw new Error("Missing lab evidence");
    return { ...base, ...pick(row, ["summary","kind","status","documentation_url"]), sort_order:sortOrder(row.sort_order),
      ...(row.kind === "lab" && row.detail_sections !== undefined && row.detail_sections !== "" ? { detail_sections: systemsDetailSections(row.detail_sections) } : {}) };
  }
  if (table === "labs") {
    required(row, ["summary","category","difficulty","completion_status"]);
    if (!["Network Fundamentals","Routing & Switching","Network Services","Network Security","Monitoring & Troubleshooting","Infrastructure & Automation"].includes(String(row.category)) ||
        !["Foundational","Intermediate","Advanced"].includes(String(row.difficulty)) ||
        !["planned","in-progress","completed"].includes(String(row.completion_status))) throw new Error("Invalid lab classification");
    return { ...base, ...pick(row, ["summary","category","difficulty","completion_status","completed_at","revised_at","version","initiative","environment"]),
      technologies: array(row.technologies), payload: payload(row.payload),
      ...(safeLink(row.topology_image) ? {topology_image:row.topology_image} : {}),
      ...(safeLink(row.physical_topology_image) ? {physical_topology_image:row.physical_topology_image} : {}),
      sort_order: sortOrder(row.sort_order) };
  }
  if (table === "initiatives") {
    required(row, ["summary","scope","progress_status"]);
    return { ...base, ...pick(row, ["summary","scope","progress_status","priority","last_updated"]),
      objectives:array(row.objectives), research_questions:array(row.research_questions),
      related_technologies:array(row.related_technologies), related_project_slugs:array(row.related_project_slugs),
      sort_order:sortOrder(row.sort_order) };
  }
  required(row, ["abstract","author","body_markdown"]);
  return { ...base, ...pick(row, ["abstract","author","body_markdown","published_at","revised_at","primary_initiative_id"]),
    related_initiative_ids:array(row.related_initiative_ids) };
}
function sortOrder(v: unknown): number {
  // Airtable may omit a numeric zero; preserve its semantic value.
  if (v === undefined) return 0;
  if (typeof v !== "number" || !Number.isInteger(v)) throw new Error("Invalid sort order");
  return v;
}
async function list(table: Table, baseId: string, token: string, request: typeof fetch): Promise<Row[]> {
  const output: Row[] = [];
  const seen = new Set<string>();
  let offset: string | undefined;
  do {
    const url = new URL("https://api.airtable.com/v0/" + baseId + "/" + encodeURIComponent(TABLES[table]));
    url.searchParams.set("filterByFormula", "{publication_status}='published'");
    url.searchParams.set("pageSize", "100");
    if (offset) url.searchParams.set("offset", offset);
    let response: Response;
    try {
      response = await request(url, {headers:{Authorization:"Bearer " + token}, redirect:"error", signal:AbortSignal.timeout(8000)});
    } catch {
      console.error("CMS diagnostic", {stage:"upstream transport", table});
      throw new Error("Content provider unavailable");
    }
    if (!response.ok) {
      console.error("CMS diagnostic", {stage:"upstream HTTP", table, status:response.status});
      throw new Error("Content provider unavailable");
    }
    let body: unknown;
    try { body = await response.json(); }
    catch {
      console.error("CMS diagnostic", {stage:"upstream JSON", table});
      throw new Error("Invalid content response");
    }
    if (!object(body) || !Array.isArray(body.records)) {
      console.error("CMS diagnostic", {stage:"upstream response shape", table});
      throw new Error("Invalid content response");
    }
    for (const record of body.records) {
      if (!object(record) || !object(record.fields)) throw new Error("Invalid content record");
      const row = record.fields;
      // Independently enforce publication status even if upstream filter is bypassed.
      if (row.publication_status !== "published") continue;
      try { output.push(project(table, row)); }
      catch {
        console.error("CMS diagnostic", {stage:"published record validation", table});
        throw new Error("Invalid published record");
      }
    }
    offset = text(body.offset) && body.offset ? body.offset : undefined;
    if (offset && (seen.has(offset) || seen.size >= 20)) throw new Error("Pagination limit");
    if (offset) seen.add(offset);
  } while (offset);
  for (const key of ["id","slug"]) {
    if (new Set(output.map(r => r[key])).size !== output.length) throw new Error("Duplicate content key");
  }
  return output;
}
function validateConfig(baseId: string, token: string) {
  const validBaseId = /^app[a-zA-Z0-9]{14}$/.test(baseId);
  const tokenPresent = Boolean(token.trim());
  if (!validBaseId || !tokenPresent) {
    console.error("CMS diagnostic", {stage:"configuration", validBaseId, tokenPresent});
    throw new Error("Content not configured");
  }
}

export async function loadPublishedSystemsAdmin(baseId: string, token: string, request: typeof fetch = fetch) {
  validateConfig(baseId, token);
  const records = await list("systems",baseId,token,request);
  records.sort((a,b) => Number(a.sort_order)-Number(b.sort_order) || String(a.id).localeCompare(String(b.id)));
  return {records};
}

export async function loadPublishedContent(baseId: string, token: string, request: typeof fetch = fetch) {
  validateConfig(baseId, token);
  const [labs, initiatives, candidates] = await Promise.all([
    list("labs",baseId,token,request),list("initiatives",baseId,token,request),list("publications",baseId,token,request)
  ]);
  const published = new Set(initiatives.map(i => i.id));
  const publications = candidates.filter(p => (!p.primary_initiative_id || published.has(p.primary_initiative_id)) &&
    (p.related_initiative_ids as string[]).every(id => published.has(id)));
  const byOrder = (a: Row,b: Row) => Number(a.sort_order)-Number(b.sort_order) || String(a.id).localeCompare(String(b.id));
  labs.sort(byOrder);
  initiatives.sort(byOrder);
  publications.sort((a,b) => String(b.published_at ?? "").localeCompare(String(a.published_at ?? "")) || String(a.id).localeCompare(String(b.id)));
  return {labs, initiatives, publications};
}

export const CONTENT_CACHE_TTL_MS = 3 * 60 * 60 * 1000;

// Per deployment/function instance. Cache only the fully validated, published projection.
// Never serve expired content on error; concurrent misses share the same refresh.
export function createPublishedContentCache<T>(
  load: () => Promise<T>,
  now: () => number = Date.now,
) {
  let entry: { data: T; expiresAt: number } | undefined;
  let pending: Promise<T> | undefined;
  return async () => {
    const start = now();
    if (entry && start < entry.expiresAt) return { data: entry.data, cache: "HIT" as const };
    entry = undefined;
    if (pending) return { data: await pending, cache: "COALESCED" as const };
    pending = Promise.resolve().then(load).then(data => {
      entry = { data, expiresAt: start + CONTENT_CACHE_TTL_MS };
      return data;
    }).finally(() => { pending = undefined; });
    return { data: await pending, cache: "MISS" as const };
  };
}
