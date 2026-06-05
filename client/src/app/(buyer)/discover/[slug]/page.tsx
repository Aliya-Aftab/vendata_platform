import BuyerSell from "@/components/buyer/common/buyer-shell";
import BuyNewButton from "@/components/buyer/discover/buy-new-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { apiServerGet } from "@/lib/api/server";
import { getMe } from "@/lib/auth/getMe";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LibraryRes } from "../../library/page";
import { Image as ImageIcon, ArrowLeft, ShieldCheck } from "lucide-react";

type ProductDetailRes = {
  ok: boolean;
  product?: {
    _id: string;
    creatorId: string;
    title: string;
    description: string;
    price: number;
    currency: "INR";
    slug: string;
    coverUrl: string | null;
  };
  error?: string;
};

function formatDate(input: string | null) {
  if (!input) return "-";
  return new Date(input).toLocaleDateString();
}

export default async function DiscoverDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const me = await getMe();

  const data = await apiServerGet<ProductDetailRes>(`/api/products/${slug}`);

  const getLibraryResponse = await apiServerGet<LibraryRes>("/api/library");
  const libraryItems = getLibraryResponse.items ?? [];

  if (!data.ok || !data.product) redirect("/discover");

  const productInfo = data.product;
  const coverUrl = productInfo.coverUrl;

  const isOwner = me.ok && me.user && me.user.id === productInfo.creatorId;

  return (
    <BuyerSell>
      <main className="min-h-screen bg-slate-50 px-4 py-10 lg:px-[8vw]">
        
        {/* Back Link */}
        <Link 
          href="/discover" 
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Back to Marketplace
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT SIDE: Controlled Cover Image */}
          <div className="lg:col-span-7 xl:col-span-8 w-full">
            <div className="w-full max-w-[640px] aspect-[4/3] rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm flex items-center justify-center">
              {coverUrl ? (
                <img
                  src={coverUrl}
                  alt={productInfo.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-400 space-y-2">
                  <ImageIcon className="w-12 h-12 opacity-40" />
                  <span className="text-sm font-medium uppercase tracking-wider">No Cover Provided</span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SIDE: Enterprise Details Panel */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col space-y-6 lg:sticky lg:top-24">
            
            <div className="space-y-3">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                {productInfo.title}
              </h1>
              {productInfo.description && (
                <p className="text-slate-600 text-base leading-relaxed">
                  {productInfo.description}
                </p>
              )}
            </div>

            {/* Unified Pricing & Action Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <div className="space-y-1">
                <span className="text-xs uppercase font-semibold text-slate-500 tracking-wider">
                  Price
                </span>
                <div className="text-3xl font-black text-slate-900 tracking-tight">
                  {productInfo.price === 0 
                    ? "Free" 
                    : new Intl.NumberFormat('en-IN', { 
                        style: 'currency', 
                        currency: productInfo.currency || 'INR',
                        maximumFractionDigits: 0 
                      }).format(productInfo.price)
                  }
                </div>
              </div>

              {/* Dynamic Action Buttons */}
              <div className="pt-2">
                {!me.ok ? (
                  <Button asChild className="w-full h-12 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium">
                    <Link href="/login">Login To Purchase</Link>
                  </Button>
                ) : isOwner ? (
                  <div className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-sm font-medium text-center shadow-inner">
                    You cannot purchase your own product
                  </div>
                ) : libraryItems.filter((item) => item.productId === productInfo._id).length ? (
                  <div className="w-full px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium text-center flex flex-col items-center justify-center gap-1">
                    <span>Already Purchased</span>
                    <span className="text-xs text-emerald-600/70">
                      Acquired on {formatDate(libraryItems.find((item) => item.productId === productInfo._id)?.paidAt || null)}
                    </span>
                  </div>
                ) : (
                  <div className="w-full">
                    <BuyNewButton productId={productInfo._id} />
                  </div>
                )}
              </div>

             
            </div>

          </div>
        </div>
      </main>
    </BuyerSell>
  );
}