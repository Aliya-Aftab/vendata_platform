"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AssetsRes,
  ImageAsset,
  Product,
  ProductRes,
} from "@/lib/types/product";
import { useState, useRef } from "react";
import AssetsGrid from "./asset-grid";
import { apiClient } from "@/lib/api/client";
import { toast } from "sonner"; // Assuming you are using Sonner based on the previous file

type PatchProductBody = {
  title?: string;
  description?: string;
  price?: number;
};

function EditPanel({
  productId,
  product,
  assets,
  coverUrl,
  onProductChange,
  onAssetsChange,
  onRefresh,
}: {
  productId: string;
  product: Product;
  assets: ImageAsset[];
  coverUrl: string | null;
  onProductChange: (p: Product) => void;
  onAssetsChange: (a: ImageAsset[]) => void;
  onRefresh: () => Promise<void>;
}) {
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState<string>(product.title);
  const [description, setDescription] = useState<string>(
    (product as unknown as { description?: string }).description ?? ""
  );
  const [price, setPrice] = useState<number>(product.price);
  
  // Reference for the hidden file input
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function saveBasics() {
    setLoading(true);

    try {
      const body: PatchProductBody = {
        title,
        price,
      };

      if (typeof description === "string" && description.trim()) {
        body.description = description.trim();
      }
      const res = await apiClient.patch<ProductRes>(
        `/api/creator/products/${productId}`,
        body
      );

      if (!res.data.ok) throw new Error("Failed to update basic details");
      onProductChange(res.data.product);
      toast.success("Product details saved.");
    } catch (err) {
      console.log(err);
      toast.error("Failed to save product details.");
    } finally {
      setLoading(false);
    }
  }

  async function setCover(imageAssetId: string) {
    setLoading(true);

    try {
      const res = await apiClient.patch<ProductRes>(
        `/api/creator/products/${productId}/cover`,
        {
          imageAssetId,
        }
      );

      if (!res.data.ok) throw new Error("Failed to save cover image");

      onProductChange(res.data.product);
      toast.success("Cover image updated.");
    } catch (err) {
      console.log(err);
      toast.error("Failed to set cover image.");
    } finally {
      setLoading(false);
    }
  }

  async function publish() {
    setLoading(true);

    try {
      const res = await apiClient.patch<ProductRes>(
        `/api/creator/products/${productId}/publish`
      );

      if (!res.data.ok) throw new Error("Failed to publish");

      onProductChange(res.data.product);
      toast.success("Product is now live!");
    } catch (err) {
      console.log(err);
      toast.error("Failed to publish product.");
    } finally {
      setLoading(false);
    }
  }

  async function refreshAssetsOnly() {
    setLoading(true);
    try {
      const res = await apiClient.get<AssetsRes>(
        `/api/creator/products/${productId}/assets`
      );

      if (!res.data.ok) throw new Error("Failed to fetch assets");

      onAssetsChange(res.data.assets ?? []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  // NEW: Function to handle direct file uploads
  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      // NOTE: This endpoint needs to exist in your Express backend!
      // It should parse formData, upload to Cloudinary, and attach to this productId
      const res = await apiClient.post(
        `/api/creator/products/${productId}/assets/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.ok) {
        toast.success("File uploaded successfully!");
        await refreshAssetsOnly(); // Refresh the grid to show the new file
      } else {
        throw new Error("Upload failed on server");
      }
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Failed to upload file.");
    } finally {
      setUploading(false);
      // Reset the input so the user can upload the same file again if they deleted it
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* HEADER CARD */}
      <Card className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="text-lg font-bold text-slate-900">Asset Configuration</div>
            <div className="text-sm text-slate-500 mt-1">
              URL Slug: <span className="font-mono text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">{product?.slug}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full border ${
                product?.visibility === "draft"
                  ? "border-amber-200 bg-amber-50 text-amber-700"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
              } `}
            >
              {product?.visibility === "draft" ? "Draft Mode" : "Published"}
            </div>

            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-sm"
              disabled={loading}
              onClick={saveBasics}
            >
              {loading ? "Saving..." : "Save Changes"}
            </Button>
            
            {product.visibility === "draft" ? (
              <Button
                onClick={publish}
                className="bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-sm"
                disabled={loading}
              >
                {loading ? "Publishing..." : "Publish Asset"}
              </Button>
            ) : (
              <Button disabled={true} variant="outline" className="bg-slate-50 text-slate-400">
                Live
              </Button>
            )}

            <Button
              onClick={refreshAssetsOnly}
              variant="outline"
              className="bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-sm"
              disabled={loading}
            >
              Refresh Data
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        {/* BASICS FORM CARD */}
        <Card className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
          <div className="grid gap-5">
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-slate-700">Asset Title</label>
              <Input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Premium UI Kit"
                className="h-10 rounded-md border-slate-300 bg-white shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500 transition-shadow"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-semibold text-slate-700">Description</label>
              <Textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Describe the value of this asset..."
                className="h-32 rounded-md border-slate-300 bg-white shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500 transition-shadow resize-none"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-semibold text-slate-700">Price (INR)</label>
              <Input
                type="number"
                min={1}
                value={price}
                onChange={(event) => setPrice(Number(event.target.value))}
                placeholder="999"
                className="h-10 rounded-md border-slate-300 bg-white shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500 transition-shadow"
              />
            </div>
          </div>
        </Card>

        {/* COVER IMAGE CARD */}
        <Card className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm flex flex-col">
          <div className="text-sm font-semibold text-slate-700">Active Cover Image</div>
          <div className="mt-3 flex-1 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center">
            {coverUrl ? (
              <img
                src={coverUrl}
                alt="Cover image of the digital asset"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="p-4 text-sm text-slate-500 font-medium italic">
                No Cover selected yet.
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* NEW: MANUAL UPLOAD SECTION */}
      <Card className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Manual Upload</h3>
            <p className="text-sm text-slate-500 mt-1">Upload your digital files directly from your device.</p>
          </div>
          <div>
            {/* Hidden file input */}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              className="hidden" 
              accept="image/*,.zip,.pdf" // Adjust accepted file types as needed
            />
            <Button 
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="bg-slate-800 hover:bg-slate-900 text-white shadow-sm transition-colors"
            >
              {uploading ? "Uploading to Cloud..." : "Select File to Upload"}
            </Button>
          </div>
        </div>

        {/* EXISTING ASSETS GRID */}
        <AssetsGrid
          assets={assets}
          title="Asset Library"
          emptyText="No assets uploaded yet. Use the upload button above or switch to the Import Suite."
          actionLabel={(asset) => {
            const iscover = String(asset._id) === String(product.coverImageAssetId);
            return iscover ? "Active Cover" : "Set as Cover";
          }}
          isActionActive={(asset) =>
            String(asset._id) === String(product.coverImageAssetId)
          }
          onAction={(asset) => setCover(asset._id)}
        />
      </Card>
    </div>
  );
}

export default EditPanel;