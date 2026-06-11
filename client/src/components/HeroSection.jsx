import { motion } from 'framer-motion';
import GlowButton from './GlowButton';

const miniCards = [
  { label: 'Research', accent: 'from-cyan-400 to-sky-500' },
  { label: 'Code', accent: 'from-emerald-400 to-cyan-400' },
  { label: 'Write', accent: 'from-fuchsia-500 to-violet-500' },
  { label: 'Automate', accent: 'from-pink-500 to-cyan-500' }
];

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-cyan-400/10 bg-[#0b172b]/80 p-8 shadow-panel backdrop-blur-xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Jarvis Command Center</p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Jarvis <span className="neon-text">Agent Workplace</span>
              </h1>
              <p className="max-w-2xl text-slate-300">A futuristic AI command center for agents, projects, tasks, and automation with premium neon motion design.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <GlowButton label="Start Agent" />
              <GlowButton label="View Projects" variant="secondary" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {miniCards.map((card) => (
              <motion.div
                key={card.label}
                whileHover={{ y: -8 }}
                className={`glass-card rounded-[1.75rem] border border-cyan-400/10 bg-[#09131f]/80 p-5 shadow-glow`}
              >
                <div className={`inline-flex rounded-3xl bg-gradient-to-r ${card.accent} px-4 py-2 text-xs font-semibold text-white`}>{card.label}</div>
                <p className="mt-4 text-sm text-slate-300">Premium AI workflow for {card.label.toLowerCase()} and automation experiences.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
