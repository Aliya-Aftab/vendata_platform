"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReactNode } from "react";

export function ImportModeTabs({
  value,
  onValueChange,
  children,
}: {
  value: string;
  onValueChange: (v: string) => void;
  children: ReactNode;
}) {
  return (
    <Tabs value={value} onValueChange={onValueChange} className="space-y-6">
      {/* Fixed: grid-cols-3 changed to grid-cols-2, added rounded-md and slate background */}
      <TabsList className="grid w-full max-w-xl grid-cols-2 rounded-md bg-slate-100 p-1">
        <TabsTrigger
          className="rounded-sm px-6 py-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all font-medium text-slate-600"
          value="search"
        >
          Search
        </TabsTrigger>
        <TabsTrigger
          className="rounded-sm px-6 py-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all font-medium text-slate-600"
          value="scrape"
        >
          Quick Import (Scrape)
        </TabsTrigger>
      </TabsList>
      {children}
    </Tabs>
  );
}