export interface Match {
  id: string;
  date: string;
  patch: string;
  team1: string;
  team2: string;
  winner: "team1" | "team2";
  duration: number;
  vod: string;
  team1Picks: string[];
  team1Bans: string[];
  team2Picks: string[];
  team2Bans: string[];
  createdAt: string;
}

export interface HeroStats {
  hero: string;
  picks: number;
  bans: number;
  wins: number;
  losses: number;
  pickRate: number;
  banRate: number;
  presenceRate: number;
  winRate: number;
}

export interface TeamStats {
  team: string;
  wins: number;
  losses: number;
  games: number;
  winRate: number;
}

export type HeroSortKey =
  | "hero"
  | "picks"
  | "bans"
  | "pickRate"
  | "banRate"
  | "presenceRate"
  | "winRate";

export type TeamSortKey = "team" | "wins" | "losses" | "games" | "winRate";

export type MatchSortKey = "date" | "patch" | "team1" | "team2" | "winner" | "duration";
