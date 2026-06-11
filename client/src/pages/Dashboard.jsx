import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import StatCard from '../components/StatCard';
import CommandBox from '../components/CommandBox';
import AgentCard from '../components/AgentCard';
import TaskTimeline from '../components/TaskTimeline';
import ProjectCard from '../components/ProjectCard';
import FloatingPanel from '../components/FloatingPanel';

const statsConfig = [
  { title: 'Total Agents', description: 'Connected AI agent modules', accent: 'from-cyan-400 to-blue-500' },
  { title: 'Active Tasks', description: 'Tasks currently processing', accent: 'from-sky-500 to-cyan-400' },
  { title: 'Finished Tasks', description: 'Completed automation jobs', accent: 'from-violet-500 to-fuchsia-500' },
  { title: 'Online Subsystems', description: 'Healthy core services active', accent: 'from-emerald-400 to-cyan-400' }
];

const commandExamples = [
  'Research latest AI tools',
  'Write a YouTube video script',
  'Create a React app plan',
  'Plan my Jarvis assistant'
];

function Dashboard() {
  const [agents, setAgents] = useState([]);
  const [tasks, setTasks] = useState({ active: [], finished: [] });
  const [projects, setProjects] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState('researcher');
  const [command, setCommand] = useState('Research latest AI tools');

  useEffect(() => {
    fetch('/api/agents').then((res) => res.json()).then((data) => setAgents(data.agents || []));
    fetch('/api/tasks').then((res) => res.json()).then((data) => setTasks(data));
    fetch('/api/projects').then((res) => res.json()).then((data) => setProjects(data.projects || []));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/api/tasks').then((res) => res.json()).then((data) => setTasks(data));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleRun = async () => {
    if (!command.trim()) return;
    const agent = agents.find((item) => item.id === selectedAgent) || agents[0];
    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agentId: agent?.id || 'researcher', task: command })
    });
    setCommand('');
    setTasks((prev) => ({
      ...prev,
      active: [
        {
          id: `local-${Date.now()}`,
          title: command,
          agent: agent?.name || 'Research Agent',
          step: 'Queued',
          progress: 8,
          startedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        ...prev.active
      ]
    }));
  };

  const activeCount = tasks.active.length;
  const finishedCount = tasks.finished.length;
  const subsystemCount = 7;

  return (
    <div className="space-y-8">
      <HeroSection />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {statsConfig.map((stat, index) => (
              <StatCard
                key={stat.title}
                title={stat.title}
                value={index === 0 ? agents.length : index === 1 ? activeCount : index === 2 ? finishedCount : subsystemCount}
                description={stat.description}
                accent={stat.accent}
              />
            ))}
          </div>
          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-6 shadow-panel">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Task command</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Launch a new Jarvis mission.</h2>
                </div>
                <select
                  value={selectedAgent}
                  onChange={(e) => setSelectedAgent(e.target.value)}
                  className="rounded-3xl border border-slate-800 bg-[#020617]/90 px-4 py-3 text-sm text-slate-100 outline-none"
                >
                  {agents.map((agent) => (
                    <option key={agent.id} value={agent.id}>{agent.name}</option>
                  ))}
                </select>
              </div>
              <div className="mt-6 space-y-4">
                <CommandBox value={command} onChange={setCommand} onSubmit={handleRun} />
                <div className="grid gap-3 sm:grid-cols-2">
                  {commandExamples.map((example) => (
                    <button
                      key={example}
                      type="button"
                      className="rounded-3xl border border-slate-800 bg-slate-950/90 px-5 py-3 text-left text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                      onClick={() => setCommand(example)}
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <TaskTimeline currentStep={2} />
              <FloatingPanel title="System status" value="Active" description="Secure" accent="from-cyan-400 to-blue-500">
                <p className="text-sm text-slate-300">Jarvis is monitoring 7 subsystems and 6 active agents across the workspace.</p>
              </FloatingPanel>
            </div>
          </div>
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-6 shadow-panel">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Agent fleet</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Neon agent modules</h2>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {agents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-6 shadow-panel">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Recent projects</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Current mission cards</h2>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {projects.slice(0, 3).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
          <div className="glass-card rounded-[2rem] border border-cyan-400/10 p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Active tasks</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Live workflow</h2>
            <div className="mt-6 space-y-4">
              {tasks.active.length === 0 ? (
                <p className="text-slate-400">No active tasks right now. Run an agent to start the mission.</p>
              ) : (
                tasks.active.map((task) => (
                  <div key={task.id} className="rounded-3xl border border-slate-800 bg-[#07101f]/90 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-white">{task.title}</p>
                        <p className="mt-2 text-sm text-slate-400">Agent: {task.agent}</p>
                      </div>
                      <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-200">{task.step}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
