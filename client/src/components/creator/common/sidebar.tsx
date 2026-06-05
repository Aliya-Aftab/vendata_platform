"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { apiClient } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import {
  BadgeDollarSign,
  Compass,
  Home,
  Library,
  LogOut,
  Menu,
  Package,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

const TOP: NavItem[] = [
  { label: "Dashboard", href: "/", icon: Home },
  { label: "Assets", href: "/dashboard/products", icon: Package },
  { label: "Transactions", href: "/dashboard/sales", icon: BadgeDollarSign },
];

const MID: NavItem[] = [
  { label: "Marketplace", href: "/discover", icon: Compass },
  { label: "My Library", href: "/library", icon: Library },
];

function NavLink({
  item,
  active,
  onClick,
}: {
  item: NavItem;
  active: boolean;
  onClick?: () => void;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 truncate border-b border-slate-800/50 px-6 py-4 text-sm font-medium no-underline transition-colors",
        "hover:text-blue-400 hover:bg-slate-900",
        active ? "text-blue-400 bg-slate-900 border-l-2 border-l-blue-400" : "text-slate-300"
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="truncate">{item.label}</span>
    </Link>
  );
}

function LinksBlock({
  items,
  pathName,
  onNavigate,
}: {
  items: NavItem[];
  pathName: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex flex-col">
      {items.map((item) => (
        <NavLink
          key={item.href}
          item={item}
          active={item.href === pathName}
          onClick={onNavigate}
        />
      ))}
    </div>
  );
}

type LogoutResponse = {
  ok: boolean;
};

export default function VendorSidebar() {
  const pathName = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function onLogout() {
    try {
      const res = await apiClient.post<LogoutResponse>("/api/auth/logout");
      if (res?.data?.ok) {
        router.push("/login");
        router.refresh();
      }
    } catch (e) {
      console.error("[Vendata Client] Logout Error:", e);
    }
  }

  return (
    <nav
      className={cn(
        "flex flex-col bg-slate-950 text-white border-slate-800 shrink-0",
        "lg:min-h-screen lg:w-56 lg:border-r lg:overflow-x-hidden lg:overflow-y-auto",
        "border-b lg:border-b-0"
      )}
    >
      {/* Mobile Navbar */}
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 p-4 lg:hidden">
        <div className="text-base font-bold tracking-tight text-blue-400">Vendata Vendor</div>
        <div className="w-full" />

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-slate-300 hover:text-white bg-transparent hover:bg-slate-800 border-0 shadow-none focus:ring-0"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          
          <SheetContent 
            side="left" 
            className="p-0 border-r border-slate-800 bg-slate-950 text-white flex flex-col [&>button]:text-slate-400 hover:[&>button]:text-white [&>button]:right-4 [&>button]:top-4"
          >
            <SheetTitle className="sr-only">Vendor Navigation Menu</SheetTitle>
            
            <div className="px-6 py-5 text-lg font-bold tracking-tight text-blue-400 border-b border-slate-800 shrink-0">
              Vendata Vendor
            </div>
            
            <div className="flex flex-col flex-1 py-2 overflow-y-auto">
              <LinksBlock
                items={TOP}
                pathName={pathName}
                onNavigate={() => setOpen(false)}
              />
              <div className="my-2 border-t border-slate-800 shrink-0"></div>
              <LinksBlock
                items={MID}
                pathName={pathName}
                onNavigate={() => setOpen(false)}
              />
              
              <div className="mt-auto border-t border-slate-800 shrink-0">
                <button
                  onClick={onLogout}
                  className="w-full cursor-pointer flex items-center gap-3 px-6 py-5 transition-colors hover:text-red-400 hover:bg-slate-900 text-slate-300 font-medium text-sm text-left"
                >
                  <LogOut className="w-4 h-4 shrink-0" />
                  <span>Secure Sign Out</span>
                </button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Navbar */}
      <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:h-full">
        <header className="px-6 py-8 border-b border-slate-800 shrink-0">
          <div className="text-2xl font-bold tracking-tight text-blue-400">Vendata</div>
        </header>
        
        <section className="py-2 shrink-0">
          <LinksBlock items={TOP} pathName={pathName} />
        </section>
        
        <div className="mx-6 border-t border-slate-800 shrink-0"></div>
        
        <section className="py-2 shrink-0">
          <LinksBlock items={MID} pathName={pathName} />
        </section>

        <footer className="mt-auto border-t border-slate-800 shrink-0">
          <button
            onClick={onLogout}
            className="w-full cursor-pointer flex items-center gap-3 px-6 py-5 transition-colors hover:text-red-400 hover:bg-slate-900 text-slate-300 font-medium text-sm text-left"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Secure Sign Out</span>
          </button>
        </footer>
      </div>
    </nav>
  );
}