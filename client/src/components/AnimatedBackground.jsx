function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute right-10 top-24 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute left-1/2 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-fuchsia-500/10 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.08),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.06),transparent_25%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_60%)]" />
      <div className="cyber-grid absolute inset-0" />
      <div className="animate-float absolute bottom-10 left-10 h-24 w-24 rounded-full bg-cyan-400/10 blur-2xl" />
      <div className="animate-float absolute right-20 bottom-20 h-28 w-28 rounded-full bg-fuchsia-400/10 blur-2xl" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(56,189,248,0.08),transparent)] opacity-40" />
    </div>
  );
}

export default AnimatedBackground;
