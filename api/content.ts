import { loadPublishedContent } from "../server/airtableContent.js";

export async function GET(request: Request): Promise<Response> {
  // Single canonical URL; reject arbitrary client-controlled filters and cache keys.
  if (new URL(request.url).search) return Response.json({error:"Invalid request"},{status:400,headers:{"Cache-Control":"no-store"}});
  try {
    const data = await loadPublishedContent(process.env.AIRTABLE_BASE_ID ?? "", process.env.AIRTABLE_READ_TOKEN ?? "");
    // No persistent caching until a revocation/usage policy is approved.
    return Response.json(data,{headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
  } catch {
    console.error("Portfolio content provider unavailable");
    return Response.json({error:"Content unavailable"},{status:503,headers:{"Cache-Control":"no-store"}});
  }
}
