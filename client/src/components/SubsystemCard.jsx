function SubsystemCard({ subsystem }) {
  const online = subsystem.status === 'Online';
  return (
    <div className="glass-card rounded-[2rem] border border-slate-800 p-6 shadow-glow transition hover:-translate-y-2 hover:border-emerald-400/20">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{subsystem.name}</p>
          <p className="mt-2 text-3xl font-semibold text-white">Health: {subsystem.health}%</p>
        </div>
        <div className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.24em] ${online ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'}`}>
          {subsystem.status}
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 text-sm text-slate-400">
        <span>Last synced 2m ago</span>
        <button className={`rounded-full px-4 py-2 text-white transition ${online ? 'bg-emerald-500/20 hover:bg-emerald-500/30' : 'bg-slate-800/80 hover:bg-slate-700/90'}`}>{online ? 'Manage' : 'Restart'}</button>
      </div>
    </div>
  );
}

export default SubsystemCard;
