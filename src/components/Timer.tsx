import { Play, Pause, RotateCcw, Coffee } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';
import { useStore } from '../store/useStore';
import { formatTime } from '../utils/format';
import type { Task } from '../../shared/types';

const Timer = () => {
  const {
    isRunning,
    timeLeft,
    interruptions,
    currentTask,
    startTimer,
    pauseTimer,
    resetTimer,
    recordInterruption,
  } = useTimer();

  const { tasks, setCurrentTask } = useStore();

  const totalTime = 25 * 60;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const handleStart = () => {
    if (!currentTask && tasks.length > 0) {
      setCurrentTask(tasks[0]);
    }
    startTimer();
  };

  const handleTaskChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const taskId = e.target.value;
    const task = tasks.find((t) => t._id === taskId);
    setCurrentTask(task || null);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 w-full max-w-md">
        <label className="block text-gray-400 text-sm mb-2">当前任务</label>
        <select
          value={currentTask?._id || ''}
          onChange={handleTaskChange}
          disabled={isRunning}
          className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50"
        >
          <option value="">请选择任务</option>
          {tasks.map((task) => (
            <option key={task._id} value={task._id}>
              {task.name}
            </option>
          ))}
        </select>
      </div>

      <div className="relative mb-8">
        <svg width="280" height="280" className="transform -rotate-90">
          <circle
            cx="140"
            cy="140"
            r="120"
            fill="none"
            stroke="#334155"
            strokeWidth="12"
          />
          <circle
            cx="140"
            cy="140"
            r="120"
            fill="none"
            stroke="#EF4444"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl font-bold text-white tracking-wider">
            {formatTime(timeLeft)}
          </span>
          <span className="text-gray-400 mt-2">
            {isRunning ? '专注中...' : '准备开始'}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={isRunning ? pauseTimer : handleStart}
          className={`flex items-center space-x-2 px-8 py-4 rounded-full text-white font-semibold text-lg transition-all transform hover:scale-105 ${
            isRunning
              ? 'bg-amber-500 hover:bg-amber-600'
              : 'bg-red-500 hover:bg-red-600'
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="w-6 h-6" />
              <span>暂停</span>
            </>
          ) : (
            <>
              <Play className="w-6 h-6" />
              <span>开始</span>
            </>
          )}
        </button>

        <button
          onClick={resetTimer}
          disabled={isRunning}
          className="flex items-center space-x-2 px-6 py-4 rounded-full bg-slate-700 text-white font-semibold transition-all hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RotateCcw className="w-5 h-5" />
          <span>重置</span>
        </button>
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={recordInterruption}
          disabled={!isRunning}
          className="flex items-center space-x-2 px-5 py-3 rounded-lg bg-slate-700 text-amber-400 transition-all hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Coffee className="w-5 h-5" />
          <span>记录中断</span>
        </button>
        <div className="text-gray-400">
          中断次数: <span className="text-amber-400 font-bold">{interruptions}</span>
        </div>
      </div>
    </div>
  );
};

export default Timer;
