import { useEffect, useState } from 'react';
import AgentCard from '../components/AgentCard';

function Agents() {
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    fetch('/api/agents').then((res) => res.json()).then((data) => setAgents(data.agents || []));
  }, []);

  return (
    <div className="space-y-8">
      <section className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Agents</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">AI agent suite</h1>
        <p className="mt-4 text-slate-300">Manage Jarvis agents, start missions, and monitor task readiness across your workplace.</p>
      </section>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
}

export default Agents;
