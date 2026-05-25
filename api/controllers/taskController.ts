import { Request, Response } from 'express';
import { taskService } from '../services/taskService';

export const getTasks = async (req: Request, res: Response) => {
  try {
    const tasks = await taskService.getAll();
    res.json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取任务列表失败' });
  }
};

export const createTask = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const task = await taskService.create(name);
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    if (error instanceof Error && error.message === '任务名称不能为空') {
      return res.status(400).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: '创建任务失败' });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, completed } = req.body;
    const task = await taskService.update(id, { name, completed });
    res.json({ success: true, data: task });
  } catch (error) {
    if (error instanceof Error && error.message === '任务不存在') {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: '更新任务失败' });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await taskService.delete(id);
    res.json({ success: true, message: '删除任务成功' });
  } catch (error) {
    if (error instanceof Error && error.message === '任务不存在') {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: '删除任务失败' });
  }
};
