import { describe, it, expect, beforeEach } from 'vitest';
import { useStore } from '../store/useStore';

describe('Zustand Store', () => {
  beforeEach(() => {
    useStore.setState({
      tasks: [],
      sessions: [],
      dailyStats: [],
      weeklyStats: [],
      timer: {
        isRunning: false,
        timeLeft: 25 * 60,
        interruptions: 0,
        currentTask: null,
        startTime: null,
      },
    });
  });

  describe('Task Actions', () => {
    it('should add a task', () => {
      const task = { _id: '1', name: '测试任务', completed: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      useStore.getState().addTask(task);
      expect(useStore.getState().tasks).toHaveLength(1);
      expect(useStore.getState().tasks[0]).toEqual(task);
    });

    it('should update a task', () => {
      const task = { _id: '1', name: '测试任务', completed: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      useStore.getState().addTask(task);
      useStore.getState().updateTask({ ...task, completed: true });
      expect(useStore.getState().tasks[0].completed).toBe(true);
    });

    it('should remove a task', () => {
      const task = { _id: '1', name: '测试任务', completed: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      useStore.getState().addTask(task);
      useStore.getState().removeTask('1');
      expect(useStore.getState().tasks).toHaveLength(0);
    });

    it('should set tasks', () => {
      const tasks = [
        { _id: '1', name: '任务1', completed: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { _id: '2', name: '任务2', completed: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      ];
      useStore.getState().setTasks(tasks);
      expect(useStore.getState().tasks).toHaveLength(2);
    });
  });

  describe('Session Actions', () => {
    it('should add a session', () => {
      const session = {
        _id: '1',
        taskId: '1',
        taskName: '测试任务',
        startTime: new Date().toISOString(),
        endTime: new Date().toISOString(),
        duration: 1500,
        interruptions: 0,
        completed: true,
        createdAt: new Date().toISOString(),
      };
      useStore.getState().addSession(session);
      expect(useStore.getState().sessions).toHaveLength(1);
      expect(useStore.getState().sessions[0]).toEqual(session);
    });

    it('should set sessions', () => {
      const sessions = [
        {
          _id: '1',
          taskId: '1',
          taskName: '任务1',
          startTime: new Date().toISOString(),
          endTime: new Date().toISOString(),
          duration: 1500,
          interruptions: 0,
          completed: true,
          createdAt: new Date().toISOString(),
        },
      ];
      useStore.getState().setSessions(sessions);
      expect(useStore.getState().sessions).toHaveLength(1);
    });
  });

  describe('Stats Actions', () => {
    it('should set daily stats', () => {
      const stats = [{ name: '测试任务', value: 25, color: '#EF4444' }];
      useStore.getState().setDailyStats(stats);
      expect(useStore.getState().dailyStats).toEqual(stats);
    });

    it('should set weekly stats', () => {
      const stats = [{ name: '测试任务', value: 100, color: '#EF4444' }];
      useStore.getState().setWeeklyStats(stats);
      expect(useStore.getState().weeklyStats).toEqual(stats);
    });
  });

  describe('Timer Actions', () => {
    it('should start timer', () => {
      useStore.getState().startTimer();
      expect(useStore.getState().timer.isRunning).toBe(true);
      expect(useStore.getState().timer.startTime).toBeInstanceOf(Date);
    });

    it('should pause timer', () => {
      useStore.getState().startTimer();
      useStore.getState().pauseTimer();
      expect(useStore.getState().timer.isRunning).toBe(false);
    });

    it('should reset timer', () => {
      useStore.getState().startTimer();
      useStore.getState().incrementInterruptions();
      useStore.getState().resetTimer();
      expect(useStore.getState().timer.isRunning).toBe(false);
      expect(useStore.getState().timer.timeLeft).toBe(25 * 60);
      expect(useStore.getState().timer.interruptions).toBe(0);
    });

    it('should decrement time', () => {
      useStore.getState().decrementTime();
      expect(useStore.getState().timer.timeLeft).toBe(25 * 60 - 1);
    });

    it('should not decrement time below 0', () => {
      useStore.setState({
        timer: { ...useStore.getState().timer, timeLeft: 0 },
      });
      useStore.getState().decrementTime();
      expect(useStore.getState().timer.timeLeft).toBe(0);
    });

    it('should increment interruptions', () => {
      useStore.getState().incrementInterruptions();
      expect(useStore.getState().timer.interruptions).toBe(1);
    });

    it('should set current task', () => {
      const task = { _id: '1', name: '测试任务', completed: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      useStore.getState().setCurrentTask(task);
      expect(useStore.getState().timer.currentTask).toEqual(task);
    });
  });
});
