import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PaginationFooterProps {
  note: string;
  currentPage?: number;
  totalPages?: number;
}

export default function PaginationFooter({
  note,
  currentPage = 1,
  totalPages = 1,
}: PaginationFooterProps) {
  const pages =
    totalPages <= 4
      ? Array.from({ length: totalPages }, (_, i) => i + 1)
      : [1, 2, 3, "…", totalPages];

  return (
    <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="text-sm text-slate-500">{note}</p>
      {totalPages > 1 && (
        <nav aria-label="Pagination" className="flex items-center gap-1">
          <button
            type="button"
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="rounded-sm p-1.5 text-navy-800 transition-colors hover:bg-slate-100 disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          {pages.map((p, i) =>
            typeof p === "number" ? (
              <button
                key={i}
                type="button"
                aria-current={p === currentPage}
                className={`rounded-sm px-3 py-1 text-xs font-bold transition-colors ${
                  p === currentPage
                    ? "bg-navy-800 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {p}
              </button>
            ) : (
              <span key={i} className="px-1 text-xs text-slate-400">
                {p}
              </span>
            ),
          )}
          <button
            type="button"
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="rounded-sm p-1.5 text-navy-800 transition-colors hover:bg-slate-100 disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </nav>
      )}
    </div>
  );
}
