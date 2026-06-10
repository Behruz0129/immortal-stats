interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
}

export function StatCard({ label, value, sub }: StatCardProps) {
  return (
    <div className="glass-panel group relative overflow-hidden rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c9a227]/60 to-transparent" />
      <p className="text-xs font-semibold uppercase tracking-wider text-liqui-muted">
        {label}
      </p>
      <p className="mt-2 bg-gradient-to-r from-[#f5e6a3] to-[#c9a227] bg-clip-text text-3xl font-extrabold text-transparent">
        {value}
      </p>
      {sub && <p className="mt-1 text-xs text-liqui-muted">{sub}</p>}
    </div>
  );
}
