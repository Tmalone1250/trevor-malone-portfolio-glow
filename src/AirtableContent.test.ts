import { describe, expect, it, vi } from "vitest";
import { loadPublishedContent } from "../server/airtableContent";
import { getPublishedLabsPage, getPublishedLabBySlug } from "./services/contentRepository";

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
