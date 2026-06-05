"use client";

import { Input } from "@/components/ui/input";
import { apiClient } from "@/lib/api/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

function NewProductForm({ formId }: { formId: string }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(100);
  const [loading, setLoading] = useState(false);

  async function onNewProductFormSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);

    try {
      const res = await apiClient.post("/api/creator/products", {
        title,
        price,
      });

      if (res?.data?.ok) {
        toast.success("Asset draft created successfully.");
        router.push("/dashboard/products");
        router.refresh();
      } else {
        toast.error("Failed to create asset draft.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form id={formId} onSubmit={onNewProductFormSubmit} className="w-full max-w-2xl mx-auto mt-4">
      <Card className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Asset Title</label>
            <Input
              placeholder="e.g. Premium UI Kit or Next.js Boilerplate"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
              className="h-10 rounded-md border-slate-300 bg-white shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500 transition-shadow"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Price (INR)</label>
            <Input
              placeholder="999"
              value={price}
              type="number"
              min={1}
              onChange={(e) => setPrice(Number(e.target.value))}
              disabled={loading}
              className="h-10 rounded-md border-slate-300 bg-white shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500 transition-shadow"
              required
            />
          </div>
        </div>
      </Card>
    </form>
  );
}

export default NewProductForm;