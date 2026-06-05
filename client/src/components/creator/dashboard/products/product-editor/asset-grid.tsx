"use client";

import { Button } from "@/components/ui/button";
import { ImageAsset } from "@/lib/types/product";

export default function AssetsGrid({
  assets,
  title,
  actionLabel,
  isActionActive,
  onAction,
  emptyText,
}: {
  assets: ImageAsset[];
  title: string;
  actionLabel?: (asset: ImageAsset) => string;
  isActionActive: (asset: ImageAsset) => Boolean;
  onAction: (asset: ImageAsset) => void;
  emptyText: string;
}) {
  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-base font-semibold text-slate-900">{title}</div>
          <div className="text-xs font-medium text-slate-500 mt-1">
            {assets.length} Total Assets
          </div>
        </div>
      </div>

      {assets.length === 0 ? (
        <p className="text-sm text-slate-500 italic bg-slate-50 p-6 rounded-md border border-slate-200 border-dashed text-center">
          {emptyText}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {assets.map((asset) => {
            const url = asset.cloudinary?.secureUrl;
            const active = isActionActive?.(asset) ?? false;

            return (
              <div
                key={asset._id}
                className={`group relative overflow-hidden rounded-md border bg-white shadow-sm transition-all duration-200 ${
                  active
                    ? "border-blue-500 ring-2 ring-blue-500"
                    : "border-slate-200 hover:border-slate-300 hover:shadow-md"
                }`}
              >
                <div className="aspect-[4/3] w-full bg-slate-100">
                  {url ? (
                    <img
                      src={url}
                      alt="asset"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : null}
                </div>
                
                {/* Upgraded Cover Badge */}
                {active ? (
                  <div className="absolute left-2 top-2 rounded bg-blue-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                    Cover
                  </div>
                ) : null}

                {actionLabel && onAction ? (
                  <div className="pointer-events-none absolute inset-x-2 bottom-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button
                      className={`pointer-events-auto w-full shadow-sm font-medium transition-colors ${
                        active
                          ? "bg-slate-800 text-white hover:bg-slate-900"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                      onClick={() => onAction(asset)}
                      size="sm"
                    >
                      {active ? "Active Cover" : actionLabel(asset)}
                    </Button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}