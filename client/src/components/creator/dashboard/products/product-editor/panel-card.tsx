import { Card } from "@/components/ui/card";
import { ReactNode } from "react";

export function PanelCard({
  title,
  description,
  right,
  children,
}: {
  title: string;
  description?: string;
  right?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Card className="rounded-xl border border-slate-200 bg-white p-5 md:p-6 shadow-sm">
      {/* Fixed Layout: Header elements now properly split left and right */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="text-lg font-bold text-slate-900">{title}</div>
          {description ? (
            <p className="mt-1 text-sm text-slate-500">{description}</p>
          ) : null}
        </div>
        
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
      
      {/* Added top margin so content doesn't crash into the header */}
      {children ? <div className="mt-5">{children}</div> : null}
    </Card>
  );
}