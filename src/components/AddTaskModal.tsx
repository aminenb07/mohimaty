import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { TAG_OPTIONS, TAG_STYLES, PRIORITY_CONFIG } from '../types';
import type { Column, Priority } from '../types';

interface AddTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (title: string, tags: string[], column: Column, priority: Priority) => void;
}

export default function AddTaskModal({ isOpen, onClose, onAdd }: AddTaskModalProps) {
    const [title, setTitle] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [column, setColumn] = useState<Column>('today');
    const [priority, setPriority] = useState<Priority>('none');

    const toggleTag = (tag: string) => {
        setSelectedTags(prev =>
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd(title.trim(), selectedTags, column, priority);
        setTitle('');
        setSelectedTags([]);
        setColumn('today');
        setPriority('none');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4"
                    style={{ background: 'var(--color-bg-overlay)' }}
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.92, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.92, opacity: 0, y: 20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        className="glass-strong w-full max-w-md rounded-3xl p-6"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
                                New Task
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-1.5 rounded-xl transition-colors cursor-pointer hover:opacity-70"
                                style={{ color: 'var(--color-text-muted)', background: 'var(--color-bg-elevated)' }}
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Title */}
                            <div>
                                <label className="text-[10px] font-semibold mb-1.5 block uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                                    What needs to be done?
                                </label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={e => setTitle(e.target.value)}
                                    placeholder="Enter task title..."
                                    autoFocus
                                    className="w-full px-4 py-3 rounded-2xl text-sm font-medium outline-none transition-all"
                                    style={{
                                        background: 'var(--color-bg-primary)',
                                        color: 'var(--color-text-primary)',
                                        border: '1px solid var(--color-border)',
                                    }}
                                    id="new-task-title"
                                />
                            </div>

                            {/* Priority */}
                            <div>
                                <label className="text-[10px] font-semibold mb-1.5 block uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                                    Priority
                                </label>
                                <div className="flex flex-wrap gap-1.5">
                                    {(Object.keys(PRIORITY_CONFIG) as Priority[]).map(p => {
                                        const cfg = PRIORITY_CONFIG[p];
                                        const active = priority === p;
                                        return (
                                            <button
                                                type="button"
                                                key={p}
                                                onClick={() => setPriority(p)}
                                                className="text-[11px] font-medium px-3 py-1.5 rounded-lg cursor-pointer transition-all"
                                                style={{
                                                    color: active ? cfg.color : 'var(--color-text-muted)',
                                                    background: active ? cfg.bg : 'var(--color-bg-elevated)',
                                                    border: `1px solid ${active ? cfg.color + '33' : 'transparent'}`,
                                                }}
                                            >
                                                {cfg.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Tags */}
                            <div>
                                <label className="text-[10px] font-semibold mb-1.5 block uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                                    Tags
                                </label>
                                <div className="flex flex-wrap gap-1.5">
                                    {TAG_OPTIONS.map(tag => {
                                        const active = selectedTags.includes(tag);
                                        const st = TAG_STYLES[tag];
                                        return (
                                            <button
                                                type="button"
                                                key={tag}
                                                onClick={() => toggleTag(tag)}
                                                className="text-[11px] font-medium px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                                                style={{
                                                    color: active ? st.color : 'var(--color-text-muted)',
                                                    background: active ? st.bg : 'var(--color-bg-elevated)',
                                                    border: `1px solid ${active ? st.color + '33' : 'transparent'}`,
                                                }}
                                            >
                                                {tag}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Column */}
                            <div>
                                <label className="text-[10px] font-semibold mb-1.5 block uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                                    Add to
                                </label>
                                <div className="flex gap-2">
                                    {(['today', 'backlog'] as Column[]).map(col => (
                                        <button
                                            type="button"
                                            key={col}
                                            onClick={() => setColumn(col)}
                                            className="text-[11px] font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer capitalize"
                                            style={{
                                                color: column === col ? 'var(--color-accent-light)' : 'var(--color-text-muted)',
                                                background: column === col ? 'var(--color-accent-subtle)' : 'var(--color-bg-elevated)',
                                                border: `1px solid ${column === col ? 'rgba(108, 92, 231, 0.2)' : 'transparent'}`,
                                            }}
                                        >
                                            {col}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Submit */}
                            <motion.button
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={!title.trim()}
                                className="w-full py-3 rounded-2xl text-sm font-bold transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                style={{
                                    background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-light))',
                                    color: '#fff',
                                    boxShadow: title.trim() ? '0 6px 20px var(--color-accent-glow)' : 'none',
                                }}
                            >
                                Create Task
                            </motion.button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
