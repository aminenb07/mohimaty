import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, Plus, Focus, LayoutGrid, List, Calendar,
    Sun, Moon, Command, ArrowRight
} from 'lucide-react';
import type { Task, ViewMode } from '../types';

interface CommandPaletteProps {
    isOpen: boolean;
    onClose: () => void;
    tasks: Task[];
    onCreateTask: () => void;
    onFocusMode: () => void;
    onViewChange: (view: ViewMode) => void;
    onToggleTheme: () => void;
    onSelectTask: (task: Task) => void;
    theme: string;
}

interface CommandItem {
    id: string;
    label: string;
    description?: string;
    icon: typeof Search;
    action: () => void;
    group: string;
}

export default function CommandPalette({
    isOpen,
    onClose,
    tasks,
    onCreateTask,
    onFocusMode,
    onViewChange,
    onToggleTheme,
    onSelectTask,
    theme,
}: CommandPaletteProps) {
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            setQuery('');
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    }, [isOpen]);

    const commands: CommandItem[] = useMemo(() => [
        { id: 'create', label: 'Create new task', icon: Plus, action: () => { onClose(); onCreateTask(); }, group: 'Actions' },
        { id: 'focus', label: 'Enter Focus Mode', icon: Focus, action: () => { onClose(); onFocusMode(); }, group: 'Actions' },
        { id: 'theme', label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, icon: theme === 'dark' ? Sun : Moon, action: () => { onClose(); onToggleTheme(); }, group: 'Actions' },
        { id: 'kanban', label: 'Kanban View', icon: LayoutGrid, action: () => { onClose(); onViewChange('kanban'); }, group: 'Views' },
        { id: 'list', label: 'List View', icon: List, action: () => { onClose(); onViewChange('list'); }, group: 'Views' },
        { id: 'calendar', label: 'Calendar View', icon: Calendar, action: () => { onClose(); onViewChange('calendar'); }, group: 'Views' },
    ], [onClose, onCreateTask, onFocusMode, onToggleTheme, onViewChange, theme]);

    const filteredItems = useMemo(() => {
        const q = query.toLowerCase();
        const matchedCommands = commands.filter(c =>
            c.label.toLowerCase().includes(q)
        );
        const matchedTasks = tasks
            .filter(t => t.column !== 'done' && t.title.toLowerCase().includes(q))
            .slice(0, 5)
            .map(t => ({
                id: `task-${t.id}`,
                label: t.title,
                description: t.column,
                icon: ArrowRight,
                action: () => { onClose(); onSelectTask(t); },
                group: 'Tasks',
            }));

        return query ? [...matchedCommands, ...matchedTasks] : matchedCommands;
    }, [query, commands, tasks, onClose, onSelectTask]);

    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(i => Math.min(i + 1, filteredItems.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(i => Math.max(i - 1, 0));
        } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
            e.preventDefault();
            filteredItems[selectedIndex].action();
        }
    };

    // Group items
    const groups = filteredItems.reduce<Record<string, CommandItem[]>>((acc, item) => {
        if (!acc[item.group]) acc[item.group] = [];
        acc[item.group].push(item);
        return acc;
    }, {});

    let globalIndex = 0;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="fixed inset-0 z-[200] flex items-start justify-center pt-[20vh]"
                    style={{ background: 'var(--color-bg-overlay)' }}
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="glass-strong w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Search Input */}
                        <div
                            className="flex items-center gap-3 px-5 py-4"
                            style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
                        >
                            <Command className="w-4 h-4 shrink-0" style={{ color: 'var(--color-text-muted)' }} />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Type a command or search..."
                                className="flex-1 bg-transparent text-sm outline-none"
                                style={{ color: 'var(--color-text-primary)' }}
                                id="command-palette-input"
                            />
                            <kbd
                                className="text-[10px] font-medium px-1.5 py-0.5 rounded"
                                style={{
                                    background: 'var(--color-bg-elevated)',
                                    color: 'var(--color-text-muted)',
                                    border: '1px solid var(--color-border)',
                                }}
                            >
                                ESC
                            </kbd>
                        </div>

                        {/* Results */}
                        <div className="max-h-[300px] overflow-y-auto py-2">
                            {filteredItems.length === 0 ? (
                                <div className="px-5 py-8 text-center">
                                    <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                                        No results found
                                    </p>
                                </div>
                            ) : (
                                Object.entries(groups).map(([group, items]) => (
                                    <div key={group}>
                                        <p
                                            className="text-[10px] font-semibold uppercase tracking-widest px-5 py-1.5"
                                            style={{ color: 'var(--color-text-muted)' }}
                                        >
                                            {group}
                                        </p>
                                        {items.map(item => {
                                            const isSelected = globalIndex === selectedIndex;
                                            const currentIndex = globalIndex;
                                            globalIndex++;
                                            const Icon = item.icon;
                                            return (
                                                <button
                                                    key={item.id}
                                                    onClick={item.action}
                                                    onMouseEnter={() => setSelectedIndex(currentIndex)}
                                                    className="w-full flex items-center gap-3 px-5 py-2.5 cursor-pointer transition-colors"
                                                    style={{
                                                        background: isSelected ? 'var(--color-bg-hover)' : 'transparent',
                                                        color: 'var(--color-text-primary)',
                                                    }}
                                                >
                                                    <Icon
                                                        className="w-4 h-4 shrink-0"
                                                        style={{ color: isSelected ? 'var(--color-accent-light)' : 'var(--color-text-muted)' }}
                                                    />
                                                    <span className="text-sm font-medium flex-1 text-left truncate">
                                                        {item.label}
                                                    </span>
                                                    {item.description && (
                                                        <span className="text-[10px] capitalize" style={{ color: 'var(--color-text-muted)' }}>
                                                            {item.description}
                                                        </span>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        <div
                            className="flex items-center gap-4 px-5 py-2.5"
                            style={{ borderTop: '1px solid var(--color-border-subtle)' }}
                        >
                            <div className="flex items-center gap-1">
                                <kbd className="text-[9px] px-1 py-0.5 rounded" style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-text-muted)' }}>↑</kbd>
                                <kbd className="text-[9px] px-1 py-0.5 rounded" style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-text-muted)' }}>↓</kbd>
                                <span className="text-[10px] ml-1" style={{ color: 'var(--color-text-muted)' }}>navigate</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <kbd className="text-[9px] px-1 py-0.5 rounded" style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-text-muted)' }}>↵</kbd>
                                <span className="text-[10px] ml-1" style={{ color: 'var(--color-text-muted)' }}>select</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
