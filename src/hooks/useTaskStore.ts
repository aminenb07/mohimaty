import { useState, useEffect, useCallback } from 'react';
import type { Task, Column, Priority, SubTask } from '../types';
import { createSeedTasks } from '../utils/seedData';

const STORAGE_KEY = 'mohimaty-tasks';
const STREAK_KEY = 'mohimaty-streak';
const SEEDED_KEY = 'mohimaty-seeded';

interface StreakData {
    count: number;
    lastCompletedDate: string;
}

function loadTasks(): Task[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw) as Task[];
            // Migrate old tasks missing new fields
            return parsed.map(t => ({
                ...t,
                priority: t.priority || 'none',
                notes: t.notes || '',
                subtasks: t.subtasks || [],
            }));
        }
        // First launch — seed data
        if (!localStorage.getItem(SEEDED_KEY)) {
            const seed = createSeedTasks();
            localStorage.setItem(SEEDED_KEY, 'true');
            localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
            return seed;
        }
        return [];
    } catch {
        return [];
    }
}

function loadStreak(): StreakData {
    try {
        const raw = localStorage.getItem(STREAK_KEY);
        return raw ? JSON.parse(raw) : { count: 0, lastCompletedDate: '' };
    } catch {
        return { count: 0, lastCompletedDate: '' };
    }
}

function getToday(): string {
    return new Date().toISOString().split('T')[0];
}

export function useTaskStore() {
    const [tasks, setTasks] = useState<Task[]>(loadTasks);
    const [streak, setStreak] = useState<StreakData>(loadStreak);

    // Persist tasks
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    // Persist streak
    useEffect(() => {
        localStorage.setItem(STREAK_KEY, JSON.stringify(streak));
    }, [streak]);

    const addTask = useCallback((title: string, tags: string[], column: Column = 'backlog', priority: Priority = 'none') => {
        const newTask: Task = {
            id: crypto.randomUUID(),
            title,
            tags,
            column,
            isHighlight: false,
            priority,
            notes: '',
            subtasks: [],
            createdAt: new Date().toISOString(),
        };
        setTasks(prev => [newTask, ...prev]);
    }, []);

    const deleteTask = useCallback((id: string) => {
        setTasks(prev => prev.filter(t => t.id !== id));
    }, []);

    const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
        setTasks(prev =>
            prev.map(t => (t.id === id ? { ...t, ...updates } : t))
        );
    }, []);

    const toggleSubtask = useCallback((taskId: string, subtaskId: string) => {
        setTasks(prev =>
            prev.map(t => {
                if (t.id !== taskId) return t;
                return {
                    ...t,
                    subtasks: t.subtasks.map((st: SubTask) =>
                        st.id === subtaskId ? { ...st, completed: !st.completed } : st
                    ),
                };
            })
        );
    }, []);

    const addSubtask = useCallback((taskId: string, title: string) => {
        setTasks(prev =>
            prev.map(t => {
                if (t.id !== taskId) return t;
                return {
                    ...t,
                    subtasks: [...t.subtasks, { id: crypto.randomUUID(), title, completed: false }],
                };
            })
        );
    }, []);

    const moveTask = useCallback((id: string, toColumn: Column) => {
        setTasks(prev =>
            prev.map(t => {
                if (t.id !== id) return t;
                const updates: Partial<Task> = { column: toColumn };
                if (toColumn === 'done' && t.column !== 'done') {
                    updates.completedAt = new Date().toISOString();
                }
                if (toColumn !== 'done') {
                    updates.completedAt = undefined;
                }
                return { ...t, ...updates };
            })
        );
    }, []);

    const completeTask = useCallback((id: string) => {
        setTasks(prev =>
            prev.map(t =>
                t.id === id
                    ? { ...t, column: 'done' as Column, completedAt: new Date().toISOString() }
                    : t
            )
        );
        // Update streak
        const today = getToday();
        setStreak(prev => {
            if (prev.lastCompletedDate === today) return prev;
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];
            if (prev.lastCompletedDate === yesterdayStr) {
                return { count: prev.count + 1, lastCompletedDate: today };
            }
            return { count: 1, lastCompletedDate: today };
        });
    }, []);

    const setHighlight = useCallback((id: string) => {
        setTasks(prev =>
            prev.map(t => ({
                ...t,
                isHighlight: t.id === id ? !t.isHighlight : false,
            }))
        );
    }, []);

    const reorderTasks = useCallback((activeId: string, overId: string, overColumn: Column) => {
        setTasks(prev => {
            const activeIndex = prev.findIndex(t => t.id === activeId);
            if (activeIndex === -1) return prev;

            const updated = [...prev];
            const [movedTask] = updated.splice(activeIndex, 1);
            movedTask.column = overColumn;

            if (overColumn === 'done' && movedTask.completedAt === undefined) {
                movedTask.completedAt = new Date().toISOString();
            }
            if (overColumn !== 'done') {
                movedTask.completedAt = undefined;
            }

            const overIndex = updated.findIndex(t => t.id === overId);
            if (overIndex !== -1) {
                updated.splice(overIndex, 0, movedTask);
            } else {
                updated.push(movedTask);
            }

            return updated;
        });
    }, []);

    // Derived state
    const todayTasks = tasks.filter(t => t.column === 'today');
    const doneTasks = tasks.filter(t => t.column === 'done');
    const backlogTasks = tasks.filter(t => t.column === 'backlog');
    const highlight = tasks.find(t => t.isHighlight && (t.column === 'today' || t.column === 'backlog'));

    const todayTotal = todayTasks.length + doneTasks.filter(t => {
        const today = getToday();
        return t.completedAt?.startsWith(today);
    }).length;

    const todayCompleted = doneTasks.filter(t => {
        const today = getToday();
        return t.completedAt?.startsWith(today);
    }).length;

    const progress = todayTotal > 0 ? Math.round((todayCompleted / todayTotal) * 100) : 0;

    return {
        tasks,
        todayTasks,
        doneTasks,
        backlogTasks,
        highlight,
        streak: streak.count,
        progress,
        todayCompleted,
        todayTotal,
        addTask,
        deleteTask,
        updateTask,
        toggleSubtask,
        addSubtask,
        moveTask,
        completeTask,
        setHighlight,
        reorderTasks,
    };
}
