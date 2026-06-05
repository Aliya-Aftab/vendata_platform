import NewProductForm from "@/components/creator/dashboard/products/new-product-form";
import { XSquare } from "lucide-react";
import Link from "next/link";

function CreatorAddNewProductPage() {
  const formId = "new-product-form";

  return (
    <main className="flex-1 overflow-y-auto bg-slate-50 min-h-screen">
      <header className="sticky top-0 z-20 flex flex-col gap-4 border-b border-slate-200 bg-white p-4 md:px-8 md:py-6 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <h1 className="line-clamp-2 hidden text-2xl font-bold tracking-tight text-slate-900 sm:block">
            Create New Asset
          </h1>
          <div className="grid flex-1 grid-cols-2 gap-2 sm:flex sm:flex-none md:-my-2">
            <Link
              href={"/dashboard/products"}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
            >
              <XSquare className="h-4 w-4" />
              <span>Cancel</span>
            </Link>

            <button
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-blue-600 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
              type="submit"
              form={formId}
            >
              Save Draft
            </button>
          </div>
        </div>
      </header>
      <div className="p-4 md:p-8">
        <NewProductForm formId={formId} />
      </div>
    </main>
  );
}

export default CreatorAddNewProductPage;