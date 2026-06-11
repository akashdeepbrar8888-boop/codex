const express = require('express');
const cors = require('cors');
const { agents, tasks, projects, subsystems, addTask, getTaskState, generateResearch, generateWrite, generateCodePlan } = require('./data');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'Jarvis Agent Workplace API is running' });
});

app.get('/api/agents', (req, res) => {
  res.json({ agents });
});

app.get('/api/tasks', (req, res) => {
  res.json(getTaskState());
});

app.post('/api/tasks', (req, res) => {
  const { agentId, task } = req.body;
  if (!agentId || !task) {
    return res.status(400).json({ error: 'agentId and task are required' });
  }
  const newTask = addTask(agentId, task);
  res.json({ task: newTask });
});

app.post('/api/research', (req, res) => {
  const { topic } = req.body;
  if (!topic) return res.status(400).json({ error: 'Topic is required' });
  res.json(generateResearch(topic));
});

app.post('/api/write', (req, res) => {
  const { topic, format } = req.body;
  if (!topic) return res.status(400).json({ error: 'Topic is required' });
  res.json(generateWrite(topic, format));
});

app.post('/api/code-plan', (req, res) => {
  const { idea } = req.body;
  if (!idea) return res.status(400).json({ error: 'Idea is required' });
  res.json(generateCodePlan(idea));
});

app.get('/api/projects', (req, res) => {
  res.json({ projects });
});

app.get('/api/subsystems', (req, res) => {
  res.json({ subsystems });
});

const port = parseInt(process.env.PORT, 10) || 5000;

function startServer(currentPort) {
  const serverInstance = app.listen(currentPort, () => {
    console.log(`Jarvis API listening on http://localhost:${currentPort}`);
  });

  serverInstance.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      const nextPort = currentPort + 1;
      console.warn(`Port ${currentPort} in use, trying ${nextPort}...`);
      startServer(nextPort);
      return;
    }
    throw error;
  });
}

startServer(port);
