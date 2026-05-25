import Task from '../models/Task';
import type { ITask } from '../models/Task';

export const taskService = {
  async getAll(): Promise<ITask[]> {
    return Task.find().sort({ createdAt: -1 });
  },

  async create(name: string): Promise<ITask> {
    if (!name || name.trim() === '') {
      throw new Error('任务名称不能为空');
    }
    const task = new Task({ name: name.trim() });
    return task.save();
  },

  async update(id: string, data: { name?: string; completed?: boolean }): Promise<ITask> {
    const task = await Task.findById(id);
    if (!task) {
      throw new Error('任务不存在');
    }
    
    if (data.name !== undefined) {
      task.name = data.name.trim();
    }
    if (data.completed !== undefined) {
      task.completed = data.completed;
    }
    
    return task.save();
  },

  async delete(id: string): Promise<void> {
    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      throw new Error('任务不存在');
    }
  },

  async getById(id: string): Promise<ITask | null> {
    return Task.findById(id);
  },
};

export default taskService;
