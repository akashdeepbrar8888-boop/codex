import { useEffect, useState } from 'react';
import SubsystemCard from '../components/SubsystemCard';

function Subsystems() {
  const [subsystems, setSubsystems] = useState([]);

  useEffect(() => {
    fetch('/api/subsystems').then((res) => res.json()).then((data) => setSubsystems(data.subsystems || []));
  }, []);

  return (
    <div className="space-y-8">
      <section className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Subsystems</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Jarvis system health</h1>
        <p className="mt-4 text-slate-300">Monitor online status, health percentages, and control each AI subsystem module.</p>
      </section>
      <div className="grid gap-6 xl:grid-cols-2">
        {subsystems.map((subsystem) => (
          <SubsystemCard key={subsystem.id} subsystem={subsystem} />
        ))}
      </div>
    </div>
  );
}

export default Subsystems;
