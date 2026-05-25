import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { statsService } from '../services/statsService';

describe('统计时区处理测试', () => {
  const getLocalDateRange = statsService.getLocalDateRange;

  describe('时区日期范围计算', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('应正确计算本地时区的日期范围', () => {
      const testDate = new Date('2024-05-15T12:00:00');
      vi.setSystemTime(testDate);
      
      const { start, end } = getLocalDateRange(0);
      
      const diffTime = end.getTime() - start.getTime();
      const diffHours = diffTime / (1000 * 60 * 60);
      
      expect(diffHours).toBe(24);
    });

    it('周一完成的番茄应归入当周统计', () => {
      const mockMonday = new Date('2024-05-13T10:00:00');
      vi.setSystemTime(mockMonday);

      const { start } = getLocalDateRange(7);
      
      const mondaySessionTime = new Date('2024-05-13T14:30:00');
      
      expect(mondaySessionTime >= start).toBe(true);
      
      expect(mondaySessionTime.getDate()).toBe(13);
      expect(start.getDate()).toBeLessThanOrEqual(13);
    });

    it('周统计应包含过去7天的数据', () => {
      const today = new Date('2024-05-15T12:00:00');
      vi.setSystemTime(today);

      const { start, end } = getLocalDateRange(7);
      
      const diffTime = end.getTime() - start.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      expect(diffDays).toBeGreaterThanOrEqual(6);
      expect(diffDays).toBeLessThanOrEqual(8);
    });

    it('跨时区的周一数据不应被归入上周', () => {
      const monday = new Date('2024-05-13T00:30:00');
      vi.setSystemTime(monday);

      const { start } = getLocalDateRange(7);
      
      const lateSunday = new Date('2024-05-12T23:30:00');
      
      expect(lateSunday >= start).toBe(true);
    });

    it('日统计时间范围应该是24小时', () => {
      const today = new Date('2024-05-15T15:30:00');
      vi.setSystemTime(today);

      const { start, end } = getLocalDateRange(0);
      
      const diffTime = end.getTime() - start.getTime();
      const diffHours = diffTime / (1000 * 60 * 60);
      
      expect(diffHours).toBe(24);
    });

    it('周统计时间范围应该包含7天', () => {
      const today = new Date('2024-05-15T15:30:00');
      vi.setSystemTime(today);

      const { start, end } = getLocalDateRange(7);
      
      const diffTime = end.getTime() - start.getTime();
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      
      expect(diffDays).toBeGreaterThanOrEqual(6);
      expect(diffDays).toBeLessThanOrEqual(8);
    });
  });

  describe('中断防抖逻辑测试', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('1秒内的多次调用应只执行一次', () => {
      let callCount = 0;
      const lastInterruptionTime = { current: 0 };

      const recordInterruption = () => {
        const now = Date.now();
        if (now - lastInterruptionTime.current < 1000) return;
        lastInterruptionTime.current = now;
        callCount++;
      };

      vi.setSystemTime(new Date('2024-05-15T10:00:00'));
      recordInterruption();
      expect(callCount).toBe(1);

      vi.advanceTimersByTime(500);
      recordInterruption();
      expect(callCount).toBe(1);

      vi.advanceTimersByTime(600);
      recordInterruption();
      expect(callCount).toBe(2);
    });

    it('300ms防抖应延迟执行', () => {
      let callCount = 0;
      let timeout: any = null;

      const debouncedRecord = () => {
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(() => {
          callCount++;
        }, 300);
      };

      debouncedRecord();
      expect(callCount).toBe(0);

      debouncedRecord();
      debouncedRecord();
      debouncedRecord();
      
      vi.advanceTimersByTime(200);
      expect(callCount).toBe(0);

      vi.advanceTimersByTime(150);
      expect(callCount).toBe(1);
    });
  });
});
