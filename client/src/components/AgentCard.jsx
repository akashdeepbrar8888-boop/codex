import { motion } from 'framer-motion';

function AgentCard({ agent }) {
  const colorMap = {
    cyan: 'from-cyan-400 to-blue-500',
    purple: 'from-fuchsia-500 to-violet-500',
    green: 'from-emerald-400 to-cyan-400',
    blue: 'from-sky-500 to-cyan-400',
    pink: 'from-pink-500 to-violet-500',
    teal: 'from-teal-400 to-cyan-500'
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      className="glass-card rounded-[2rem] border border-slate-800 p-6 shadow-glow transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Agent</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{agent.name}</h3>
        </div>
        <span className={`rounded-full bg-${agent.status === 'Working' ? 'blue' : agent.status === 'Finished' ? 'emerald' : 'slate'}-500/15 px-3 py-1 text-xs uppercase tracking-[0.24em] text-${agent.status === 'Working' ? 'sky' : agent.status === 'Finished' ? 'emerald' : 'slate'}-200`}>
          {agent.status}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300">{agent.description}</p>
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className={`rounded-3xl bg-gradient-to-r ${colorMap[agent.color] || colorMap.cyan} px-3 py-2 text-xs font-semibold text-white shadow-[0_0_30px_rgba(56,189,248,0.18)]`}>{agent.color} core</div>
        <button className="rounded-3xl bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-cyan-400/20 hover:text-white">Run Agent</button>
      </div>
    </motion.div>
  );
}

export default AgentCard;
