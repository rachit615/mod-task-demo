import { Search, Settings2 } from "lucide-react";

export default function TopBar() {
  return (
    <div className="hidden border-b border-slate-100 bg-slate-050 text-slate-700 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
        <p>
          <span className="font-semibold">भारत सरकार</span> · Government of
          India
        </p>
        <div className="flex items-center gap-4">
          <a href="#main-content" className="hover:text-navy-800">
            Skip to main content
          </a>
          <div className="flex items-center gap-1" role="group" aria-label="Choose language">
            <button className="rounded-sm px-2 py-0.5 font-semibold text-navy-800 underline underline-offset-2">
              English
            </button>
            <span aria-hidden>|</span>
            <button className="rounded-sm px-2 py-0.5 hover:text-navy-800">
              हिन्दी
            </button>
          </div>
          <button className="flex items-center gap-1 hover:text-navy-800">
            <Settings2 className="h-3.5 w-3.5" aria-hidden />
            Accessibility
          </button>
          <button className="flex items-center gap-1 hover:text-navy-800">
            <Search className="h-3.5 w-3.5" aria-hidden />
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
