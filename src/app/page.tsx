import { Dashboard } from "@/components/Dashboard";
import { getMatches } from "@/lib/matches";
import { calculateStatistics } from "@/lib/statistics";

export default function HomePage() {
  const matches = getMatches();
  const stats = calculateStatistics(matches);

  return (
    <div className="app-bg min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/8 glass-panel">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#c9a227] to-[#8b5cf6] text-lg font-extrabold text-white shadow-lg shadow-purple-900/30">
                I
              </div>
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-liqui-muted">
                  Mobile Legends: Bang Bang
                </p>
                <h1 className="gradient-text text-xl font-extrabold tracking-tight sm:text-2xl">
                  Immortal Tournament Statistics
                </h1>
              </div>
            </div>
            <div className="rounded-xl border border-white/8 bg-white/4 px-3 py-2 text-xs text-liqui-muted">
              <span className="text-liqui-muted/70">Source</span>{" "}
              <code className="rounded-md bg-white/6 px-1.5 py-0.5 font-mono text-liqui-accent">
                data/matches.json
              </code>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-0 mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Dashboard
          totalGames={stats.totalGames}
          heroStats={stats.heroStats}
          teamStats={stats.teamStats}
          mostPicked={stats.mostPicked}
          mostBanned={stats.mostBanned}
          matches={stats.matches}
          patches={stats.patches}
        />
      </main>

      <footer className="mt-8 border-t border-white/8 py-8 text-center">
        <p className="text-sm font-medium text-liqui-muted">
          Immortal Tournament Statistics
        </p>
        <p className="mt-1 text-xs text-liqui-muted/70">
          Stats calculated automatically from match data
        </p>
      </footer>
    </div>
  );
}
