import { ReactNode } from "react";

export function ResultRow({
  title,
  description,
  url,
  actions,
}: {
  title?: string;
  description?: string;
  url: string;
  actions?: ReactNode;
}) {
  return (
    <div className="group rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">
      <div className="line-clamp-1 text-sm font-semibold text-slate-900">
        {title || url}
      </div>
      
      {description ? (
        <div className="line-clamp-2 mt-1 text-xs text-slate-600 leading-relaxed">
          {description}
        </div>
      ) : null}

      <div className="mt-2 truncate text-xs font-medium text-blue-500">
        {url}
      </div>
      
      {actions ? (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          {actions}
        </div>
      ) : null}
    </div>
  );
}