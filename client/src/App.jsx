import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import AnimatedBackground from './components/AnimatedBackground';
import Dashboard from './pages/Dashboard';
import Agents from './pages/Agents';
import Projects from './pages/Projects';
import Researcher from './pages/Researcher';
import Writer from './pages/Writer';
import Coder from './pages/Coder';
import FinishedTasks from './pages/FinishedTasks';
import Subsystems from './pages/Subsystems';
import Settings from './pages/Settings';

function App() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      <AnimatedBackground />
      <div className="relative z-20 flex min-h-screen">
        <Sidebar />
        <div className="flex-1">
          <Topbar />
          <main className="mx-auto max-w-[1800px] px-4 pb-10 pt-6 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <Routes location={location} key={location.pathname}>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/agents" element={<Agents />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/researcher" element={<Researcher />} />
                  <Route path="/writer" element={<Writer />} />
                  <Route path="/coder" element={<Coder />} />
                  <Route path="/finished" element={<FinishedTasks />} />
                  <Route path="/subsystems" element={<Subsystems />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
