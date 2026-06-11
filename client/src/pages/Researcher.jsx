import { useState } from 'react';

function Researcher() {
  const [topic, setTopic] = useState('AI innovation strategy');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleResearch = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    const response = await fetch('/api/research', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic })
    });
    const data = await response.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <section className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">AI Researcher</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Deep research intelligence</h1>
        <p className="mt-4 text-slate-300">Launch Jarvis research missions with advanced insights, risks, and opportunity analysis.</p>
      </section>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Topic input</p>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-4 w-full rounded-[1.75rem] border border-slate-800 bg-[#020617]/90 px-5 py-4 text-white outline-none"
            placeholder="Enter research topic"
          />
          <button
            type="button"
            onClick={handleResearch}
            className="mt-6 rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]"
          >
            {loading ? 'Analyzing...' : 'Start Research'}
          </button>
        </div>
        <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Mock intelligence</p>
          <p className="mt-4 text-slate-300">Get polished insights with overview, key points, opportunities, risks, and next steps.</p>
        </div>
      </div>
      {result && (
        <div className="space-y-6">
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
            <h2 className="text-2xl font-semibold text-white">Overview</h2>
            <p className="mt-4 text-slate-300">{result.overview}</p>
          </div>
          <div className="grid gap-6 xl:grid-cols-3">
            <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-6 shadow-panel">
              <h3 className="text-lg font-semibold text-white">Key points</h3>
              <ul className="mt-4 space-y-3 text-slate-300">
                {result.keyPoints.map((item) => (
                  <li key={item} className="rounded-3xl border border-slate-800 bg-[#07101f]/90 p-4">{item}</li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-6 shadow-panel">
              <h3 className="text-lg font-semibold text-white">Opportunities</h3>
              <ul className="mt-4 space-y-3 text-slate-300">
                {result.opportunities.map((item) => (
                  <li key={item} className="rounded-3xl border border-slate-800 bg-[#07101f]/90 p-4">{item}</li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-6 shadow-panel">
              <h3 className="text-lg font-semibold text-white">Risks</h3>
              <ul className="mt-4 space-y-3 text-slate-300">
                {result.risks.map((item) => (
                  <li key={item} className="rounded-3xl border border-slate-800 bg-[#07101f]/90 p-4">{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
            <h3 className="text-lg font-semibold text-white">Next steps</h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-slate-300">
              {result.nextSteps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Researcher;
