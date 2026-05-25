import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

const TasksPage = () => {
  return (
    <div className="min-h-screen bg-slate-900 pt-12 pb-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">任务管理</h1>
          <p className="text-gray-400">管理你的待办任务，高效规划时间</p>
        </div>
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <TaskForm />
          <TaskList />
        </div>
      </div>
    </div>
  );
};

export default TasksPage;
