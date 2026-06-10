import type { HeroStats, Match, TeamStats } from "@/types/match";
import { filterHeroEntries } from "@/lib/heroes";

function pct(value: number, total: number): number {
  if (total === 0) return 0;
  return (value / total) * 100;
}

export function calculateStatistics(matches: Match[]) {
  const totalGames = matches.length;

  const heroMap = new Map<
    string,
    { picks: number; bans: number; wins: number; losses: number }
  >();
  const teamMap = new Map<string, { wins: number; losses: number }>();

  for (const match of matches) {
    const team1Won = match.winner === "team1";
    const team2Won = match.winner === "team2";

    for (const team of [match.team1, match.team2]) {
      if (!teamMap.has(team)) {
        teamMap.set(team, { wins: 0, losses: 0 });
      }
    }

    const t1 = teamMap.get(match.team1)!;
    const t2 = teamMap.get(match.team2)!;
    if (team1Won) {
      t1.wins += 1;
      t2.losses += 1;
    } else {
      t2.wins += 1;
      t1.losses += 1;
    }

    const recordPick = (hero: string, won: boolean) => {
      if (!heroMap.has(hero)) {
        heroMap.set(hero, { picks: 0, bans: 0, wins: 0, losses: 0 });
      }
      const entry = heroMap.get(hero)!;
      entry.picks += 1;
      if (won) entry.wins += 1;
      else entry.losses += 1;
    };

    const recordBan = (hero: string) => {
      if (!heroMap.has(hero)) {
        heroMap.set(hero, { picks: 0, bans: 0, wins: 0, losses: 0 });
      }
      heroMap.get(hero)!.bans += 1;
    };

    filterHeroEntries(match.team1Picks).forEach((h) => recordPick(h, team1Won));
    filterHeroEntries(match.team2Picks).forEach((h) => recordPick(h, team2Won));
    filterHeroEntries(match.team1Bans).forEach(recordBan);
    filterHeroEntries(match.team2Bans).forEach(recordBan);
  }

  const heroStats: HeroStats[] = Array.from(heroMap.entries())
    .map(([hero, data]) => ({
      hero,
      picks: data.picks,
      bans: data.bans,
      wins: data.wins,
      losses: data.losses,
      pickRate: pct(data.picks, totalGames),
      banRate: pct(data.bans, totalGames),
      presenceRate: pct(data.picks + data.bans, totalGames),
      winRate: pct(data.wins, data.picks),
    }))
    .sort((a, b) => b.presenceRate - a.presenceRate);

  const teamStats: TeamStats[] = Array.from(teamMap.entries())
    .map(([team, data]) => ({
      team,
      wins: data.wins,
      losses: data.losses,
      games: data.wins + data.losses,
      winRate: pct(data.wins, data.wins + data.losses),
    }))
    .sort((a, b) => b.winRate - a.winRate || b.games - a.games);

  const mostPicked = [...heroStats].sort((a, b) => b.picks - a.picks).slice(0, 5);
  const mostBanned = [...heroStats].sort((a, b) => b.bans - a.bans).slice(0, 5);

  const patches = [...new Set(matches.map((m) => m.patch))].sort();

  return {
    totalGames,
    heroStats,
    teamStats,
    mostPicked,
    mostBanned,
    patches,
    matches: [...matches].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    ),
  };
}
