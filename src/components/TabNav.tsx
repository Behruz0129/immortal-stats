"use client";

export type TabId = "overview" | "heroes" | "teams" | "matches";

interface TabNavProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "heroes", label: "Heroes" },
  { id: "teams", label: "Teams" },
  { id: "matches", label: "Matches" },
];

export function TabNav({ active, onChange }: TabNavProps) {
  return (
    <nav
      className="glass-panel relative z-10 inline-flex flex-wrap gap-1 rounded-2xl p-1.5"
      role="tablist"
      aria-label="Statistics sections"
    >
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
              isActive
                ? "bg-gradient-to-r from-[#c9a227]/90 to-[#8b5cf6]/90 text-white shadow-md shadow-black/20"
                : "text-liqui-muted hover:bg-white/5 hover:text-liqui-text"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
