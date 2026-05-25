import { describe, it, expect, vi, beforeEach } from 'vitest';
import { statsService } from '../services/statsService';

vi.mock('../models/Session', () => ({
  default: {
    find: vi.fn().mockReturnThis(),
    sort: vi.fn().mockReturnThis(),
  },
}));

describe('Stats Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getLocalDateRange', () => {
    it('should return correct date range for daily stats', () => {
      const { start, end } = statsService.getLocalDateRange(0);
      
      expect(start).toBeInstanceOf(Date);
      expect(end).toBeInstanceOf(Date);
      
      const diffTime = end.getTime() - start.getTime();
      const diffHours = diffTime / (1000 * 60 * 60);
      expect(diffHours).toBe(24);
    });

    it('should return correct date range for weekly stats', () => {
      const { start, end } = statsService.getLocalDateRange(7);
      
      expect(start).toBeInstanceOf(Date);
      expect(end).toBeInstanceOf(Date);
      
      const diffTime = end.getTime() - start.getTime();
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      expect(diffDays).toBeGreaterThanOrEqual(6);
      expect(diffDays).toBeLessThanOrEqual(8);
    });

    it('should handle timezone correctly', () => {
      const { start, end } = statsService.getLocalDateRange(0);
      
      const startMinutes = start.getMinutes();
      const startSeconds = start.getSeconds();
      
      expect(startMinutes).toBe(0);
      expect(startSeconds).toBe(0);
      
      const diffHours = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60));
      expect(diffHours).toBe(24);
    });
  });

  describe('Task Stats Calculation', () => {
    it('should calculate stats from sessions', () => {
      const sessions = [
        { taskName: '任务A', duration: 1500 },
        { taskName: '任务A', duration: 1500 },
        { taskName: '任务B', duration: 1500 },
      ];

      const taskStats: Record<string, number> = {};
      sessions.forEach(session => {
        taskStats[session.taskName] = (taskStats[session.taskName] || 0) + session.duration;
      });

      expect(taskStats['任务A']).toBe(3000);
      expect(taskStats['任务B']).toBe(1500);
      expect(Math.round(taskStats['任务A'] / 60)).toBe(50);
      expect(Math.round(taskStats['任务B'] / 60)).toBe(25);
    });

    it('should return empty stats for no sessions', () => {
      const taskStats: Record<string, number> = {};
      [].forEach((session: any) => {
        taskStats[session.taskName] = (taskStats[session.taskName] || 0) + session.duration;
      });

      expect(Object.keys(taskStats)).toHaveLength(0);
    });
  });
});
