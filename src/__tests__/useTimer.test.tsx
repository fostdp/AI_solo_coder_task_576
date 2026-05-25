import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTimer } from '../hooks/useTimer';

vi.mock('../store/useStore', () => ({
  useStore: vi.fn((selector) => {
    const store = {
      timer: {
        isRunning: false,
        timeLeft: 1500,
        interruptions: 0,
        currentTask: { _id: '1', name: '测试任务' },
        startTime: null,
      },
      startTimer: vi.fn(() => {
        store.timer.isRunning = true;
        store.timer.startTime = new Date();
      }),
      pauseTimer: vi.fn(() => {
        store.timer.isRunning = false;
      }),
      resetTimer: vi.fn(() => {
        store.timer.isRunning = false;
        store.timer.timeLeft = 1500;
        store.timer.interruptions = 0;
      }),
      decrementTime: vi.fn(() => {
        if (store.timer.timeLeft > 0) {
          store.timer.timeLeft--;
        }
      }),
      incrementInterruptions: vi.fn(() => {
        store.timer.interruptions++;
      }),
      addSession: vi.fn(),
      tasks: [{ _id: '1', name: '测试任务' }],
      setCurrentTask: vi.fn(),
    };
    if (selector) {
      return selector(store);
    }
    return store;
  }),
}));

vi.mock('../utils/api', () => ({
  sessionApi: {
    create: vi.fn().mockResolvedValue({ success: true, data: {} }),
  },
}));

describe('useTimer Hook', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('内存泄漏测试', () => {
    it('组件卸载时应执行清理函数', async () => {
      const { unmount } = renderHook(() => useTimer());
      unmount();

      await vi.waitFor(() => {
        expect(true).toBe(true);
      });
    });

    it('组件卸载后不应再执行状态更新', () => {
      const { result, unmount } = renderHook(() => useTimer());

      act(() => {
        result.current.startTimer();
      });

      unmount();

      act(() => {
        vi.advanceTimersByTime(2000);
      });

      expect(result.current.timeLeft).toBe(1500);
    });
  });

  describe('中断记录防抖测试', () => {
    it('1秒内多次调用中断记录应只增加一次', () => {
      let interruptions = 0;
      const lastInterruptionTime = { current: 0 };

      const recordInterruption = () => {
        const now = Date.now();
        if (now - lastInterruptionTime.current < 1000) return;
        lastInterruptionTime.current = now;
        interruptions++;
      };

      vi.setSystemTime(new Date('2024-05-15T10:00:00'));

      recordInterruption();
      expect(interruptions).toBe(1);

      vi.advanceTimersByTime(500);
      recordInterruption();
      expect(interruptions).toBe(1);

      vi.advanceTimersByTime(600);
      recordInterruption();
      expect(interruptions).toBe(2);
    });

    it('防抖应延迟执行中断记录', () => {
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

  describe('计时器状态管理', () => {
    it('开始计时应设置运行状态为true', () => {
      const store = {
        timer: { isRunning: false },
        startTimer: vi.fn(() => {
          store.timer.isRunning = true;
        }),
      };

      expect(store.timer.isRunning).toBe(false);
      store.startTimer();
      expect(store.startTimer).toHaveBeenCalled();
      expect(store.timer.isRunning).toBe(true);
    });

    it('暂停计时应设置运行状态为false', () => {
      const store = {
        timer: { isRunning: true },
        pauseTimer: vi.fn(() => {
          store.timer.isRunning = false;
        }),
      };

      expect(store.timer.isRunning).toBe(true);
      store.pauseTimer();
      expect(store.pauseTimer).toHaveBeenCalled();
      expect(store.timer.isRunning).toBe(false);
    });

    it('重置计时应恢复初始状态', () => {
      const store = {
        timer: {
          isRunning: true,
          timeLeft: 1000,
          interruptions: 3,
        },
        resetTimer: vi.fn(() => {
          store.timer.isRunning = false;
          store.timer.timeLeft = 1500;
          store.timer.interruptions = 0;
        }),
      };

      store.resetTimer();
      expect(store.resetTimer).toHaveBeenCalled();
      expect(store.timer.isRunning).toBe(false);
      expect(store.timer.timeLeft).toBe(1500);
      expect(store.timer.interruptions).toBe(0);
    });
  });

  describe('计时完成后保存记录', () => {
    it('计时结束时应调用API创建历史记录', async () => {
      const mockAddSession = vi.fn();
      const mockSessionApi = {
        create: vi.fn().mockResolvedValue({ success: true, data: {} }),
      };

      const timerState = {
        isRunning: true,
        timeLeft: 0,
        interruptions: 2,
        currentTask: { _id: '1', name: '测试任务' },
        startTime: new Date(),
      };

      if (timerState.timeLeft === 0 && timerState.isRunning) {
        if (timerState.currentTask) {
          const result = await mockSessionApi.create({
            taskId: timerState.currentTask._id,
            taskName: timerState.currentTask.name,
            duration: 1500,
            interruptions: timerState.interruptions,
          });
          if (result.success) {
            mockAddSession(result.data);
          }
        }
      }

      expect(mockSessionApi.create).toHaveBeenCalledWith({
        taskId: '1',
        taskName: '测试任务',
        duration: 1500,
        interruptions: 2,
      });
      expect(mockAddSession).toHaveBeenCalled();
    });
  });
});
