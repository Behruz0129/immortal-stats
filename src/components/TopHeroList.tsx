import type { HeroStats } from "@/types/match";
import { HeroAvatar } from "./HeroAvatar";

interface TopHeroListProps {
  title: string;
  heroes: HeroStats[];
  metric: "picks" | "bans" | "pickRate" | "banRate";
}

const metricLabel: Record<TopHeroListProps["metric"], string> = {
  picks: "Picks",
  bans: "Bans",
  pickRate: "Pick %",
  banRate: "Ban %",
};

export function TopHeroList({ title, heroes, metric }: TopHeroListProps) {
  return (
    <div className="glass-panel overflow-hidden rounded-2xl">
      <div className="border-b border-white/8 px-5 py-3.5">
        <h3 className="section-title">{title}</h3>
      </div>
      <ul className="divide-y divide-white/6">
        {heroes.map((h, i) => (
          <li
            key={h.hero}
            className="flex items-center justify-between px-5 py-2.5 transition-colors hover:bg-white/3"
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-lg text-xs font-bold ${
                  i === 0
                    ? "bg-gradient-to-br from-[#c9a227] to-[#8b5cf6] text-white"
                    : "bg-white/6 text-liqui-muted"
                }`}
              >
                {i + 1}
              </span>
              <HeroAvatar hero={h.hero} size={28} showName />
            </div>
            <span className="text-sm font-semibold tabular-nums">
              {metric.endsWith("Rate")
                ? `${h[metric].toFixed(1)}%`
                : h[metric]}
              <span className="ml-1.5 text-xs font-normal text-liqui-muted">
                {metricLabel[metric]}
              </span>
            </span>
          </li>
        ))}
        {heroes.length === 0 && (
          <li className="px-5 py-8 text-center text-sm text-liqui-muted">
            No data
          </li>
        )}
      </ul>
    </div>
  );
}
