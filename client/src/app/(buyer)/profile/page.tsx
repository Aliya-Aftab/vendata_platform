import BuyerSell from "@/components/buyer/common/buyer-shell";
import { getMe } from "@/lib/auth/getMe";
import { User, Mail, Shield, DownloadCloud, LayoutDashboard, Settings, ArrowRight } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const session = await getMe();

  if (!session?.ok) {
    redirect("/login");
  }

  // Ensure we always have a valid string fallback
const userName = session?.user?.name || "Active User";
const userEmail = session?.user?.email || "user@example.com";
  return (
    <BuyerSell>
      <main className="min-h-[calc(100vh-4rem)] bg-slate-50 py-12 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-8">
          
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Account Overview</h1>
            <p className="text-slate-500 mt-2 text-lg">Manage your personal settings and marketplace preferences.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Identity & Security Settings */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <div className="flex flex-col items-center text-center">
                  <div className="h-24 w-24 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mb-4">
                    <User className="h-10 w-10 text-blue-600" />
                  </div>
                  
                  <h2 className="text-xl font-bold text-slate-900 capitalize">{userName}</h2>
                  <p className="text-slate-500 flex items-center justify-center mt-1 text-sm">
                    <Mail className="h-4 w-4 mr-1.5" />
                    {userEmail}
                  </p>
                  
                  <div className="w-full mt-6 pt-6 border-t border-slate-100">
                    <div className="flex items-center justify-center text-emerald-600 bg-emerald-50 rounded-full py-1.5 px-3 text-sm font-medium">
                      <Shield className="h-4 w-4 mr-2" />
                      JWT Secured
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Marketplace Actions */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Account Details Display  */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center text-slate-900 font-semibold mb-6">
                  <Settings className="h-5 w-5 mr-2 text-slate-500" />
                  General Information
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Full Name</label>
                    <div className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-600 cursor-not-allowed font-medium flex items-center h-[42px]">
                      {userName}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                    <div className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-600 cursor-not-allowed font-medium flex items-center h-[42px]">
                      {userEmail}
                    </div>
                  </div>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  
                </div>
              </div>

              {/* Vendor Portal Shortcut */}
              <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-blue-100 text-blue-600 mb-4">
                      <LayoutDashboard className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">Vendor Console</h3>
                    <p className="text-slate-600 mt-2 max-w-sm">
                      Upload new digital assets, manage your existing product listings, and track your revenue.
                    </p>
                  </div>
                  <Link 
                    href="/dashboard/products"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors shrink-0 shadow-sm"
                  >
                    Manage Store <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Buyer Library Shortcut */}
              <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 mb-4">
                      <DownloadCloud className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">My Asset Library</h3>
                    <p className="text-slate-600 mt-2 max-w-sm">
                      Access all your purchased digital products. Download files and view transaction receipts.
                    </p>
                  </div>
                  <Link 
                    href="/library"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors shrink-0 shadow-sm"
                  >
                    View Purchases <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </main>
    </BuyerSell>
  );
}