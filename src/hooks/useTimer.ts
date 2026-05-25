import { useEffect, useCallback, useRef } from 'react';
import { useStore } from '../store/useStore';
import { sessionApi } from '../utils/api';
import { debounce } from '../utils/format';
import type { Session } from '../../shared/types';

export const useTimer = () => {
  const {
    timer,
    startTimer,
    pauseTimer,
    resetTimer,
    decrementTime,
    incrementInterruptions,
    addSession,
  } = useStore();

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastInterruptionTime = useRef<number>(0);
  const isMountedRef = useRef<boolean>(true);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleComplete = useCallback(async () => {
    pauseTimer();

    if (timer.currentTask && timer.startTime && isMountedRef.current) {
      const endTime = new Date();
      const duration = 25 * 60;

      const sessionData: Omit<Session, '_id' | 'createdAt'> = {
        taskId: timer.currentTask._id,
        taskName: timer.currentTask.name,
        startTime: timer.startTime.toISOString(),
        endTime: endTime.toISOString(),
        duration,
        interruptions: timer.interruptions,
        completed: true,
      };

      const response = await sessionApi.create(sessionData);
      if (response.success && response.data && isMountedRef.current) {
        addSession(response.data);
      }
    }

    if (isMountedRef.current) {
      resetTimer();
    }
  }, [timer.currentTask, timer.startTime, timer.interruptions]);

  useEffect(() => {
    isMountedRef.current = true;

    if (timer.isRunning && timer.timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        if (isMountedRef.current) {
          decrementTime();
        }
      }, 1000);
    } else if (timer.timeLeft === 0 && timer.isRunning) {
      handleComplete();
    }

    return () => {
      isMountedRef.current = false;
      
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
        debounceRef.current = null;
      }
    };
  }, [timer.isRunning, timer.timeLeft]);

  const handleInterruption = useCallback(() => {
    if (!timer.isRunning || !isMountedRef.current) return;

    const now = Date.now();
    if (now - lastInterruptionTime.current < 1000) return;

    lastInterruptionTime.current = now;
    incrementInterruptions();
  }, [timer.isRunning]);

  const recordInterruption = useCallback(
    debounce(handleInterruption, 300),
    [handleInterruption]
  );

  return {
    isRunning: timer.isRunning,
    timeLeft: timer.timeLeft,
    interruptions: timer.interruptions,
    currentTask: timer.currentTask,
    startTimer,
    pauseTimer,
    resetTimer,
    recordInterruption,
  };
};
