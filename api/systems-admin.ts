import { createPublishedContentCache, loadPublishedSystemsAdmin } from "../server/airtableContent.js";

const readContent = createPublishedContentCache(() =>
  loadPublishedSystemsAdmin(process.env.AIRTABLE_BASE_ID ?? "", process.env.AIRTABLE_READ_TOKEN ?? "")
);

export async function GET(request: Request): Promise<Response> {
  // Single canonical URL; reject arbitrary client-controlled filters and cache keys.
  if (new URL(request.url).search) return Response.json({error:"Invalid request"},{status:400,headers:{"Cache-Control":"no-store"}});
  try {
    const { data, cache } = await readContent();
    // Cache only inside the server; never cache in browsers or intermediaries.
    return Response.json(data,{headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","X-Content-Cache":cache}});
  } catch {
    console.error("Systems administration content provider unavailable");
    return Response.json({error:"Content unavailable"},{status:503,headers:{"Cache-Control":"no-store"}});
  }
}
