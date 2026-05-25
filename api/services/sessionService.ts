import Session from '../models/Session';
import type { ISession } from '../models/Session';

interface CreateSessionData {
  taskId: string;
  taskName: string;
  startTime: string;
  endTime: string;
  duration: number;
  interruptions: number;
  completed?: boolean;
}

export const sessionService = {
  async getAll(taskId?: string): Promise<ISession[]> {
    const query = taskId ? { taskId } : {};
    return Session.find(query).sort({ createdAt: -1 });
  },

  async create(data: CreateSessionData): Promise<ISession> {
    const { taskId, taskName, startTime, endTime, duration, interruptions, completed } = data;

    if (!taskId || !taskName || !startTime || !endTime || duration === undefined) {
      throw new Error('缺少必要参数');
    }

    const session = new Session({
      taskId,
      taskName,
      startTime,
      endTime,
      duration,
      interruptions: interruptions || 0,
      completed: completed !== undefined ? completed : true,
    });

    return session.save();
  },

  async getById(id: string): Promise<ISession | null> {
    return Session.findById(id);
  },

  async getByTaskId(taskId: string): Promise<ISession[]> {
    return Session.find({ taskId }).sort({ createdAt: -1 });
  },
};

export default sessionService;
