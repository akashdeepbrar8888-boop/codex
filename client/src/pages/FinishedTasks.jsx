import { useEffect, useState } from 'react';

function FinishedTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('/api/tasks').then((res) => res.json()).then((data) => setTasks(data.finished || []));
  }, []);

  return (
    <div className="space-y-8">
      <section className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Finished Tasks</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Completed Jarvis missions</h1>
        <p className="mt-4 text-slate-300">Review task results, agent ownership, and outcome summaries from recent automation jobs.</p>
      </section>
      <div className="space-y-4">
        {tasks.length === 0 ? (
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel text-slate-300">No finished tasks yet. Execute an agent task to populate results.</div>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="glass-card rounded-[2rem] border border-slate-800 p-6 shadow-panel">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-semibold text-white">{task.title}</p>
                  <p className="text-sm text-slate-400">Agent: {task.agent} • Completed: {task.completedAt}</p>
                </div>
                <span className="rounded-full bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-cyan-200">Completed</span>
              </div>
              <p className="mt-4 text-slate-300">{task.result}</p>
              <button className="mt-5 rounded-3xl bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-cyan-400/20">Open details</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default FinishedTasks;
