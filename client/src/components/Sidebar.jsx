import { Activity, Cpu, FileText, Flag, Layers, Settings, Sparkles, TerminalSquare, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Dashboard', path: '/', icon: Activity },
  { label: 'Agents', path: '/agents', icon: Users },
  { label: 'Projects', path: '/projects', icon: FileText },
  { label: 'Researcher', path: '/researcher', icon: Sparkles },
  { label: 'Writer', path: '/writer', icon: Flag },
  { label: 'Coder', path: '/coder', icon: TerminalSquare },
  { label: 'Finished', path: '/finished', icon: Layers },
  { label: 'Subsystems', path: '/subsystems', icon: Cpu },
  { label: 'Settings', path: '/settings', icon: Settings }
];

function Sidebar() {
  return (
    <aside className="glass-card relative z-30 w-24 shrink-0 border border-cyan-400/10 bg-[#08101f]/80 p-4 text-slate-200 shadow-glow sm:w-28 md:w-72">
      <div className="flex flex-col gap-8">
        <div className="space-y-2 text-center sm:text-left">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300 shadow-glow sm:mx-0">
            <Sparkles size={24} />
          </div>
          <div className="hidden sm:block">
            <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Jarvis</p>
            <h2 className="text-xl font-semibold text-white">Agent Workplace</h2>
          </div>
        </div>
        <nav className="space-y-2">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-100 shadow-[0_0_25px_rgba(56,189,248,0.22)]'
                      : 'text-slate-400 hover:bg-slate-900/80 hover:text-white'
                  }`
                }
              >
                <Icon size={18} className="transition group-hover:text-cyan-300" />
                <span className="hidden sm:inline">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        <div className="hidden sm:block rounded-3xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-400">
          <p className="text-slate-300">Live AI services</p>
          <p className="mt-2 text-xs text-slate-500">6 agents active • 3 subsystems online</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
