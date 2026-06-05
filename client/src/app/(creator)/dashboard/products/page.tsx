import { apiServerGet } from "@/lib/api/server";
import { Plus } from "lucide-react";
import Link from "next/link";

type ProductResponse = {
  ok: boolean;
  products: Array<{
    _id: string;
    title: string;
    price: number;
    currency?: string;
    visibility: string;
    stats: { assetCount: number };
  }>;
};

async function VendorAssetListPage() {
  const data = await apiServerGet<ProductResponse>("/api/creator/products");
  const products = data.products ?? [];

  return (
    <main className="flex-1 overflow-y-auto bg-slate-50 min-h-screen">
      <header className="sticky top-0 z-20 flex flex-col gap-4 border-b border-slate-200 bg-white p-4 md:px-8 md:py-6 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <h1 className="line-clamp-2 hidden text-2xl font-bold tracking-tight text-slate-900 sm:block">
            My Assets
          </h1>
          <div className="grid flex-1 grid-cols-2 gap-2 sm:flex sm:flex-none md:-my-2">
            <Link
              href={"/dashboard/products/new"}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white px-5 text-sm font-medium transition-colors shadow-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Create New Asset</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="p-4 md:p-8">
        {!products.length ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">No assets found</h3>
            <p className="text-sm text-slate-500 mb-4">You haven't created any digital assets yet.</p>
            <Link
              href={"/dashboard/products/new"}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 px-4 text-sm font-medium transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Create your first asset</span>
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
              <div
                key={p._id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:shadow-md hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <Link
                      href={`/dashboard/products/${p._id}`}
                      className="no-underline group"
                    >
                      <h3 className="line-clamp-2 text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {p.title}
                      </h3>
                    </Link>
                  </div>
                  
                  <div className="flex flex-col gap-1 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-700">
                        {p.price === 0 ? "Free" : `${p.currency || 'INR'} ${p.price}`}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span>{p.stats.assetCount} file{p.stats.assetCount !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="text-xs font-mono text-slate-400 mt-1">
                      ID: {p._id.slice(-8)}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={`/dashboard/products/${p._id}`}
                    className="inline-flex w-full h-9 items-center justify-center gap-2 rounded-md bg-slate-900 hover:bg-slate-800 text-white px-4 text-sm font-medium transition-colors shadow-sm"
                  >
                    Manage Asset
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default VendorAssetListPage;