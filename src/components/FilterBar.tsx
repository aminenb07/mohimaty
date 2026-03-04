import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { TAG_OPTIONS, TAG_STYLES } from '../types';
import type { Priority } from '../types';
import { PRIORITY_CONFIG } from '../types';

interface FilterBarProps {
    searchQuery: string;
    onSearchChange: (q: string) => void;
    tagFilter: string | null;
    onTagFilter: (tag: string | null) => void;
    priorityFilter: Priority | null;
    onPriorityFilter: (p: Priority | null) => void;
    hasActiveFilters: boolean;
    onClearFilters: () => void;
}

export default function FilterBar({
    searchQuery,
    onSearchChange,
    tagFilter,
    onTagFilter,
    priorityFilter,
    onPriorityFilter,
    hasActiveFilters,
    onClearFilters,
}: FilterBarProps) {
    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Search */}
            <div
                className="relative flex items-center flex-1 min-w-0 w-full sm:max-w-[260px]"
            >
                <Search
                    className="absolute left-3 w-3.5 h-3.5 pointer-events-none"
                    style={{ color: 'var(--color-text-muted)' }}
                />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={e => onSearchChange(e.target.value)}
                    placeholder="Search tasks..."
                    className="w-full pl-9 pr-8 py-2 rounded-xl text-xs outline-none transition-all"
                    style={{
                        background: 'var(--color-bg-secondary)',
                        color: 'var(--color-text-primary)',
                        border: '1px solid var(--color-border-subtle)',
                    }}
                    id="filter-search"
                />
                <AnimatePresence>
                    {searchQuery && (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            onClick={() => onSearchChange('')}
                            className="absolute right-2.5 p-0.5 rounded cursor-pointer"
                            style={{ color: 'var(--color-text-muted)' }}
                        >
                            <X className="w-3 h-3" />
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

            {/* Tag Chips */}
            <div className="flex items-center gap-1.5 flex-wrap">
                {TAG_OPTIONS.map(tag => {
                    const active = tagFilter === tag;
                    const st = TAG_STYLES[tag];
                    return (
                        <button
                            key={tag}
                            onClick={() => onTagFilter(active ? null : tag)}
                            className="text-[10px] font-medium px-2.5 py-1 rounded-lg cursor-pointer transition-all"
                            style={{
                                color: active ? st.color : 'var(--color-text-muted)',
                                background: active ? st.bg : 'transparent',
                                border: `1px solid ${active ? st.color + '22' : 'var(--color-border-subtle)'}`,
                            }}
                        >
                            {tag}
                        </button>
                    );
                })}
            </div>

            {/* Priority Filter */}
            <div className="flex items-center gap-1.5">
                {(['high', 'urgent'] as Priority[]).map(p => {
                    const active = priorityFilter === p;
                    const cfg = PRIORITY_CONFIG[p];
                    return (
                        <button
                            key={p}
                            onClick={() => onPriorityFilter(active ? null : p)}
                            className="text-[10px] font-medium px-2.5 py-1 rounded-lg cursor-pointer transition-all"
                            style={{
                                color: active ? cfg.color : 'var(--color-text-muted)',
                                background: active ? cfg.bg : 'transparent',
                                border: `1px solid ${active ? cfg.color + '22' : 'var(--color-border-subtle)'}`,
                            }}
                        >
                            {cfg.label}
                        </button>
                    );
                })}
            </div>

            {/* Clear */}
            <AnimatePresence>
                {hasActiveFilters && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        onClick={onClearFilters}
                        className="text-[10px] font-medium px-2.5 py-1 rounded-lg cursor-pointer"
                        style={{
                            color: 'var(--color-danger)',
                            background: 'rgba(255, 107, 107, 0.08)',
                        }}
                    >
                        Clear all
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}
