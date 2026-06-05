import BuyerSell from "@/components/buyer/common/buyer-shell";
import { apiServerGet } from "@/lib/api/server";
import Link from "next/link";
import { Image as ImageIcon } from "lucide-react";

type Product = {
  _id: string;
  title: string;
  price: number;
  slug: string;
  coverUrl: string | null;
};

type ProductRes = { ok: boolean; products: Product[] };

async function BuyerDiscoverPage() {
  const data = await apiServerGet<ProductRes>("/api/products");
  const products = data?.products ?? [];

  const wrap = "px-4 py-10 lg:px-[8vw] min-h-screen bg-slate-50";
  
  // Enterprise Card Styling
  const card =
    "rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-1 group";
  
  // Clean dark badge for "Preview"
  const chip =
    "inline-flex items-center rounded-md bg-slate-900/90 backdrop-blur-sm text-white px-2.5 py-1 text-xs font-semibold tracking-wide shadow-sm";

  // Clean typography for price
  const priceChip =
    "inline-flex items-center text-lg font-bold text-slate-900";

  // The primary enterprise button
  const primaryBtn =
    "inline-flex h-9 items-center justify-center rounded-md bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm";

  return (
    <BuyerSell>
      <main className={wrap}>
        <div className="mb-8 space-y-3">
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-slate-900 md:text-5xl">
            Marketplace
          </h1>
          <p className="max-w-2xl text-lg text-slate-600 leading-relaxed">
            Discover premium digital assets, curated for your enterprise needs.
          </p>
        </div>

        {!products.length ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">No assets available</h3>
            <p className="text-sm text-slate-500">Check back later for new digital products.</p>
          </div>
        ) : (
          <div className="@container">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => (
                <div key={p._id} className={card}>
                  <Link href={`/discover/${p.slug}`} className="block">
                    <div className="relative aspect-square bg-slate-100 overflow-hidden">
                      {p.coverUrl ? (
                        <img
                          src={p.coverUrl}
                          alt={p.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                         <div className="h-full w-full flex flex-col items-center justify-center text-slate-400 space-y-2">
                           <ImageIcon className="w-8 h-8 opacity-50" />
                           <span className="text-xs font-medium uppercase tracking-wider">No Cover</span>
                         </div>
                      )}
                      <div className="absolute left-3 top-3">
                        <span className={chip}>Preview</span>
                      </div>
                    </div>
                  </Link>

                  <div className="p-5 flex flex-col justify-between h-[140px]">
                    <Link href={`/discover/${p.slug}`} className="block">
                      <div className="line-clamp-2 text-base font-semibold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors">
                        {p.title}
                      </div>
                    </Link>
                    <div className="mt-auto flex items-center justify-between gap-3">
                      <span className={priceChip}>
                        {p.price === 0 
                          ? "Free" 
                          : new Intl.NumberFormat('en-IN', { 
                              style: 'currency', 
                              currency: 'INR',
                              maximumFractionDigits: 0 
                            }).format(p.price)
                        }
                      </span>

                      <Link href={`/discover/${p.slug}`} className={primaryBtn}>
                        Buy
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </BuyerSell>
  );
}

export default BuyerDiscoverPage;