import Session from '../models/Session';
import type { ISession } from '../models/Session';

const getLocalDateRange = (days: number = 0): { start: Date; end: Date } => {
  const now = new Date();
  const timezoneOffset = now.getTimezoneOffset() * 60000;
  
  const localToday = new Date(now.getTime() - timezoneOffset);
  localToday.setHours(0, 0, 0, 0);
  
  const startOfDay = new Date(localToday.getTime() + timezoneOffset);
  
  if (days === 0) {
    const tomorrow = new Date(startOfDay);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return { start: startOfDay, end: tomorrow };
  }
  
  const startOfPeriod = new Date(startOfDay);
  startOfPeriod.setDate(startOfPeriod.getDate() - days + 1);
  
  return { start: startOfPeriod, end: new Date() };
};

interface StatsData {
  name: string;
  value: number;
  color: string;
}

const calculateTaskStats = (sessions: ISession[]): StatsData[] => {
  const taskStats: Record<string, number> = {};
  sessions.forEach(session => {
    taskStats[session.taskName] = (taskStats[session.taskName] || 0) + session.duration;
  });

  const colors = ['#E74C3C', '#3498DB', '#2ECC71', '#F39C12', '#9B59B6', '#1ABC9C', '#E67E22'];
  return Object.entries(taskStats).map(([name, value], index) => ({
    name,
    value: Math.round(value / 60),
    color: colors[index % colors.length],
  }));
};

export const statsService = {
  async getDailyStats(): Promise<StatsData[]> {
    const { start, end } = getLocalDateRange(0);

    const sessions = await Session.find({
      startTime: { $gte: start },
      endTime: { $lt: end },
      completed: true,
    });

    return calculateTaskStats(sessions);
  },

  async getWeeklyStats(): Promise<StatsData[]> {
    const { start, end } = getLocalDateRange(7);

    const sessions = await Session.find({
      startTime: { $gte: start },
      endTime: { $lte: end },
      completed: true,
    });

    return calculateTaskStats(sessions);
  },

  getLocalDateRange,
};

export default statsService;
