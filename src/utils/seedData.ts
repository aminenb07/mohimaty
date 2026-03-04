import type { Task, Habit } from '../types';

export function createSeedTasks(): Task[] {
    const now = new Date();
    const today = now.toISOString();

    return [
        {
            id: crypto.randomUUID(),
            title: 'Review quarterly roadmap with team',
            tags: ['Work'],
            column: 'today',
            isHighlight: true,
            priority: 'high',
            notes: 'Prepare the slide deck and sync with Maria before the meeting.',
            subtasks: [
                { id: crypto.randomUUID(), title: 'Draft agenda', completed: true },
                { id: crypto.randomUUID(), title: 'Review analytics dashboard', completed: false },
                { id: crypto.randomUUID(), title: 'Send pre-read to team', completed: false },
            ],
            createdAt: today,
        },
        {
            id: crypto.randomUUID(),
            title: 'Morning run — 5km',
            tags: ['Health'],
            column: 'today',
            isHighlight: false,
            priority: 'medium',
            notes: '',
            subtasks: [],
            createdAt: today,
        },
        {
            id: crypto.randomUUID(),
            title: 'Finish React performance article',
            tags: ['Learning'],
            column: 'today',
            isHighlight: false,
            priority: 'low',
            notes: 'Focus on useMemo, useCallback, and React.memo patterns.',
            subtasks: [
                { id: crypto.randomUUID(), title: 'Write intro section', completed: true },
                { id: crypto.randomUUID(), title: 'Add code examples', completed: false },
            ],
            createdAt: today,
        },
        {
            id: crypto.randomUUID(),
            title: 'Plan weekend trip logistics',
            tags: ['Personal'],
            column: 'backlog',
            isHighlight: false,
            priority: 'low',
            notes: 'Check train schedules and book accommodation.',
            subtasks: [],
            createdAt: today,
        },
        {
            id: crypto.randomUUID(),
            title: 'Research new design system tools',
            tags: ['Work', 'Learning'],
            column: 'backlog',
            isHighlight: false,
            priority: 'none',
            notes: '',
            subtasks: [],
            createdAt: today,
        },
        {
            id: crypto.randomUUID(),
            title: 'Update portfolio website',
            tags: ['Personal'],
            column: 'backlog',
            isHighlight: false,
            priority: 'medium',
            notes: 'Add new projects and update the about section.',
            subtasks: [
                { id: crypto.randomUUID(), title: 'Screenshot new projects', completed: false },
                { id: crypto.randomUUID(), title: 'Write case studies', completed: false },
            ],
            createdAt: today,
        },
    ];
}

export function createSeedHabits(): Habit[] {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    return [
        {
            id: crypto.randomUUID(),
            title: 'Meditate for 10 minutes',
            color: '#6c5ce7',
            completedDates: [yesterdayStr, today],
            createdAt: now.toISOString(),
        },
        {
            id: crypto.randomUUID(),
            title: 'Read 20 pages',
            color: '#00b894',
            completedDates: [yesterdayStr],
            createdAt: now.toISOString(),
        },
        {
            id: crypto.randomUUID(),
            title: 'Drink 8 glasses of water',
            color: '#74b9ff',
            completedDates: [],
            createdAt: now.toISOString(),
        },
        {
            id: crypto.randomUUID(),
            title: 'No social media before noon',
            color: '#fdcb6e',
            completedDates: [yesterdayStr, today],
            createdAt: now.toISOString(),
        },
    ];
}
