"use client";

import {
  Candidate,
  FirecrawlScrapeRes,
  FirecrawlSearchRes,
  IngestRes,
  ProductRes,
  SearchResult,
} from "@/lib/types/product";
import { useMemo, useState } from "react";
import { PanelCard } from "./panel-card";
import { ImportModeTabs } from "./import-mode-tabs";
import { TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ResultRow } from "./result-row";
import { apiClient } from "@/lib/api/client";
import { Card } from "@/components/ui/card";
import { toast } from "sonner"; // Assuming you have Sonner based on earlier files

const MODES = ["search", "scrape"] as const;
type Mode = (typeof MODES)[number];

function isMode(v: string): v is Mode {
  return (MODES as readonly string[]).includes(v);
}

function ImportPanel({
  productId,
  onAfterIngest,
}: {
  productId: string;
  onAfterIngest: () => Promise<void>;
}) {
  const [mode, setMode] = useState<Mode>("search");
  const [loading, setLoading] = useState(false);

  // search state
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  // scrape states
  const [urlInput, setUrlInput] = useState("");
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [selectedMap, setSelectedMap] = useState<Record<string, boolean>>({});
  const [extractedDescription, setExtractedDescription] = useState("");

  const selected = useMemo(
    () => candidates.filter((c) => selectedMap[c.url]),
    [candidates, selectedMap]
  );

  async function onHandleSearch() {
    setLoading(true);
    setSearchResults([]);

    try {
      const res = await apiClient.post<FirecrawlSearchRes>(
        `/api/creator/products/${productId}/firecrawl/search`,
        {
          query,
          limit: 8,
        }
      );

      if (res?.data?.ok) {
        setSearchResults(res?.data.results ?? []);
      }
    } catch (e) {
      console.error(e);
      toast.error("Failed to perform search.");
    } finally {
      setLoading(false);
    }
  }

  async function onRunQuickImport(url: string) {
    setLoading(true);
    setSearchResults([]);
    setCandidates([]);
    setSelectedMap({});
    setExtractedDescription("");

    try {
      const res = await apiClient.post<FirecrawlScrapeRes>(
        `/api/creator/products/${productId}/firecrawl/scrape`,
        { url }
      );

      if (res?.data?.ok) {
        setCandidates(res?.data?.candidates ?? []);
        setExtractedDescription(res?.data?.extracted?.description ?? "");
        toast.success("Scrape completed successfully.");
      }
    } catch (e) {
      console.error(e);
      toast.error("Failed to scrape the provided URL.");
    } finally {
      setLoading(false);
    }
  }

  async function applyDescriptionToProduct() {
    const desc = extractedDescription.trim();
    if (!desc) return;

    setLoading(true);

    try {
      const res = await apiClient.patch<ProductRes>(
        `/api/creator/products/${productId}`,
        {
          description: desc,
        }
      );

      if (!res.data.ok) throw new Error("Failed to apply the description");
      await onAfterIngest();

      toast.success("Description applied to asset.");
    } catch (e) {
      console.error(e);
      toast.error("Failed to save description.");
    } finally {
      setLoading(false);
    }
  }

  async function ingestSelected() {
    setLoading(true);

    try {
      const response = await apiClient.post<IngestRes>(
        `/api/creator/products/${productId}/assets/ingest`,
        { selected }
      );

      if (!response.data.ok) throw new Error("Ingest failed");

      await onAfterIngest();
      toast.success(`Successfully imported ${selected.length} assets.`);
      
      // Clear selection after successful import
      setSelectedMap({});
      setCandidates([]);
    } catch (e) {
      console.error(e);
      toast.error("Failed to import selected assets.");
    } finally {
      setLoading(false);
    }
  }

  function toggle(url: string) {
    setSelectedMap((item) => ({ ...item, [url]: !item[url] }));
  }

  return (
    <div className="space-y-6">
      <PanelCard title="Import Suite (Firecrawl)" />
      <ImportModeTabs
        value={mode}
        onValueChange={(v) => {
          if (isMode(v)) setMode(v);
        }}
      >
        <TabsContent value="search" className="space-y-4 mt-4">
          <PanelCard title="Search Pages">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Example: search 4k mountain images..."
                className="h-10 sm:flex-1 rounded-md border-slate-300 bg-white shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500"
              />
              <Button
                disabled={loading || !query.trim()}
                onClick={onHandleSearch}
                className="inline-flex h-10 sm:w-40 items-center justify-center gap-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm transition-colors cursor-pointer"
              >
                {loading ? "Searching..." : "Search"}
              </Button>
            </div>

            <div className="mt-6 grid gap-3">
              {searchResults.length
                ? searchResults.map((res) => (
                    <ResultRow
                      key={res.url}
                      title={res.title}
                      description={res.description}
                      url={res.url}
                      actions={
                        <>
                          <a
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center justify-center rounded-md border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
                          >
                            View Page
                          </a>
                          <Button
                            size="sm"
                            disabled={loading}
                            onClick={() => {
                              setMode("scrape");
                              setUrlInput(res.url);
                              void onRunQuickImport(res.url);
                            }}
                            className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-slate-800 hover:bg-slate-900 text-white font-medium shadow-sm transition-colors cursor-pointer px-4"
                          >
                            Quick Import
                          </Button>
                        </>
                      }
                    />
                  ))
                : null}
            </div>
          </PanelCard>
        </TabsContent>

        <TabsContent value="scrape" className="space-y-4 mt-4">
          <PanelCard title="Quick import: Scrape one page">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                value={urlInput}
                onChange={(event) => setUrlInput(event.target.value)}
                placeholder="https://example.com/assets"
                className="h-10 sm:flex-1 rounded-md border-slate-300 bg-white shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500"
              />
              <Button
                disabled={loading || !urlInput.trim()}
                onClick={() => void onRunQuickImport(urlInput.trim())}
                className="inline-flex h-10 sm:w-40 items-center justify-center gap-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm transition-colors cursor-pointer"
              >
                {loading ? "Scraping..." : "Run Scraper"}
              </Button>
            </div>
          </PanelCard>
          
          <PanelCard
            title="AI Generated Description"
            right={
              <Button
                disabled={loading || !extractedDescription.trim()}
                onClick={() => void applyDescriptionToProduct()}
                className="inline-flex h-9 sm:w-32 items-center justify-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-sm transition-colors cursor-pointer"
              >
                Apply Details
              </Button>
            }
          >
            <div className="rounded-md border border-slate-200 bg-slate-50 p-5 shadow-inner mt-2">
              {extractedDescription.trim() ? (
                <p className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed">
                  {extractedDescription.trim()}
                </p>
              ) : (
                <p className="text-sm text-slate-500 italic text-center py-4">
                  Run a quick import scrape to extract an AI-generated description from the target page.
                </p>
              )}
            </div>
          </PanelCard>
        </TabsContent>
      </ImportModeTabs>

      {candidates.length ? (
        <Card className="rounded-xl border border-slate-200 bg-white p-5 md:p-6 shadow-sm space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-100 pb-4">
            <div>
              <div className="text-lg font-bold text-slate-900">Scraping Candidates</div>
              <div className="text-sm font-medium text-slate-500 mt-1">
                Found <span className="text-slate-800">{candidates.length}</span> images. You have selected <span className="text-blue-600 font-bold">{selected.length}</span>.
              </div>
            </div>
            <Button
              disabled={loading || selected.length === 0}
              onClick={() => void ingestSelected()}
              className="inline-flex h-10 sm:w-48 items-center justify-center gap-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm transition-colors cursor-pointer"
            >
              {loading ? "Ingesting Data..." : `Ingest Selected (${selected.length})`}
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
            {candidates.map((c) => {
              const checked = !!selectedMap[c.url];

              return (
                <label
                  key={c.url}
                  className={`group cursor-pointer overflow-hidden rounded-md border bg-white shadow-sm transition-all duration-200 ${
                    checked ? "border-blue-500 ring-2 ring-blue-500" : "border-slate-200 hover:border-slate-300 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
                    <span className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggle(c.url)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                      {checked ? <span className="text-blue-600">Selected</span> : "Select"}
                    </span>
                  </div>
                  <div className="aspect-[4/3] w-full bg-slate-100">
                    <img
                      src={c.url}
                      alt="candidate"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </label>
              );
            })}
          </div>
        </Card>
      ) : null}
    </div>
  );
}

export default ImportPanel;
