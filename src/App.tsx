import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import TimerPage from './pages/TimerPage';
import TasksPage from './pages/TasksPage';
import HistoryPage from './pages/HistoryPage';
import StatsPage from './pages/StatsPage';
import { useStore } from './store/useStore';
import { taskApi, sessionApi } from './utils/api';

function App() {
  const setTasks = useStore((state) => state.setTasks);
  const setSessions = useStore((state) => state.setSessions);

  useEffect(() => {
    const fetchInitialData = async () => {
      const tasksRes = await taskApi.getAll();
      if (tasksRes.success && tasksRes.data) {
        setTasks(tasksRes.data);
      }

      const sessionsRes = await sessionApi.getAll();
      if (sessionsRes.success && sessionsRes.data) {
        setSessions(sessionsRes.data);
      }
    };

    fetchInitialData();
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-slate-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<TimerPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
