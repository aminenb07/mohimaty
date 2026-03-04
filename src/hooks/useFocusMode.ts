import { useState, useEffect, useCallback, useRef } from 'react';

type TimerMode = 'work' | 'break';

const WORK_DURATION = 25 * 60;
const BREAK_DURATION = 5 * 60;

export function useFocusMode() {
    const [isActive, setIsActive] = useState(false);
    const [focusTaskId, setFocusTaskId] = useState<string | null>(null);
    const [timerMode, setTimerMode] = useState<TimerMode>('work');
    const [timeLeft, setTimeLeft] = useState(WORK_DURATION);
    const [isRunning, setIsRunning] = useState(false);
    const [sessionCount, setSessionCount] = useState(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Timer countdown
    useEffect(() => {
        if (!isRunning) {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
            return;
        }

        intervalRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setTimerMode(m => {
                        const next = m === 'work' ? 'break' : 'work';
                        setTimeLeft(next === 'work' ? WORK_DURATION : BREAK_DURATION);
                        if (m === 'work') {
                            // Completed a work session
                            setSessionCount(c => c + 1);
                        }
                        return next;
                    });
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isRunning]);

    const enterFocusMode = useCallback((taskId: string) => {
        setIsActive(true);
        setFocusTaskId(taskId);
        setTimerMode('work');
        setTimeLeft(WORK_DURATION);
        setIsRunning(false);
        setSessionCount(0);
    }, []);

    const exitFocusMode = useCallback(() => {
        setIsActive(false);
        setFocusTaskId(null);
        setIsRunning(false);
        setTimerMode('work');
        setTimeLeft(WORK_DURATION);
    }, []);

    const startTimer = useCallback(() => setIsRunning(true), []);
    const pauseTimer = useCallback(() => setIsRunning(false), []);

    const resetTimer = useCallback(() => {
        setIsRunning(false);
        setTimeLeft(timerMode === 'work' ? WORK_DURATION : BREAK_DURATION);
    }, [timerMode]);

    const switchToBreak = useCallback(() => {
        setTimerMode('break');
        setTimeLeft(BREAK_DURATION);
        setIsRunning(false);
    }, []);

    const totalDuration = timerMode === 'work' ? WORK_DURATION : BREAK_DURATION;
    const progressPercent = ((totalDuration - timeLeft) / totalDuration) * 100;

    return {
        isActive,
        focusTaskId,
        timerMode,
        timeLeft,
        isRunning,
        progressPercent,
        sessionCount,
        enterFocusMode,
        exitFocusMode,
        startTimer,
        pauseTimer,
        resetTimer,
        switchToBreak,
    };
}
