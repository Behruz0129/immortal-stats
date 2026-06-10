"use client";

import { useMemo, useState } from "react";
import type { Match, MatchSortKey } from "@/types/match";
import { HeroPickSlot } from "./HeroPickSlot";

interface MatchHistoryTableProps {
  matches: Match[];
  patches: string[];
}

type SortDir = "asc" | "desc";

function compare(a: Match, b: Match, key: MatchSortKey, dir: SortDir) {
  const mul = dir === "asc" ? 1 : -1;
  switch (key) {
    case "date":
      return mul * (new Date(a.date).getTime() - new Date(b.date).getTime());
    case "duration":
      return mul * (a.duration - b.duration);
    case "team1":
      return mul * a.team1.localeCompare(b.team1);
    case "team2":
      return mul * a.team2.localeCompare(b.team2);
    case "patch":
      return mul * a.patch.localeCompare(b.patch);
    case "winner":
      return mul * a.winner.localeCompare(b.winner);
    default:
      return 0;
  }
}

export function MatchHistoryTable({ matches, patches }: MatchHistoryTableProps) {
  const [teamFilter, setTeamFilter] = useState("");
  const [patchFilter, setPatchFilter] = useState("");
  const [sortKey, setSortKey] = useState<MatchSortKey>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const teams = useMemo(() => {
    const set = new Set<string>();
    matches.forEach((m) => {
      set.add(m.team1);
      set.add(m.team2);
    });
    return [...set].sort();
  }, [matches]);

  const filtered = useMemo(() => {
    let list = matches;
    if (teamFilter) {
      list = list.filter((m) => m.team1 === teamFilter || m.team2 === teamFilter);
    }
    if (patchFilter) {
      list = list.filter((m) => m.patch === patchFilter);
    }
    return [...list].sort((a, b) => compare(a, b, sortKey, sortDir));
  }, [matches, teamFilter, patchFilter, sortKey, sortDir]);

  const toggleSort = (key: MatchSortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir(key === "date" ? "desc" : "asc");
    }
  };

  const arrow = (key: MatchSortKey) =>
    sortKey === key ? (sortDir === "asc" ? " ▲" : " ▼") : "";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <select
          value={teamFilter}
          onChange={(e) => setTeamFilter(e.target.value)}
          className="modern-select"
        >
          <option value="">All teams</option>
          {teams.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          value={patchFilter}
          onChange={(e) => setPatchFilter(e.target.value)}
          className="modern-select"
        >
          <option value="">All patches</option>
          {patches.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div className="table-wrap">
        <table className="liqui-table min-w-[900px]">
          <thead>
            <tr>
              {(
                [
                  ["date", "Date"],
                  ["patch", "Patch"],
                  ["team1", "Team 1"],
                  ["team2", "Team 2"],
                  ["winner", "Winner"],
                  ["duration", "Duration"],
                ] as [MatchSortKey, string][]
              ).map(([key, label]) => (
                <th
                  key={key}
                  className="sortable-header"
                  onClick={() => toggleSort(key)}
                >
                  {label}
                  {arrow(key)}
                </th>
              ))}
              <th>Picks / Bans</th>
              <th>VOD</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => {
              const winnerName = m.winner === "team1" ? m.team1 : m.team2;
              return (
                <tr key={m.id}>
                  <td className="whitespace-nowrap tabular-nums">{m.date}</td>
                  <td className="text-liqui-muted">{m.patch}</td>
                  <td
                    className={
                      m.winner === "team1" ? "font-semibold text-liqui-win" : ""
                    }
                  >
                    {m.team1}
                  </td>
                  <td
                    className={
                      m.winner === "team2" ? "font-semibold text-liqui-win" : ""
                    }
                  >
                    {m.team2}
                  </td>
                  <td className="font-medium text-liqui-accent">{winnerName}</td>
                  <td className="tabular-nums text-liqui-muted">{m.duration}m</td>
                  <td>
                    <div className="mx-auto space-y-2 text-xs">
                      <div className="flex items-center justify-center gap-0.5">
                        <span className="w-8 shrink-0 text-liqui-muted">T1</span>
                        <div className="flex gap-px">
                          {m.team1Picks.map((h, i) => (
                            <HeroPickSlot
                              key={`${m.id}-t1p-${i}`}
                              entry={h}
                              size={22}
                            />
                          ))}
                        </div>
                        <span className="mx-0.5 text-liqui-border">|</span>
                        <div className="flex gap-px opacity-60">
                          {m.team1Bans.map((h, i) => (
                            <HeroPickSlot
                              key={`${m.id}-t1b-${i}`}
                              entry={h}
                              size={22}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-center gap-0.5">
                        <span className="w-8 shrink-0 text-liqui-muted">T2</span>
                        <div className="flex gap-px">
                          {m.team2Picks.map((h, i) => (
                            <HeroPickSlot
                              key={`${m.id}-t2p-${i}`}
                              entry={h}
                              size={22}
                            />
                          ))}
                        </div>
                        <span className="mx-0.5 text-liqui-border">|</span>
                        <div className="flex gap-px opacity-60">
                          {m.team2Bans.map((h, i) => (
                            <HeroPickSlot
                              key={`${m.id}-t2b-${i}`}
                              entry={h}
                              size={22}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {m.vod ? (
                      <a
                        href={m.vod}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-lg bg-white/6 px-2.5 py-1 text-liqui-accent transition hover:bg-[#c9a227]/20 hover:text-[#f5e6a3]"
                      >
                        Watch
                      </a>
                    ) : (
                      <span className="text-liqui-muted">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="py-8 text-center text-liqui-muted">
                  No matches match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
