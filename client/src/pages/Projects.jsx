import { useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard';

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('/api/projects').then((res) => res.json()).then((data) => setProjects(data.projects || []));
  }, []);

  return (
    <div className="space-y-8">
      <section className="glass-card rounded-[2rem] border border-cyan-400/10 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Projects</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Mission pipeline</h1>
        <p className="mt-4 text-slate-300">Inspect the progress of your premium AI initiatives and review the status of each Jarvis project.</p>
      </section>
      <div className="grid gap-6 xl:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
