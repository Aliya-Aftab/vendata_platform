import BuyerSell from "@/components/buyer/common/buyer-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { XCircle } from "lucide-react";

function CheckoutCancelPage() {
  return (
    <BuyerSell>
      <div className="mx-auto flex min-h-[60vh] max-w-lg items-center justify-center px-4 py-16">
        <Card className="p-8 w-full rounded-xl border border-slate-200 bg-white shadow-sm text-center flex flex-col items-center">
          <div className="mb-5 rounded-full bg-slate-50 p-3">
            <XCircle className="h-10 w-10 text-slate-400" />
          </div>
          
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Transaction Cancelled
          </h1>
          
          <p className="mt-3 text-sm text-slate-500 leading-relaxed">
            Your secure checkout process was safely aborted. No charges have been made to your account or payment method.
          </p>
          
          <div className="mt-8 w-full">
            <Button asChild className="w-full rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm h-11 transition-colors">
              <Link href="/discover">Return to Marketplace</Link>
            </Button>
          </div>
        </Card>
      </div>
    </BuyerSell>
  );
}

export default CheckoutCancelPage;