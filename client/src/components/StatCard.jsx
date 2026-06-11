function StatCard({ title, value, description, accent }) {
  return (
    <div className="glass-card rounded-3xl border border-slate-800 p-5 shadow-glow transition hover:-translate-y-1 hover:border-cyan-300/40">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
        </div>
        <div className={`h-12 w-12 rounded-3xl bg-gradient-to-br ${accent} shadow-[0_0_40px_rgba(34,211,238,0.25)]`} />
      </div>
      <p className="mt-4 text-sm text-slate-300">{description}</p>
    </div>
  );
}

export default StatCard;
