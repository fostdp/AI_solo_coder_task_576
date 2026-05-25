import { create } from 'zustand';
import type { Task, Session, StatsData } from '../../shared/types';

interface TimerState {
  isRunning: boolean;
  timeLeft: number;
  interruptions: number;
  currentTask: Task | null;
  startTime: Date | null;
}

interface AppState {
  tasks: Task[];
  sessions: Session[];
  dailyStats: StatsData[];
  weeklyStats: StatsData[];
  timer: TimerState;
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  removeTask: (id: string) => void;
  setSessions: (sessions: Session[]) => void;
  addSession: (session: Session) => void;
  setDailyStats: (stats: StatsData[]) => void;
  setWeeklyStats: (stats: StatsData[]) => void;
  setCurrentTask: (task: Task | null) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  decrementTime: () => void;
  incrementInterruptions: () => void;
}

const POMODORO_DURATION = 25 * 60;

export const useStore = create<AppState>((set) => ({
  tasks: [],
  sessions: [],
  dailyStats: [],
  weeklyStats: [],
  timer: {
    isRunning: false,
    timeLeft: POMODORO_DURATION,
    interruptions: 0,
    currentTask: null,
    startTime: null,
  },

  setTasks: (tasks) => set({ tasks }),
  addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
  updateTask: (task) => set((state) => ({
    tasks: state.tasks.map((t) => (t._id === task._id ? task : t)),
  })),
  removeTask: (id) => set((state) => ({
    tasks: state.tasks.filter((t) => t._id !== id),
  })),

  setSessions: (sessions) => set({ sessions }),
  addSession: (session) => set((state) => ({
    sessions: [session, ...state.sessions],
  })),

  setDailyStats: (stats) => set({ dailyStats: stats }),
  setWeeklyStats: (stats) => set({ weeklyStats: stats }),

  setCurrentTask: (task) => set((state) => ({
    timer: { ...state.timer, currentTask: task },
  })),

  startTimer: () => set((state) => ({
    timer: {
      ...state.timer,
      isRunning: true,
      startTime: new Date(),
    },
  })),

  pauseTimer: () => set((state) => ({
    timer: { ...state.timer, isRunning: false },
  })),

  resetTimer: () => set((state) => ({
    timer: {
      isRunning: false,
      timeLeft: POMODORO_DURATION,
      interruptions: 0,
      currentTask: state.timer.currentTask,
      startTime: null,
    },
  })),

  decrementTime: () => set((state) => ({
    timer: {
      ...state.timer,
      timeLeft: Math.max(0, state.timer.timeLeft - 1),
    },
  })),

  incrementInterruptions: () => set((state) => ({
    timer: {
      ...state.timer,
      interruptions: state.timer.interruptions + 1,
    },
  })),
}));

export default useStore;
