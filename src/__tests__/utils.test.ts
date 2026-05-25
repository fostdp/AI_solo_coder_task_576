import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { debounce, formatTime, formatDuration } from '../utils/format';

describe('工具函数测试', () => {
  describe('formatTime', () => {
    it('应正确格式化秒数为分:秒', () => {
      expect(formatTime(0)).toBe('00:00');
      expect(formatTime(59)).toBe('00:59');
      expect(formatTime(60)).toBe('01:00');
      expect(formatTime(1500)).toBe('25:00');
      expect(formatTime(3600)).toBe('60:00');
    });
  });

  describe('formatDuration', () => {
    it('应正确格式化持续时间', () => {
      expect(formatDuration(30)).toBe('30秒');
      expect(formatDuration(60)).toBe('1分');
      expect(formatDuration(90)).toBe('1分30秒');
      expect(formatDuration(1500)).toBe('25分');
    });
  });

  describe('debounce 防抖函数', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('延迟执行函数', () => {
      const mockFn = vi.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn();
      expect(mockFn).not.toHaveBeenCalled();

      vi.advanceTimersByTime(299);
      expect(mockFn).not.toHaveBeenCalled();

      vi.advanceTimersByTime(1);
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('快速连续调用应只执行一次', () => {
      const mockFn = vi.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn();
      debouncedFn();
      debouncedFn();
      debouncedFn();
      debouncedFn();

      vi.advanceTimersByTime(300);
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('保留最后一次调用的参数', () => {
      const mockFn = vi.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn('first');
      debouncedFn('second');
      debouncedFn('third');

      vi.advanceTimersByTime(300);
      expect(mockFn).toHaveBeenCalledTimes(1);
      expect(mockFn).toHaveBeenCalledWith('third');
    });

    it('多次调用间隔超过等待时间应分别执行', () => {
      const mockFn = vi.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn('call1');
      vi.advanceTimersByTime(300);
      expect(mockFn).toHaveBeenCalledTimes(1);
      expect(mockFn).toHaveBeenCalledWith('call1');

      debouncedFn('call2');
      vi.advanceTimersByTime(300);
      expect(mockFn).toHaveBeenCalledTimes(2);
      expect(mockFn).toHaveBeenCalledWith('call2');
    });

    it('清除之前的定时器', () => {
      const mockFn = vi.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn();
      vi.advanceTimersByTime(200);
      
      debouncedFn();
      vi.advanceTimersByTime(200);
      expect(mockFn).not.toHaveBeenCalled();

      vi.advanceTimersByTime(100);
      expect(mockFn).toHaveBeenCalledTimes(1);
    });
  });
});
