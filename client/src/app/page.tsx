import BuyerSell from "@/components/buyer/common/buyer-shell";
import { Button } from "@/components/ui/button";
import { CreditCard, DownloadCloud, LayoutDashboard, ArrowRight, Package, Sparkles, ShieldCheck, Library } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <BuyerSell>
      <main className="flex flex-col w-full bg-white">
        {/* 1. HERO section */}
        <section className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
          <div className="relative z-10 max-w-4xl text-center flex flex-col items-center -mt-16">
            <h1 className="leading-tight tracking-tighter text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 mb-6">
              Distribute digital assets <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                with zero friction.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mb-10">
              Vendata is the easiest way for creators to sell digital products. Upload your files, process payments securely, and deliver your work instantly to buyers.
            </p>
            
            <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                className="bg-blue-600 hover:bg-blue-700 text-white h-14 px-8 text-lg font-medium rounded-full shadow-lg shadow-blue-600/20 transition-all hover:shadow-blue-600/40 hover:-translate-y-0.5 w-full sm:w-auto"
              >
                <Link href="/dashboard/products">
                  Start Selling <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
               <Button
                asChild
                variant="outline"
                className="bg-white text-slate-900 hover:bg-slate-50 border-slate-200 h-14 px-8 text-lg font-medium rounded-full shadow-sm transition-all w-full sm:w-auto"
              >
                <Link href="/discover">Explore Marketplace</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* 2. THE PIPELINE  */}
        <section className="w-full py-24 bg-slate-50 relative">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                How it works
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                A simple, streamlined process to get your digital products into the hands of your customers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="group relative p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
                <div className="h-14 w-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <LayoutDashboard className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">1. Upload Your Files</h3>
                <p className="text-slate-600 leading-relaxed">
                  Easily add your digital products to your store. Upload images, ZIP files, PDFs, or code securely directly from your dashboard.
                </p>
              </div>

              {/* Card 2 */}
              <div className="group relative p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500"></div>
                <div className="h-14 w-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <CreditCard className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">2. Secure Checkout</h3>
                <p className="text-slate-600 leading-relaxed">
                  Buyers purchase your products safely. All transactions are securely verified before any of your files are released.
                </p>
              </div>

              {/* Card 3 */}
              <div className="group relative p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
                <div className="h-14 w-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                  <DownloadCloud className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">3. Instant Delivery</h3>
                <p className="text-slate-600 leading-relaxed">
                  As soon as a payment is confirmed, buyers get immediate access to download their purchased files from their personal library.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. FEATURES SECTION  */}
        <section className="w-full py-24 bg-white border-t border-slate-200">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Everything you need to sell online
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Vendata provides all the built-in tools required to manage, host, and sell your digital work.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              
              <div className="flex flex-col">
                <div className="h-12 w-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 border border-purple-100">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">AI-Powered Imports</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Moving from another platform? Paste your product link and our AI automatically extracts your details and writes your descriptions.
                </p>
              </div>

              <div className="flex flex-col">
                <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">Secure File Hosting</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Your files are never exposed to the public internet. We securely host your digital assets and only deliver them to verified buyers.
                </p>
              </div>

              <div className="flex flex-col">
                <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 border border-emerald-100">
                  <CreditCard className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">Integrated Payments</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Accept payments seamlessly. Our platform handles the checkout process so you can focus on creating great products.
                </p>
              </div>

              <div className="flex flex-col">
                <div className="h-12 w-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4 border border-orange-100">
                  <Library className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">Dedicated Library</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Give your customers a premium experience. Buyers get a permanent, beautiful library to access their purchased downloads anytime.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* 4.  CTA SECTION  */}
        <section className="w-full py-24 bg-slate-50">
          <div className="max-w-[1000px] mx-auto px-6 lg:px-8">
            <div className="relative bg-slate-900 rounded-[2.5rem] p-12 md:p-16 text-center flex flex-col items-center shadow-2xl overflow-hidden border border-slate-800">
              {/* Subtle background glow effect */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-blue-500/10 blur-[100px] pointer-events-none"></div>

              <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6 relative z-10">
                Start selling your digital work today.
              </h2>
              <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl relative z-10">
                Join the marketplace, set up your store in seconds, and start distributing your work securely to users worldwide.
              </p>
              <Button
                  asChild
                  className="bg-blue-600 hover:bg-blue-500 text-white h-14 px-10 text-lg font-medium rounded-full shadow-lg shadow-blue-900/50 transition-all hover:-translate-y-1 relative z-10"
                >
                  <Link href="/dashboard/products">
                    Create Your Store
                  </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* 5. FOOTER  */}
        <footer className="w-full bg-slate-950 border-t border-slate-900">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="md:col-span-2">
                <Link href="/" className="flex items-center gap-2 mb-4">
                  <Package className="h-6 w-6 text-blue-500" />
                  <span className="text-2xl font-bold tracking-tight text-white">Vendata</span>
                </Link>
                <p className="text-slate-400 max-w-sm leading-relaxed">
                  The robust infrastructure for uploading, selling, and distributing premium digital assets securely.
                </p>
              </div>
              
              <div>
                <h4 className="text-white font-semibold mb-4">Platform</h4>
                <ul className="space-y-3 text-slate-400 text-sm">
                  <li><Link href="/discover" className="hover:text-white transition-colors">Marketplace</Link></li>
                  <li><Link href="/dashboard/products" className="hover:text-white transition-colors">Dashboard</Link></li>
                  <li><Link href="/library" className="hover:text-white transition-colors">Asset Library</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-4">Legal & Support</h4>
                <ul className="space-y-3 text-slate-400 text-sm">
                  <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
              <p>© {new Date().getFullYear()} Vendata. All rights reserved.</p>
              <div className="flex items-center gap-2">
                <span>Transactions secured by</span>
                <span className="text-slate-300 font-medium tracking-wide">RAZORPAY</span>
              </div>
            </div>
          </div>
        </footer>

      </main>
    </BuyerSell>
  );
}