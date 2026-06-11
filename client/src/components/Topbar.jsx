import { Search, Sparkle, SunMedium } from 'lucide-react';

function Topbar() {
  return (
    <div className="glass-card sticky top-0 z-20 mx-auto mb-6 flex w-full max-w-[1800px] items-center justify-between gap-4 border border-slate-800/90 bg-[#07101d]/85 p-4 shadow-panel backdrop-blur-xl">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search agents, tasks, projects..."
            className="w-full rounded-3xl border border-slate-800 bg-[#020617]/90 py-3 pl-12 pr-4 text-sm text-slate-100 outline-none transition duration-300 focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/10"
          />
        </div>
        <div className="hidden items-center gap-2 rounded-3xl bg-slate-950/80 px-4 py-3 text-slate-300 sm:flex">
          <span className="flex h-3 w-3 rounded-full bg-emerald-400 shadow-glow pulse-dot" />
          <span className="text-sm font-medium text-white">Jarvis Online</span>
        </div>
      </div>
      <div className="hidden items-center gap-3 rounded-3xl bg-[#0b1625]/90 px-4 py-3 text-sm text-slate-300 sm:flex">
        <SunMedium size={18} className="text-cyan-300" />
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Operator</p>
          <p className="font-semibold text-white">Akash</p>
        </div>
      </div>
    </div>
  );
}

export default Topbar;
