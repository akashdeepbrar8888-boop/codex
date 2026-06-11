import { useState } from 'react';

function Coder() {
  const [idea, setIdea] = useState('Jarvis AI command dashboard');
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    if (!idea.trim()) return;
    setLoading(true);
    const response = await fetch('/api/code-plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idea })
    });
    const data = await response.json();
    setPlan(data);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <section className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Code Agent</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Jarvis code command center</h1>
        <p className="mt-4 text-slate-300">Generate a structured code plan with architecture, components, and backend endpoints.</p>
      </section>
      <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">App idea</p>
        <input
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          className="mt-4 w-full rounded-[1.75rem] border border-slate-800 bg-[#020617]/90 px-5 py-4 text-white outline-none"
          placeholder="Enter an app idea"
        />
        <button
          type="button"
          onClick={generatePlan}
          className="mt-6 rounded-3xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]"
        >
          {loading ? 'Generating...' : 'Generate Code Plan'}
        </button>
      </div>
      {plan && (
        <div className="space-y-6">
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
            <h2 className="text-2xl font-semibold text-white">Tech stack</h2>
            <p className="mt-4 text-slate-300">{plan.techStack.join(' • ')}</p>
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
              <h2 className="text-2xl font-semibold text-white">File structure</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-slate-300">
                {plan.fileStructure.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
              <h2 className="text-2xl font-semibold text-white">Components</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-slate-300">
                {plan.components.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
            <h2 className="text-2xl font-semibold text-white">Backend endpoints</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-slate-300">
              {plan.endpoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
            <h2 className="text-2xl font-semibold text-white">Next steps</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-slate-300">
              {plan.nextSteps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Coder;
