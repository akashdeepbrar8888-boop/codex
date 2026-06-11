import { useState } from 'react';

const formats = ['YouTube video', 'TikTok/Reel', 'Presentation', 'Blog'];

function Writer() {
  const [topic, setTopic] = useState('Futuristic AI interface');
  const [format, setFormat] = useState(formats[0]);
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    const response = await fetch('/api/write', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, format })
    });
    const data = await response.json();
    setOutput(data);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <section className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Script Writer</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Jarvis content lab</h1>
        <p className="mt-4 text-slate-300">Generate premium scripts, storyboards, and spoken word sequences with a futuristic edge.</p>
      </section>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Topic</p>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-4 w-full rounded-[1.75rem] border border-slate-800 bg-[#020617]/90 px-5 py-4 text-white outline-none"
            placeholder="Enter your topic"
          />
          <p className="mt-6 text-sm uppercase tracking-[0.35em] text-slate-400">Format</p>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="mt-4 w-full rounded-[1.75rem] border border-slate-800 bg-[#020617]/90 px-5 py-4 text-white outline-none"
          >
            {formats.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={generate}
            className="mt-6 rounded-3xl bg-gradient-to-r from-fuchsia-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]"
          >
            {loading ? 'Generating...' : 'Generate Script'}
          </button>
        </div>
        <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Creative flow</p>
          <p className="mt-4 text-slate-300">Create a strong hook, intro, main points, and closing narrative with Jarvis copy intelligence.</p>
        </div>
      </div>
      {output && (
        <div className="space-y-6">
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
            <h2 className="text-2xl font-semibold text-white">Hook</h2>
            <p className="mt-4 text-slate-300">{output.hook}</p>
          </div>
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
            <h2 className="text-2xl font-semibold text-white">Intro</h2>
            <p className="mt-4 text-slate-300">{output.intro}</p>
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
              <h2 className="text-2xl font-semibold text-white">Main points</h2>
              <ul className="mt-4 space-y-3 text-slate-300">
                {output.mainPoints.map((point) => (
                  <li key={point} className="rounded-3xl border border-slate-800 bg-[#07101f]/90 p-4">{point}</li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
              <h2 className="text-2xl font-semibold text-white">Scene ideas</h2>
              <ul className="mt-4 space-y-3 text-slate-300">
                {output.sceneIdeas.map((idea) => (
                  <li key={idea} className="rounded-3xl border border-slate-800 bg-[#07101f]/90 p-4">{idea}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
            <h2 className="text-2xl font-semibold text-white">Ending</h2>
            <p className="mt-4 text-slate-300">{output.ending}</p>
            <p className="mt-2 text-slate-400">{output.cta}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Writer;
