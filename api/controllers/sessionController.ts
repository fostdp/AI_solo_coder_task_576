import { Request, Response } from 'express';
import { sessionService } from '../services/sessionService';

export const getSessions = async (req: Request, res: Response) => {
  try {
    const { taskId } = req.query;
    const sessions = await sessionService.getAll(taskId as string | undefined);
    res.json({ success: true, data: sessions });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取专注记录失败' });
  }
};

export const createSession = async (req: Request, res: Response) => {
  try {
    const session = await sessionService.create(req.body);
    res.status(201).json({ success: true, data: session });
  } catch (error) {
    if (error instanceof Error && error.message === '缺少必要参数') {
      return res.status(400).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: '创建专注记录失败' });
  }
};
