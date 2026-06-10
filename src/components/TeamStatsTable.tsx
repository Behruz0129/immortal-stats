"use client";

import { useMemo, useState } from "react";
import type { TeamSortKey, TeamStats } from "@/types/match";

interface TeamStatsTableProps {
  teams: TeamStats[];
}

type SortDir = "asc" | "desc";

function compare(a: TeamStats, b: TeamStats, key: TeamSortKey, dir: SortDir) {
  const mul = dir === "asc" ? 1 : -1;
  if (key === "team") return mul * a.team.localeCompare(b.team);
  return mul * ((a[key] as number) - (b[key] as number));
}

export function TeamStatsTable({ teams }: TeamStatsTableProps) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<TeamSortKey>("winRate");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q ? teams.filter((t) => t.team.toLowerCase().includes(q)) : teams;
    return [...list].sort((a, b) => compare(a, b, sortKey, sortDir));
  }, [teams, search, sortKey, sortDir]);

  const toggleSort = (key: TeamSortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir(key === "team" ? "asc" : "desc");
    }
  };

  const arrow = (key: TeamSortKey) =>
    sortKey === key ? (sortDir === "asc" ? " ▲" : " ▼") : "";

  const cols: { key: TeamSortKey; label: string }[] = [
    { key: "team", label: "Team" },
    { key: "wins", label: "Wins" },
    { key: "losses", label: "Losses" },
    { key: "games", label: "Games" },
    { key: "winRate", label: "Win %" },
  ];

  return (
    <div className="space-y-3">
      <input
        type="search"
        placeholder="Filter teams..."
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
                  className="sortable-header"
                  onClick={() => toggleSort(c.key)}
                >
                  {c.label}
                  {arrow(c.key)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.team}>
                <td className="font-semibold">{t.team}</td>
                <td className="tabular-nums text-liqui-win">{t.wins}</td>
                <td className="tabular-nums text-liqui-loss">{t.losses}</td>
                <td className="tabular-nums">{t.games}</td>
                <td
                  className={`tabular-nums font-semibold ${
                    t.winRate >= 50 ? "text-liqui-win" : "text-liqui-loss"
                  }`}
                >
                  {t.winRate.toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
