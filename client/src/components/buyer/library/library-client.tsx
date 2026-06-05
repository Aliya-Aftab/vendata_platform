"use client";

import { LibraryItem } from "@/app/(buyer)/library/page";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { apiClient } from "@/lib/api/client";
import Link from "next/link";
import { useState } from "react";

type Asset = {
  _id: string;
  secureUrl: string;
  width: number;
  height: number;
  orderIndex: number;
};

type AssetRes = { ok: boolean; assets?: Asset[]; error?: string };

function formatDate(input: string | null) {
  if (!input) return "-";
  return new Date(input).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL!;

function LibraryClient({ items }: { items: LibraryItem[] }) {
  const [open, setOpen] = useState(false);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState<LibraryItem | null>(null);

  async function openItem(item: LibraryItem) {
    setActive(item);
    setAssets([]);
    setOpen(true);

    try {
      setLoading(true);
      const { data } = await apiClient.get<AssetRes>(
        `/api/library/${item.productId}/assets`
      );

      if (!data.ok) throw new Error("Failed to load assets");

      setAssets(data.assets ?? []);
    } catch (e) {
      console.error("[Vendata Library] Asset fetch error:", e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {!items.length ? (
        <div className="mx-auto flex min-h-[50vh] max-w-lg items-center px-4 py-16">
          <Card className="p-10 w-full border border-slate-200 bg-white shadow-sm text-center rounded-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">
              Your library is empty
            </h2>
            <p className="text-slate-500 mb-8">
              You have not acquired any digital assets yet.
            </p>
            <Button asChild className="w-full rounded-md h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors shadow-sm">
              <Link href="/discover">Explore Marketplace</Link>
            </Button>
          </Card>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {/* Table Header */}
          <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50 px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
            <div className="col-span-6">Asset Title</div>
            <div className="col-span-3">Acquired On</div>
            <div className="col-span-2 text-right">Price Paid</div>
            <div className="col-span-1" />
          </div>

          {/* Table Rows */}
          {items.map((libraryItem) => (
            <button
              key={libraryItem.productId}
              type="button"
              onClick={() => openItem(libraryItem)}
              className="grid w-full grid-cols-12 items-center px-6 py-4 border-b border-slate-100 text-left transition-colors hover:bg-slate-50 last:border-0"
            >
              <div className="col-span-6 min-w-0 pr-4">
                <div className="truncate font-semibold text-slate-900">{libraryItem.title}</div>
              </div>
              <div className="col-span-3 text-sm font-medium text-slate-500">
                {formatDate(libraryItem.paidAt)}
              </div>
              <div className="col-span-2 text-right text-sm font-bold text-slate-900">
                {libraryItem.price === 0 ? "Free" : `${libraryItem.currency} ${libraryItem.price}`}
              </div>
              <div className="col-span-1 flex justify-end">
                <span className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                  View
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Download Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl w-[96vw] p-0 rounded-2xl overflow-hidden border-slate-200">
          <div className="p-6 border-b border-slate-100 bg-white">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-slate-900">
                {active?.title || "Asset Contents"}
              </DialogTitle>
            </DialogHeader>
          </div>
          <div className="px-6 py-6 max-h-[70vh] overflow-y-auto bg-slate-50">
            {loading ? (
              <div className="flex justify-center items-center h-32 text-slate-500 font-medium">
                Decrypting asset files...
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {assets.map((asset) => (
                  <div
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md"
                    key={asset._id}
                  >
                    <div className="aspect-video bg-slate-100 border-b border-slate-100">
                      <img
                        src={asset.secureUrl}
                        alt="Digital Asset"
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5">
                      <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm rounded-md">
                        <a href={`${API_BASE}/api/library/assets/${asset._id}/download`}>
                          Download File
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default LibraryClient;