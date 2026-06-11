function FloatingPanel({ title, value, description, accent, children }) {
  return (
    <div className="glass-card relative rounded-[2rem] border border-cyan-400/10 p-6 shadow-glow transition hover:-translate-y-2 hover:border-cyan-300/40">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
        </div>
        <div className={`rounded-3xl bg-gradient-to-br ${accent} px-4 py-2 text-sm font-semibold text-white`}>{description}</div>
      </div>
      {children && <div className="mt-5 text-slate-300">{children}</div>}
    </div>
  );
}

export default FloatingPanel;
