export interface PillTabsProps {
  tabs: string[];
  activeTab?: string;
}

export default function PillTabs({ tabs, activeTab = tabs[0] }: PillTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter by category"
      className="flex flex-wrap items-center gap-6 overflow-x-auto"
    >
      {tabs.map((tab) => {
        const isActive = tab === activeTab;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`whitespace-nowrap pb-1 text-sm font-semibold transition-colors ${
              isActive
                ? "border-b-2 border-navy-800 text-navy-800"
                : "text-slate-500 hover:text-navy-800"
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
