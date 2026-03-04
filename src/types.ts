// ── Priority ────────────────────────────────────────
export type Priority = 'none' | 'low' | 'medium' | 'high' | 'urgent';

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; bg: string }> = {
    none: { label: 'None', color: 'var(--color-text-muted)', bg: 'transparent' },
    low: { label: 'Low', color: '#74b9ff', bg: 'rgba(116, 185, 255, 0.12)' },
    medium: { label: 'Medium', color: '#fdcb6e', bg: 'rgba(253, 203, 110, 0.12)' },
    high: { label: 'High', color: '#fd9644', bg: 'rgba(253, 150, 68, 0.12)' },
    urgent: { label: 'Urgent', color: '#ff6b6b', bg: 'rgba(255, 107, 107, 0.12)' },
};

// ── Subtask ─────────────────────────────────────────
export interface SubTask {
    id: string;
    title: string;
    completed: boolean;
}

// ── Task ────────────────────────────────────────────
export interface Task {
    id: string;
    title: string;
    tags: string[];
    column: 'backlog' | 'today' | 'done';
    isHighlight: boolean;
    priority: Priority;
    notes: string;
    subtasks: SubTask[];
    dueDate?: string;
    createdAt: string;
    completedAt?: string;
}

export type Column = 'backlog' | 'today' | 'done';

// ── View Mode ───────────────────────────────────────
export type ViewMode = 'kanban' | 'list' | 'calendar';

// ── Tags ────────────────────────────────────────────
export const TAG_OPTIONS = ['Work', 'Personal', 'Health', 'Learning', 'Urgent'] as const;
export type TagName = (typeof TAG_OPTIONS)[number];

export const TAG_STYLES: Record<string, { color: string; bg: string }> = {
    Work: { color: 'var(--color-tag-work)', bg: 'var(--color-tag-work-bg)' },
    Personal: { color: 'var(--color-tag-personal)', bg: 'var(--color-tag-personal-bg)' },
    Health: { color: 'var(--color-tag-health)', bg: 'var(--color-tag-health-bg)' },
    Learning: { color: 'var(--color-tag-learning)', bg: 'var(--color-tag-learning-bg)' },
    Urgent: { color: 'var(--color-tag-urgent)', bg: 'var(--color-tag-urgent-bg)' },
};

// ── Habit ───────────────────────────────────────────
export interface Habit {
    id: string;
    title: string;
    color: string;
    completedDates: string[]; // ISO date strings "YYYY-MM-DD"
    createdAt: string;
}

export const HABIT_COLORS = [
    '#6c5ce7', '#00b894', '#fdcb6e', '#74b9ff',
    '#a29bfe', '#ff6b6b', '#55efc4', '#fd9644',
];
