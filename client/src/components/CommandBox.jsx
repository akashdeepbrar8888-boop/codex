import { motion } from 'framer-motion';

function CommandBox({ value, onChange, onSubmit }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="glass-card rounded-[2rem] border border-cyan-400/10 p-6 shadow-panel"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Command input</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Run a Jarvis task</h2>
        </div>
      </div>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        placeholder="Research latest AI tools, write a script, generate a code plan..."
        className="mt-6 w-full rounded-[1.75rem] border border-slate-800 bg-[#020617]/90 p-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/15"
      />
      <button
        type="button"
        onClick={onSubmit}
        className="mt-5 rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]"
      >
        Run Agent
      </button>
    </motion.div>
  );
}

export default CommandBox;
