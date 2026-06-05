import ProductEditor from "@/components/creator/dashboard/products/product-editor/product-editor";
import { apiServerGet } from "@/lib/api/server";
import { AssetsRes, ProductRes } from "@/lib/types/product";
import Link from "next/link";
import { redirect } from "next/navigation";

async function ProductEditorPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  const [productResponse, assetResponse] = await Promise.all([
    apiServerGet<ProductRes>(`/api/creator/products/${productId}`),
    apiServerGet<AssetsRes>(`/api/creator/products/${productId}/assets`),
  ]);

  if (!productResponse.ok) {
    redirect("/dashboard/products");
  }

  return (
    <main className="flex-1 overflow-y-auto bg-slate-50">
      <header className="sticky top-0 z-20 flex flex-col gap-4 border-b border-slate-200 bg-white p-4 md:p-8 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <h1 className="line-clamp-2 hidden text-2xl font-bold tracking-tight text-slate-900 sm:block">
            Asset Details
          </h1>
          <div className="grid flex-1 grid-cols-2 gap-2 sm:flex sm:flex-none md:-my-2">
            <Link
              href={"/dashboard/products"}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-4 text-sm font-medium transition-colors shadow-sm"
            >
              <span>Back to Assets</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="p-4 md:p-8">
        <ProductEditor
          productId={productId}
          initialProduct={productResponse.product}
          initialAssets={assetResponse.ok ? assetResponse.assets : []}
        />
      </section>
    </main>
  );
}

export default ProductEditorPage;