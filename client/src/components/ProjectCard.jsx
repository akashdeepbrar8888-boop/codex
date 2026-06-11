function ProjectCard({ project }) {
  return (
    <div className="glass-card rounded-[2rem] border border-slate-800 p-6 shadow-glow transition hover:-translate-y-2 hover:border-purple-400/30">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Project</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{project.name}</h3>
        </div>
        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-300">{project.status}</span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300">{project.description}</p>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-900">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${project.progress}%` }} />
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>{project.updated}</span>
        <button className="rounded-full bg-white/5 px-4 py-2 text-slate-200 transition hover:bg-cyan-500/20">Open</button>
      </div>
    </div>
  );
}

export default ProjectCard;
