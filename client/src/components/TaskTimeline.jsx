import { motion } from 'framer-motion';

const steps = [
  { title: 'Understanding task', key: 'pending' },
  { title: 'Selecting best agent', key: 'pending' },
  { title: 'Processing request', key: 'pending' },
  { title: 'Generating output', key: 'pending' },
  { title: 'Finished', key: 'pending' }
];

function TaskTimeline({ currentStep = 2 }) {
  return (
    <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Mission timeline</p>
      <h2 className="mt-3 text-2xl font-semibold text-white">Task progress</h2>
      <div className="mt-6 space-y-5">
        {steps.map((step, index) => {
          const active = index === currentStep;
          const done = index < currentStep;
          return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="relative flex gap-4"
            >
              <div className="relative flex items-center justify-center">
                <div className={`h-4 w-4 rounded-full ${done ? 'bg-emerald-400' : active ? 'bg-cyan-400 animate-pulse' : 'bg-slate-700'}`} />
                {index < steps.length - 1 && <div className="absolute left-1/2 top-5 h-10 w-px bg-slate-700" />}
              </div>
              <div>
                <p className={`text-sm font-semibold ${active ? 'text-cyan-200' : 'text-slate-300'}`}>{step.title}</p>
                <p className="text-xs text-slate-500">{done ? 'Completed' : active ? 'Running' : 'Pending'}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default TaskTimeline;
