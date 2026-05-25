import { Request, Response } from 'express';
import { statsService } from '../services/statsService';

export const getDailyStats = async (req: Request, res: Response) => {
  try {
    const data = await statsService.getDailyStats();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取每日统计失败' });
  }
};

export const getWeeklyStats = async (req: Request, res: Response) => {
  try {
    const data = await statsService.getWeeklyStats();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取每周统计失败' });
  }
};
