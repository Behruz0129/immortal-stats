"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { HeroStats, Match, TeamStats } from "@/types/match";
import { HeroStatsTable } from "./HeroStatsTable";
import { MatchHistoryTable } from "./MatchHistoryTable";
import { StatCard } from "./StatCard";
import { TabNav, type TabId } from "./TabNav";
import { TeamStatsTable } from "./TeamStatsTable";
import { TopHeroList } from "./TopHeroList";

interface DashboardProps {
  totalGames: number;
  heroStats: HeroStats[];
  teamStats: TeamStats[];
  mostPicked: HeroStats[];
  mostBanned: HeroStats[];
  matches: Match[];
  patches: string[];
}

const VALID_TABS: TabId[] = ["overview", "heroes", "teams", "matches"];

function isTabId(value: string | null): value is TabId {
  return VALID_TABS.includes(value as TabId);
}

function DashboardContent({
  totalGames,
  heroStats,
  teamStats,
  mostPicked,
  mostBanned,
  matches,
  patches,
}: DashboardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const tabParam = searchParams.get("tab");
  const urlTab: TabId = isTabId(tabParam) ? tabParam : "overview";
  const [tab, setTab] = useState<TabId>(urlTab);

  useEffect(() => {
    setTab(urlTab);
  }, [urlTab]);

  const handleTabChange = (next: TabId) => {
    setTab(next);
    router.replace(`${pathname}?tab=${next}`, { scroll: false });
  };

  return (
    <div className="space-y-8">
      <TabNav active={tab} onChange={handleTabChange} />

      <div role="tabpanel">
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Total Games" value={totalGames} />
              <StatCard label="Unique Heroes" value={heroStats.length} />
              <StatCard label="Teams" value={teamStats.length} />
              <StatCard
                label="Latest Patch"
                value={patches[patches.length - 1] ?? "—"}
              />
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <TopHeroList
                title="Most Picked Heroes"
                heroes={mostPicked}
                metric="picks"
              />
              <TopHeroList
                title="Most Banned Heroes"
                heroes={mostBanned}
                metric="bans"
              />
            </div>

            <div>
              <h2 className="section-title mb-4">Team Win Rates</h2>
              <TeamStatsTable teams={teamStats} />
            </div>
          </div>
        )}

        {tab === "heroes" && (
          <div>
            <h2 className="section-title mb-2">Hero Statistics</h2>
            <p className="mb-5 text-sm leading-relaxed text-liqui-muted">
              Pick % = picks ÷ total games · Ban % = bans ÷ total games · Presence
              % = (picks + bans) ÷ total games · Win % = wins when picked ÷ total
              picks
            </p>
            <HeroStatsTable heroes={heroStats} />
          </div>
        )}

        {tab === "teams" && (
          <div>
            <h2 className="section-title mb-4">Team Statistics</h2>
            <TeamStatsTable teams={teamStats} />
          </div>
        )}

        {tab === "matches" && (
          <div>
            <h2 className="section-title mb-4">Match History</h2>
            <MatchHistoryTable matches={matches} patches={patches} />
          </div>
        )}
      </div>
    </div>
  );
}

function DashboardFallback() {
  return (
    <div className="space-y-8">
      <div className="glass-panel h-12 w-full max-w-md animate-pulse rounded-2xl" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="glass-panel h-24 animate-pulse rounded-2xl"
          />
        ))}
      </div>
    </div>
  );
}

export function Dashboard(props: DashboardProps) {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardContent {...props} />
    </Suspense>
  );
}
