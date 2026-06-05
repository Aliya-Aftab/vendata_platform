import { apiServerGet } from "@/lib/api/server";

type Sale = {
  productTitle: string;
  buyerEmail?: string;
  buyerName?: string;
  amount: number;
  currency: "INR" | "USD";
  paidAt: string | null;
};

function formatDate(input: string | null) {
  if (!input) return "-";
  return new Date(input).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

type SalesRes = { ok: boolean; sales: Sale[]; error?: string };

async function VendorSalesPage() {
  const data = await apiServerGet<SalesRes>("/api/creator/sales");
  const sales = data.sales ?? [];

  return (
    <main className="flex-1 overflow-y-auto bg-slate-50 min-h-screen">
      <header className="sticky top-0 z-20 flex flex-col gap-4 border-b border-slate-200 bg-white p-4 md:px-8 md:py-6 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <h1 className="line-clamp-2 hidden text-2xl font-bold tracking-tight text-slate-900 sm:block">
            Transactions
          </h1>
        </div>
      </header>
      
      <section className="p-4 md:p-8">
        {sales.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">No transactions found</h3>
            <p className="text-sm text-slate-500">You haven't made any sales yet.</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {/* Table Header */}
            <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50 px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              <div className="col-span-5">Asset</div>
              <div className="col-span-3">Buyer</div>
              <div className="col-span-2 text-right">Revenue</div>
              <div className="col-span-2 text-right">Date</div>
            </div>
            
            {/* Table Rows */}
            {sales.map((saleItem, idx) => (
              <div
                key={`${saleItem.productTitle}-${idx}`}
                className="grid grid-cols-12 items-center border-b border-slate-100 px-6 py-4 transition-colors hover:bg-slate-50 last:border-0"
              >
                <div className="col-span-5 pr-4">
                  <div className="text-sm font-bold text-slate-900 truncate">
                    {saleItem.productTitle}
                  </div>
                </div>

                <div className="col-span-3 pr-4">
                  <div className="text-sm font-medium text-slate-700 truncate">
                    {saleItem.buyerName || saleItem.buyerEmail || "Anonymous"}
                  </div>
                </div>
                
                <div className="col-span-2 text-right">
                  <div className="text-sm font-bold text-slate-900">
                    {saleItem.amount === 0 ? "Free" : `${saleItem.currency || 'INR'} ${saleItem.amount}`}
                  </div>
                </div>

                <div className="col-span-2 text-right">
                  <div className="text-sm font-medium text-slate-500">
                    {formatDate(saleItem.paidAt)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default VendorSalesPage;