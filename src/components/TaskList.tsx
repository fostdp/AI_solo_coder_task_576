import { Check, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { taskApi } from '../utils/api';
import type { Task } from '../../shared/types';

const TaskList = () => {
  const { tasks, updateTask, removeTask } = useStore();

  const handleToggleComplete = async (task: Task) => {
    const response = await taskApi.update(task._id, { completed: !task.completed });
    if (response.success && response.data) {
      updateTask(response.data);
    }
  };

  const handleDelete = async (id: string) => {
    const response = await taskApi.delete(id);
    if (response.success) {
      removeTask(id);
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">暂无任务，请添加新任务开始专注</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task._id}
          className={`flex items-center justify-between p-4 rounded-lg transition-all ${
            task.completed
              ? 'bg-slate-700/50 border border-slate-600'
              : 'bg-slate-700 border border-slate-600 hover:border-slate-500'
          }`}
        >
          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleToggleComplete(task)}
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                task.completed
                  ? 'bg-green-500 border-green-500'
                  : 'border-slate-500 hover:border-green-500'
              }`}
            >
              {task.completed && <Check className="w-4 h-4 text-white" />}
            </button>
            <span
              className={`text-lg ${
                task.completed ? 'text-gray-500 line-through' : 'text-white'
              }`}
            >
              {task.name}
            </span>
          </div>
          <button
            onClick={() => handleDelete(task._id)}
            className="p-2 text-gray-400 hover:text-red-400 transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
