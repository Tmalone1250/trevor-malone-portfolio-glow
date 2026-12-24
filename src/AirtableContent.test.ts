import { describe, expect, it, vi } from "vitest";
import { CONTENT_CACHE_TTL_MS, createPublishedContentCache, loadPublishedContent, loadPublishedSystemsAdmin } from "../server/airtableContent";
import { getPublishedLabsPage, getPublishedLabBySlug, getPublishedSystemsAdmin } from "./services/contentRepository";

const base = "app12345678901234";
const lab = {id:"LAB-1",slug:"lab-one",title:"Lab one",summary:"Summary",category:"Network Security",difficulty:"Intermediate",completion_status:"completed",publication_status:"published",technologies:"[]",payload:JSON.stringify({links:{repo:"https://github.com/example/repo",pkt:"javascript:alert(1)"},unapprovedField:"SECRET"}),sort_order:1};
const initiative = {id:"R-1",slug:"research-one",title:"Research one",summary:"Summary",scope:"Lab",progress_status:"planned",publication_status:"published",objectives:"[]",research_questions:"[]",related_technologies:"[]",related_project_slugs:"[]"};
const pub = {id:"P-1",slug:"paper-one",title:"Paper",abstract:"Abstract",author:"Author",body_markdown:"Body",publication_status:"published",primary_initiative_id:"R-1",related_initiative_ids:'["R-1"]'};
const response = (records: object[]) => Response.json({records:records.map(fields=>({fields}))});
function fakeFetch(labs:object[],initiatives:object[],publications:object[]) {
  return vi.fn(async (input: URL | RequestInfo) => {
    const url = new URL(String(input));
    expect(url.origin).toBe("https://api.airtable.com");
    expect(url.searchParams.get("filterByFormula")).toBe("{publication_status}='published'");
    const name=decodeURIComponent(url.pathname.split("/").pop()!);
    return response(name==="Labs"?labs:name==="Research Initiatives"?initiatives:publications);
  }) as unknown as typeof fetch;
}
describe("Airtable server content boundary",()=>{
  it("returns only published records and safe payload fields, excludes unpublished relationships",async()=>{
    const data=await loadPublishedContent(base,"fixture",fakeFetch(
      [lab,{...lab,id:"D",slug:"draft",publication_status:"draft"},{...lab,id:"A",slug:"archived",publication_status:"archived"}],
      [initiative,{...initiative,id:"R-2",slug:"hidden",publication_status:"draft"},{...initiative,id:"R-3",slug:"retired",publication_status:"archived"}],
      [pub,{...pub,id:"P-2",slug:"hidden-primary",primary_initiative_id:"R-2"},
        {...pub,id:"P-3",slug:"hidden-related",related_initiative_ids:'["R-3"]'},
        {...pub,id:"P-4",slug:"missing-parent",primary_initiative_id:"R-99"},
        {...pub,id:"P-5",slug:"draft-paper",publication_status:"draft"}]
    ));
    expect(data.labs.map(r=>r.id)).toEqual(["LAB-1"]);
    expect(data.initiatives.map(r=>r.id)).toEqual(["R-1"]);
    expect(data.publications.map(r=>r.id)).toEqual(["P-1"]);
    expect(data.labs[0].payload).toEqual({links:{repo:"https://github.com/example/repo"}});
  });
  it("preserves all supported roadmap states and rejects unknown states",async()=>{
    const roadmap = ["baseline","verified","in-progress","planned"].map((status,index)=>({
      version: `v0.${index+1}.0`, title: `Milestone ${index+1}`,status
    }));
    const data = await loadPublishedContent(base,"fixture",fakeFetch(
      [{...lab,payload:JSON.stringify({roadmap})}],[],[]
    ));
    expect(data.labs[0].payload).toEqual({roadmap});
    await expect(loadPublishedContent(base,"fixture",fakeFetch(
      [{...lab,payload:JSON.stringify({roadmap:[{...roadmap[0],status:"unknown"}]})}],[],[]
    ))).rejects.toThrow("Invalid published record");
  });
  it("rejects malformed JSON and duplicate stable identifiers",async()=>{
    await expect(loadPublishedContent(base,"fixture",fakeFetch([{...lab,payload:"broken"}],[],[]))).rejects.toThrow();
    await expect(loadPublishedContent(base,"fixture",fakeFetch([lab,{...lab,slug:"duplicate"}],[],[]))).rejects.toThrow();
  });
  it("fails closed on backend failures",async()=>{
    await expect(loadPublishedContent(base,"fixture",vi.fn(async()=>new Response("",{status:429})) as unknown as typeof fetch)).rejects.toThrow();
    await expect(loadPublishedContent(base,"",fakeFetch([],[],[]))).rejects.toThrow();
  });
});
describe("Airtable frontend repository",()=>{
  it("paginates published results and returns null for missing slug",async()=>{
    const fetchSpy=vi.spyOn(globalThis,"fetch").mockImplementation(async()=>Response.json({labs:[{...lab,technologies:[],payload:{}},{...lab,id:"LAB-2",slug:"lab-two",technologies:[],payload:{}}],initiatives:[],publications:[]}));
    try {
      const page=await getPublishedLabsPage({page:2,pageSize:1,category:"all"});
      expect(fetchSpy).toHaveBeenCalledWith("/api/content", { cache: "no-store", credentials: "same-origin" });
      expect(page.totalCount).toBe(2);
      expect(page.items[0].id).toBe("LAB-2");
      expect(await getPublishedLabBySlug("unknown")).toBeNull();
    } finally { fetchSpy.mockRestore(); }
  });
  it("does not fall back to static content when API fails",async()=>{
    const fetchSpy=vi.spyOn(globalThis,"fetch").mockResolvedValue(new Response("",{status:503}));
    try { await expect(getPublishedLabBySlug("lab-one")).rejects.toThrow(); } finally { fetchSpy.mockRestore(); }
  });
});

