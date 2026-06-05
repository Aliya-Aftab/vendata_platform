import Firecrawl from "@mendable/firecrawl-js";

export function getFirecrawl() {
  const apiKey = process.env.FIRECRAWL_API_KEY;

  if (!apiKey) {
    console.error("[Vendata Market Intel] FATAL: FIRECRAWL_API_KEY is missing.");
    throw new Error("Market Intelligence API key is required.");
  }

  return new Firecrawl({ apiKey });
}

export async function firecrawlSearch(args: { query: string; limit: number }) {
  const apiKey = process.env.FIRECRAWL_API_KEY;

  const baseFirecrawlUri =
    process.env.FIRECRAWL_API_BASE_URL || "https://api.firecrawl.dev";
    
  if (!apiKey) {
    throw new Error("Market Intelligence API key is required.");
  }

  const response = await fetch(`${baseFirecrawlUri}/v2/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      query: args.query,
      sources: ["web"],
      limit: args.limit,
    }),
  });

  if (!response.ok) {
    console.error(`[Vendata Market Intel] Search API failed with status ${response.status}`);
    throw new Error("Market intelligence search failed to process request.");
  }

  const json: any = await response.json();
  const web = json?.data?.web ?? [];

  return web.map((r: any) => ({
    url: r.url,
    title: r.title,
    description: r.description,
  }));
}

export const PRODUCT_DESC_SCHEMA = {
  type: "object",
  properties: {
    description: { type: "string" },
  },
  required: ["description"],
};