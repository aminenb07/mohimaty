import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Habit } from '../types';
import { createSeedHabits } from '../utils/seedData';

const STORAGE_KEY = 'mohimaty-habits';
const SEEDED_KEY = 'mohimaty-habits-seeded';

function getInitialHabits(): Habit[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
        if (!localStorage.getItem(SEEDED_KEY)) {
            const seed = createSeedHabits();
            localStorage.setItem(SEEDED_KEY, 'true');
            return seed;
        }
        return [];
    } catch {
        return [];
    }
}

function getToday(): string {
    return new Date().toISOString().split('T')[0];
}

function getStreak(completedDates: string[]): number {
    if (completedDates.length === 0) return 0;

    const sorted = [...completedDates].sort().reverse();
    const today = getToday();

    // Must include today or yesterday to have an active streak
    if (sorted[0] !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (sorted[0] !== yesterday.toISOString().split('T')[0]) return 0;
    }

    let streak = 1;
    for (let i = 1; i < sorted.length; i++) {
        const current = new Date(sorted[i - 1]);
        const previous = new Date(sorted[i]);
        const diff = (current.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24);
        if (Math.round(diff) === 1) {
            streak++;
        } else {
            break;
        }
    }
    return streak;
}

export function useHabits() {
    const [habits, setHabits] = useLocalStorage<Habit[]>(STORAGE_KEY, getInitialHabits());

    const addHabit = useCallback((title: string, color: string) => {
        const newHabit: Habit = {
            id: crypto.randomUUID(),
            title,
            color,
            completedDates: [],
            createdAt: new Date().toISOString(),
        };
        setHabits(prev => [...prev, newHabit]);
    }, [setHabits]);

    const deleteHabit = useCallback((id: string) => {
        setHabits(prev => prev.filter(h => h.id !== id));
    }, [setHabits]);

    const toggleHabitToday = useCallback((id: string) => {
        const today = getToday();
        setHabits(prev =>
            prev.map(h => {
                if (h.id !== id) return h;
                const completed = h.completedDates.includes(today);
                return {
                    ...h,
                    completedDates: completed
                        ? h.completedDates.filter(d => d !== today)
                        : [...h.completedDates, today],
                };
            })
        );
    }, [setHabits]);

    const habitsWithStreaks = habits.map(h => ({
        ...h,
        streak: getStreak(h.completedDates),
        completedToday: h.completedDates.includes(getToday()),
    }));

    const totalCompletedToday = habitsWithStreaks.filter(h => h.completedToday).length;

    return {
        habits: habitsWithStreaks,
        addHabit,
        deleteHabit,
        toggleHabitToday,
        totalCompletedToday,
        totalHabits: habits.length,
    };
}
