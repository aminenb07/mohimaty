import { useState, useMemo, useCallback } from 'react';
import type { Task, Priority } from '../types';

export function useTaskFilters(tasks: Task[]) {
    const [searchQuery, setSearchQuery] = useState('');
    const [tagFilter, setTagFilter] = useState<string | null>(null);
    const [priorityFilter, setPriorityFilter] = useState<Priority | null>(null);

    const filteredTasks = useMemo(() => {
        return tasks.filter(task => {
            // Search
            if (searchQuery) {
                const q = searchQuery.toLowerCase();
                const matchTitle = task.title.toLowerCase().includes(q);
                const matchTags = task.tags.some(tag => tag.toLowerCase().includes(q));
                const matchNotes = task.notes?.toLowerCase().includes(q);
                if (!matchTitle && !matchTags && !matchNotes) return false;
            }

            // Tag filter
            if (tagFilter && !task.tags.includes(tagFilter)) return false;

            // Priority filter
            if (priorityFilter && task.priority !== priorityFilter) return false;

            return true;
        });
    }, [tasks, searchQuery, tagFilter, priorityFilter]);

    const clearFilters = useCallback(() => {
        setSearchQuery('');
        setTagFilter(null);
        setPriorityFilter(null);
    }, []);

    const hasActiveFilters = !!(searchQuery || tagFilter || priorityFilter);

    return {
        searchQuery,
        setSearchQuery,
        tagFilter,
        setTagFilter,
        priorityFilter,
        setPriorityFilter,
        filteredTasks,
        clearFilters,
        hasActiveFilters,
    };
}
