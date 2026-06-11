import { useState } from 'react';

const themes = ['Cyber Blue', 'Purple Neon', 'Green Matrix', 'Minimal Dark'];

function Settings() {
  const [appName, setAppName] = useState('Jarvis Agent Workplace');
  const [theme, setTheme] = useState(themes[0]);
  const [animations, setAnimations] = useState(true);
  const [glass, setGlass] = useState(true);
  const [particles, setParticles] = useState(true);

  return (
    <div className="space-y-8">
      <section className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Settings</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Workspace preferences</h1>
        <p className="mt-4 text-slate-300">Customize your Jarvis experience with theme, animation, and visual control settings.</p>
      </section>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
          <label className="text-sm uppercase tracking-[0.35em] text-slate-400">App name</label>
          <input
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            className="mt-4 w-full rounded-[1.75rem] border border-slate-800 bg-[#020617]/90 px-5 py-4 text-white outline-none"
          />
          <div className="mt-8 space-y-5">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Theme selector</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {themes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTheme(option)}
                    className={`rounded-3xl px-5 py-3 text-sm font-semibold transition ${theme === option ? 'bg-cyan-400 text-slate-950' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-4 rounded-[1.75rem] border border-slate-800 bg-[#07101f]/80 p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-300">Animations</span>
                <button onClick={() => setAnimations(!animations)} className={`rounded-full px-5 py-3 text-sm font-semibold ${animations ? 'bg-cyan-400 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>
                  {animations ? 'Enabled' : 'Disabled'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-300">Glass effect</span>
                <button onClick={() => setGlass(!glass)} className={`rounded-full px-5 py-3 text-sm font-semibold ${glass ? 'bg-cyan-400 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>
                  {glass ? 'Enabled' : 'Disabled'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-300">Particle effect</span>
                <button onClick={() => setParticles(!particles)} className={`rounded-full px-5 py-3 text-sm font-semibold ${particles ? 'bg-cyan-400 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>
                  {particles ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            </div>
            <button className="rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]">
              Save settings
            </button>
          </div>
        </div>
        <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Preview</p>
          <div className="mt-6 space-y-4 rounded-[1.75rem] border border-slate-800 bg-[#020617]/90 p-6 text-slate-300">
            <p><span className="text-white font-semibold">App name:</span> {appName}</p>
            <p><span className="text-white font-semibold">Theme:</span> {theme}</p>
            <p><span className="text-white font-semibold">Animations:</span> {animations ? 'On' : 'Off'}</p>
            <p><span className="text-white font-semibold">Glass effect:</span> {glass ? 'On' : 'Off'}</p>
            <p><span className="text-white font-semibold">Particles:</span> {particles ? 'On' : 'Off'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
