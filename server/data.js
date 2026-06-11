const agents = [
  { id: 'researcher', name: 'Research Agent', description: 'Analyze trends, gather insights, and produce research intelligence.', status: 'Idle', color: 'cyan' },
  { id: 'writer', name: 'Script Writer Agent', description: 'Craft scripts, content blueprints, and copy with precision.', status: 'Idle', color: 'purple' },
  { id: 'coder', name: 'Code Agent', description: 'Design application architecture, endpoints, and code plans.', status: 'Idle', color: 'green' },
  { id: 'planner', name: 'Planner Agent', description: 'Organize workflows, tasks, and next-step automation strategies.', status: 'Idle', color: 'blue' },
  { id: 'automation', name: 'Automation Agent', description: 'Deploy automated tasks and keep systems running smoothly.', status: 'Idle', color: 'pink' },
  { id: 'system', name: 'System Agent', description: 'Monitor health, subsystems, and AI operations across Jarvis.', status: 'Idle', color: 'teal' }
];

const tasks = [
  {
    id: 'task-1',
    title: 'Research latest AI tools',
    agent: 'researcher',
    status: 'Finished',
    result: 'Analyzed 12 AI platforms, selected the top 3 tools for automation and insight workflows.',
    completedAt: '2026-06-10 14:25',
  },
  {
    id: 'task-2',
    title: 'Draft Jarvis homepage hero',
    agent: 'writer',
    status: 'Finished',
    result: 'Generated a cinematic hero script with neon AI branding and powerful CTAs.',
    completedAt: '2026-06-10 13:10',
  }
];

const activeTasks = [
  {
    id: 'active-1',
    title: 'Generate code plan for AI dashboard',
    agent: 'coder',
    step: 'Processing request',
    progress: 64,
    startedAt: '2026-06-11 09:12',
  }
];

const projects = [
  { id: 'project-1', name: 'Jarvis Desktop Assistant', description: 'A desktop AI agent interface with voice control and automation workflows.', status: 'In Progress', progress: 72, updated: '2 minutes ago' },
  { id: 'project-2', name: 'AI Workplace Dashboard', description: 'A premium AI command center for agents, tasks, and subsystems.', status: 'Review', progress: 86, updated: '9 minutes ago' },
  { id: 'project-3', name: 'Mobile Jarvis App', description: 'A companion mobile experience for agent control and notifications.', status: 'Planning', progress: 48, updated: '1 hour ago' },
  { id: 'project-4', name: 'Voice Command System', description: 'A voice-driven interface for smart automation and personal assistant actions.', status: 'Complete', progress: 100, updated: 'Yesterday' }
];

const subsystems = [
  { id: 'subsystem-1', name: 'Voice Engine', status: 'Online', health: 94 },
  { id: 'subsystem-2', name: 'Memory System', status: 'Online', health: 88 },
  { id: 'subsystem-3', name: 'Browser Control', status: 'Offline', health: 42 },
  { id: 'subsystem-4', name: 'Research Engine', status: 'Online', health: 96 },
  { id: 'subsystem-5', name: 'Code Generator', status: 'Online', health: 91 },
  { id: 'subsystem-6', name: 'File Manager', status: 'Online', health: 79 },
  { id: 'subsystem-7', name: 'Automation System', status: 'Online', health: 89 },
  { id: 'subsystem-8', name: 'API Gateway', status: 'Online', health: 85 }
];

function addTask(agentId, title) {
  const agent = agents.find((agent) => agent.id === agentId) || agents[0];
  const task = {
    id: `task-${Date.now()}`,
    title,
    agent: agentId,
    status: 'Active',
    result: 'Awaiting completion from Jarvis process engine.',
    completedAt: null,
    step: 'Queued',
    progress: 12,
    startedAt: new Date().toISOString(),
  };
  activeTasks.unshift(task);
  return task;
}

function getTaskState() {
  return { active: activeTasks, finished: tasks };
}

function generateResearch(topic) {
  return {
    topic,
    overview: `Jarvis research for ${topic} uncovered highly relevant trends in AI adoption, automation, and system orchestration.`,
    keyPoints: [
      `Trend: AI agents are increasingly used for rapid decision-making and workflow planning.`,
      `Opportunity: Integrate voice and automation to reduce manual task handoffs.`,
      `Insight: Cross-system intelligence provides better project visibility and faster delivery.`
    ],
    opportunities: [
      'Build a smart agent pipeline for research-to-action tasks.',
      'Implement a subsystem status dashboard for health monitoring.',
      'Use analytics to refine AI agent recommendations.'
    ],
    risks: [
      'Agent overload can create noisy task signals.',
      'Lack of transparency may reduce trust in automations.',
      'System integration can add latency if not optimized.'
    ],
    nextSteps: [
      'Define a priority research agenda for the next sprint.',
      'Create sample outputs for two AI agent workflows.',
      'Review subsystem health and optimize offline components.'
    ]
  };
}

function generateWrite(topic, format) {
  return {
    topic,
    format,
    hook: `Imagine a future where ${topic} becomes your AI advantage.`,
    intro: `This piece explores how Jarvis-style agents can transform workflows for ${topic}.`,
    mainPoints: [
      `Define the mission and audience for ${topic}.`,
      `Show how AI agents support research, writing, and code generation.`,
      `Highlight the benefits of a centralized AI workplace.`
    ],
    sceneIdeas: [
      'Open with a glowing UI reveal and agent activation.',
      'Show the AI selecting the right agent for the task.',
      'Close with the user reviewing polished task output.'
    ],
    ending: `Wrap up with a strong call to action: launch your own Jarvis Agent Workplace today.`,
    cta: 'Start building your AI command center now.'
  };
}

function generateCodePlan(idea) {
  return {
    idea,
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Express', 'Node.js'],
    fileStructure: [
      'client/src/App.jsx',
      'client/src/components/',
      'client/src/pages/',
      'client/src/styles/index.css',
      'server/index.js',
      'server/data.js'
    ],
    components: ['Sidebar', 'Topbar', 'AgentCard', 'CommandBox', 'TaskTimeline', 'ProjectCard', 'SubsystemCard'],
    endpoints: ['/api/agents', '/api/tasks', '/api/research', '/api/write', '/api/code-plan', '/api/projects', '/api/subsystems'],
    nextSteps: [
      'Build the core dashboard and task flow.',
      'Add page navigation and animated interface elements.',
      'Refine the UI with neon glow and premium motion.',
      'Test the mock API responses and task simulation.'
    ]
  };
}

module.exports = {
  agents,
  tasks,
  projects,
  subsystems,
  addTask,
  getTaskState,
  generateResearch,
  generateWrite,
  generateCodePlan,
};
