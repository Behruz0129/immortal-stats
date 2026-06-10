"use client";

import { useMemo, useState } from "react";
import type { HeroSortKey, HeroStats } from "@/types/match";
import { HeroAvatar } from "./HeroAvatar";

interface HeroStatsTableProps {
  heroes: HeroStats[];
}

type SortDir = "asc" | "desc";

function compare(a: HeroStats, b: HeroStats, key: HeroSortKey, dir: SortDir) {
  const mul = dir === "asc" ? 1 : -1;
  if (key === "hero") return mul * a.hero.localeCompare(b.hero);
  return mul * ((a[key] as number) - (b[key] as number));
}

export function HeroStatsTable({ heroes }: HeroStatsTableProps) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<HeroSortKey>("presenceRate");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q ? heroes.filter((h) => h.hero.toLowerCase().includes(q)) : heroes;
    return [...list].sort((a, b) => compare(a, b, sortKey, sortDir));
  }, [heroes, search, sortKey, sortDir]);

  const toggleSort = (key: HeroSortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir(key === "hero" ? "asc" : "desc");
    }
  };

  const arrow = (key: HeroSortKey) =>
    sortKey === key ? (sortDir === "asc" ? " ▲" : " ▼") : "";

  const cols: { key: HeroSortKey; label: string }[] = [
    { key: "hero", label: "Hero" },
    { key: "picks", label: "Picks" },
    { key: "bans", label: "Bans" },
    { key: "pickRate", label: "Pick %" },
    { key: "banRate", label: "Ban %" },
    { key: "presenceRate", label: "Presence %" },
    { key: "winRate", label: "Win %" },
  ];

  return (
    <div className="space-y-3">
      <input
        type="search"
        placeholder="Filter heroes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="modern-input"
      />
      <div className="table-wrap">
        <table className="liqui-table">
          <thead>
            <tr>
              {cols.map((c) => (
                <th
                  key={c.key}
                  className={`sortable-header ${c.key === "hero" ? "!text-left" : ""}`}
                  onClick={() => toggleSort(c.key)}
                >
                  {c.label}
                  {arrow(c.key)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((h) => (
              <tr key={h.hero}>
                <td className="!text-left">
                  <HeroAvatar hero={h.hero} size={30} showName />
                </td>
                <td className="tabular-nums">{h.picks}</td>
                <td className="tabular-nums">{h.bans}</td>
                <td className="tabular-nums">{h.pickRate.toFixed(1)}%</td>
                <td className="tabular-nums">{h.banRate.toFixed(1)}%</td>
                <td className="tabular-nums font-semibold text-liqui-accent">
                  {h.presenceRate.toFixed(1)}%
                </td>
                <td
                  className={`tabular-nums font-medium ${
                    h.winRate >= 50 ? "text-liqui-win" : "text-liqui-loss"
                  }`}
                >
                  {h.picks > 0 ? `${h.winRate.toFixed(1)}%` : "—"}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="py-8 text-center text-liqui-muted">
                  No heroes match your filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
