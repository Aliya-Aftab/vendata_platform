"use client";

import { apiClient } from "@/lib/api/client";
import { LogOut, Menu, X, Package, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Marketplace", href: "/discover" },
  { label: "Asset Library", href: "/library" },
];

type LogoutResponse = { ok: boolean; };

function BuyerNavbar({ isUserLoggedIn }: { isUserLoggedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogout() {
    try {
      setLoading(true);
      const res = await apiClient.post<LogoutResponse>("/api/auth/logout");
      if (res?.data?.ok) {
        router.push("/login");
        router.refresh();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  // Unified styling for text-based navigation links
  const navLinkStyle = "text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors py-2 px-4 rounded-md";

  return (
    <div className="sticky top-0 z-50 w-full bg-slate-950 border-b border-slate-900 shadow-lg">
      <div className="max-w-[1600px] mx-auto w-full h-16 px-4 md:px-8 flex items-center justify-between">
        
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <Package className="h-6 w-6 text-blue-500 transition-transform group-hover:scale-110" />
            <span className="text-xl font-bold tracking-tight text-white">Vendata</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center h-full">
          <div className="flex items-center gap-2 px-6">
            {NAV_ITEMS.map((item) => (
              <Link href={item.href} key={item.href} className={navLinkStyle}>
                {item.label}
              </Link>
            ))}
            {isUserLoggedIn && (
              <Link href={"/dashboard/products"} className={navLinkStyle}>
                Dashboard
              </Link>
            )}
          </div>

          {isUserLoggedIn ? (
            <div className="flex items-center gap-2 border-l border-slate-800 pl-6">
              <Link
                href="/profile"
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors rounded-md"
                title="My Profile"
              >
                <User className="w-5 h-5" />
              </Link>

              <button
                onClick={handleLogout}
                disabled={loading}
                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors rounded-md disabled:opacity-50"
                title="Secure Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="h-9 flex items-center justify-center text-sm font-medium transition-colors bg-white text-slate-950 px-6 hover:bg-slate-200 ml-4 rounded-md"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen(!open)}
          type="button"
          className="lg:hidden h-10 w-10 flex items-center justify-center text-slate-400 hover:bg-slate-800 rounded-md"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`lg:hidden border-b border-slate-800 bg-slate-950 ${open ? "block" : "hidden"}`}>
        <div className="flex flex-col items-start px-4 pt-2 pb-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className="w-full text-left px-4 py-3 text-base font-medium text-slate-300 rounded-md hover:bg-slate-800 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}

          {isUserLoggedIn ? (
            <>
              <Link href="/dashboard/products" className="w-full text-left px-4 py-3 text-base font-medium text-slate-300 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
                Dashboard
              </Link>
              <Link href="/profile" className="w-full text-left px-4 py-3 text-base font-medium text-slate-300 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
                My Profile
              </Link>
              <button onClick={handleLogout} type="button" className="w-full text-left px-4 py-3 text-base font-medium text-slate-300 rounded-md hover:bg-slate-800 hover:text-red-400 transition-colors">
                Sign Out
              </button>
            </>
          ) : (
            <Link href="/login" className="w-full text-center mt-2 px-4 py-3 text-base font-medium text-slate-950 bg-white rounded-md hover:bg-slate-200 transition-colors">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default BuyerNavbar;