describe("Published content cache", () => {
  it("coalesces concurrent requests and expires at the hard TTL, rechecking publication and relationships", async () => {
    let clock = 0;
    let archived = false;
    const load = vi.fn(() => loadPublishedContent(base,"fixture",fakeFetch(
      [{...lab,publication_status: archived ? "archived" : "published"}],
      [{...initiative,publication_status: archived ? "archived" : "published"}],
      [pub]
    )));
    const read = createPublishedContentCache(load, () => clock);
    const [initial, simultaneous] = await Promise.all([read(), read()]);
    expect(initial.cache).toBe("MISS");
    expect(simultaneous.cache).toBe("COALESCED");
    expect(initial.data.labs).toHaveLength(1);
    expect(initial.data.publications).toHaveLength(1);
    expect(load).toHaveBeenCalledTimes(1);
    archived = true;
    clock = CONTENT_CACHE_TTL_MS - 1;
    expect((await read()).cache).toBe("HIT");
    expect(load).toHaveBeenCalledTimes(1);
    clock += 1;
    const refreshed = await read();
    expect(refreshed.cache).toBe("MISS");
    expect(refreshed.data).toEqual({labs:[],initiatives:[],publications:[]});
    expect(load).toHaveBeenCalledTimes(2);
  });
  it("never returns expired data after failed refresh and allows recovery", async () => {
    let clock = 0;
    let fail = false;
    const load = vi.fn(() => fail ? Promise.reject(new Error("unavailable")) :
      loadPublishedContent(base,"fixture",fakeFetch([lab],[initiative],[pub])));
    const read = createPublishedContentCache(load, () => clock);
    await read();
    clock = CONTENT_CACHE_TTL_MS;
    fail = true;
    await expect(read()).rejects.toThrow("unavailable");
    await expect(read()).rejects.toThrow("unavailable");
    fail = false;
    expect((await read()).cache).toBe("MISS");
    expect(load).toHaveBeenCalledTimes(4);
  });
});


describe("Systems administration Airtable boundary", () => {
  const row = { id:"LAB-LNX-001",slug:"linux-inventory",title:"Linux Inventory",summary:"Verified lab",kind:"lab",status:"completed",publication_status:"published",documentation_url:"https://github.com/example/repo",sort_order:2,private_notes:"never return" };
  const request = (...rows: object[]) => vi.fn(async (input: URL | RequestInfo) => {
    const url = new URL(String(input));
    expect(decodeURIComponent(url.pathname.split("/").pop()!)).toBe("Systems Administration");
    expect(url.searchParams.get("filterByFormula")).toBe("{publication_status}='published'");
    return response(rows);
  }) as unknown as typeof fetch;
  it("projects and sorts only published rows with no extra provider calls", async () => {
    const mock = request(row,{...row,id:"SYS-LNX",slug:"linux",kind:"roadmap",status:"ongoing-study",sort_order:1},{...row,id:"draft",publication_status:"draft"});
    const data = await loadPublishedSystemsAdmin(base,"fixture",mock);
    expect(mock).toHaveBeenCalledTimes(1);
    expect(data.records.map(r=>r.id)).toEqual(["SYS-LNX","LAB-LNX-001"]);
    expect(data.records[1]).not.toHaveProperty("private_notes");
  });
  it("projects only public lab detail sections, ignoring unrelated fields and non-lab details", async () => {
    const sections = JSON.stringify([{title:"Objective",markdown:"Verified **inventory**",private_notes:"SECRET"}]);
    const data = await loadPublishedSystemsAdmin(base,"fixture",request(
      {...row,detail_sections:sections},
      {...row,id:"SYS-LNX",slug:"linux",kind:"roadmap",detail_sections:sections},
      {...row,id:"DRAFT",slug:"draft",publication_status:"draft",detail_sections:sections}
    ));
    expect(data.records.find(r=>r.id===row.id)?.detail_sections).toEqual([{title:"Objective",markdown:"Verified **inventory**"}]);
    expect(data.records.find(r=>r.id==="SYS-LNX")).not.toHaveProperty("detail_sections");
    expect(data.records.find(r=>r.id==="DRAFT")).toBeUndefined();
    await expect(loadPublishedSystemsAdmin(base,"fixture",request({...row,detail_sections:"invalid"}))).rejects.toThrow();
  });
  it("rejects completed labs without evidence, unsafe links and duplicate identifiers", async () => {
    for (const rows of [[{...row,documentation_url:undefined}], [{...row,documentation_url:"javascript:alert(1)"}], [row,row]]) {
      await expect(loadPublishedSystemsAdmin(base,"fixture",request(...rows))).rejects.toThrow();
    }
  });
  it("reads the dedicated API and fails without a static fallback", async () => {
    const spy = vi.spyOn(globalThis,"fetch").mockResolvedValue(Response.json({records:[{...row,detail_sections:[{title:"Objective",markdown:"Verified inventory"}]}]}));
    try {
      const [record] = await getPublishedSystemsAdmin();
      expect(record.id).toBe(row.id);
      expect(record.slug).toBe(row.slug);
      expect(record.detailSections).toEqual([{title:"Objective",markdown:"Verified inventory"}]);
      expect(spy).toHaveBeenCalledWith("/api/systems-admin",{cache:"no-store",credentials:"same-origin"});
      spy.mockResolvedValue(new Response("",{status:503}));
      await expect(getPublishedSystemsAdmin()).rejects.toThrow();
    } finally { spy.mockRestore(); }
  });
});
