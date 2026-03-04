import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Star, Trash2, CheckCircle2, Flag, Calendar,
    AlignLeft, Plus, ChevronRight
} from 'lucide-react';
import type { Task, Priority, SubTask } from '../types';
import { TAG_OPTIONS, TAG_STYLES, PRIORITY_CONFIG } from '../types';

interface TaskDrawerProps {
    task: Task | null;
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => void;
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
    onToggleSubtask: (taskId: string, subtaskId: string) => void;
    onAddSubtask: (taskId: string, title: string) => void;
}

export default function TaskDrawer({
    task,
    isOpen,
    onClose,
    onUpdate,
    onComplete,
    onDelete,
    onToggleSubtask,
    onAddSubtask,
}: TaskDrawerProps) {
    const [newSubtask, setNewSubtask] = useState('');

    if (!task) return null;

    const handleAddSubtask = () => {
        if (!newSubtask.trim()) return;
        onAddSubtask(task.id, newSubtask.trim());
        setNewSubtask('');
    };

    const completedSubtasks = task.subtasks.filter(s => s.completed).length;
    const totalSubtasks = task.subtasks.length;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[80]"
                        style={{ background: 'var(--color-bg-overlay)' }}
                        onClick={onClose}
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="fixed right-0 top-0 bottom-0 z-[85] w-full max-w-md overflow-y-auto"
                        style={{
                            background: 'var(--color-bg-secondary)',
                            borderLeft: '1px solid var(--color-border-subtle)',
                        }}
                    >
                        <div className="p-6">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <span
                                        className="text-[10px] font-semibold uppercase tracking-widest"
                                        style={{ color: 'var(--color-text-muted)' }}
                                    >
                                        Task Details
                                    </span>
                                    {task.isHighlight && (
                                        <Star className="w-3.5 h-3.5 fill-current" style={{ color: 'var(--color-warning)' }} />
                                    )}
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-1.5 rounded-lg cursor-pointer hover:opacity-70 transition-opacity"
                                    style={{ color: 'var(--color-text-muted)' }}
                                    aria-label="Close drawer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Title — Editable */}
                            <input
                                type="text"
                                value={task.title}
                                onChange={e => onUpdate(task.id, { title: e.target.value })}
                                className="w-full text-xl font-bold bg-transparent outline-none mb-6"
                                style={{ color: 'var(--color-text-primary)' }}
                                aria-label="Task title"
                            />

                            {/* Properties */}
                            <div className="space-y-5">
                                {/* Priority */}
                                <div>
                                    <label className="text-[10px] font-semibold uppercase tracking-wider block mb-2"
                                        style={{ color: 'var(--color-text-muted)' }}>
                                        <Flag className="w-3 h-3 inline mr-1.5" />
                                        Priority
                                    </label>
                                    <div className="flex gap-1.5 flex-wrap">
                                        {(Object.keys(PRIORITY_CONFIG) as Priority[]).map(p => {
                                            const cfg = PRIORITY_CONFIG[p];
                                            const active = task.priority === p;
                                            return (
                                                <button
                                                    key={p}
                                                    onClick={() => onUpdate(task.id, { priority: p })}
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
                                    <label className="text-[10px] font-semibold uppercase tracking-wider block mb-2"
                                        style={{ color: 'var(--color-text-muted)' }}>
                                        Tags
                                    </label>
                                    <div className="flex gap-1.5 flex-wrap">
                                        {TAG_OPTIONS.map(tag => {
                                            const active = task.tags.includes(tag);
                                            const st = TAG_STYLES[tag];
                                            return (
                                                <button
                                                    key={tag}
                                                    onClick={() => {
                                                        const newTags = active
                                                            ? task.tags.filter(t => t !== tag)
                                                            : [...task.tags, tag];
                                                        onUpdate(task.id, { tags: newTags });
                                                    }}
                                                    className="text-[11px] font-medium px-3 py-1.5 rounded-lg cursor-pointer transition-all"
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

                                {/* Due Date */}
                                <div>
                                    <label className="text-[10px] font-semibold uppercase tracking-wider block mb-2"
                                        style={{ color: 'var(--color-text-muted)' }}>
                                        <Calendar className="w-3 h-3 inline mr-1.5" />
                                        Due Date
                                    </label>
                                    <input
                                        type="date"
                                        value={task.dueDate || ''}
                                        onChange={e => onUpdate(task.id, { dueDate: e.target.value || undefined })}
                                        className="px-3 py-2 rounded-xl text-xs outline-none cursor-pointer"
                                        style={{
                                            background: 'var(--color-bg-elevated)',
                                            color: 'var(--color-text-primary)',
                                            border: '1px solid var(--color-border-subtle)',
                                            colorScheme: 'dark',
                                        }}
                                    />
                                </div>

                                {/* Notes */}
                                <div>
                                    <label className="text-[10px] font-semibold uppercase tracking-wider block mb-2"
                                        style={{ color: 'var(--color-text-muted)' }}>
                                        <AlignLeft className="w-3 h-3 inline mr-1.5" />
                                        Notes
                                    </label>
                                    <textarea
                                        value={task.notes}
                                        onChange={e => onUpdate(task.id, { notes: e.target.value })}
                                        placeholder="Add notes..."
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none leading-relaxed"
                                        style={{
                                            background: 'var(--color-bg-elevated)',
                                            color: 'var(--color-text-primary)',
                                            border: '1px solid var(--color-border-subtle)',
                                        }}
                                    />
                                </div>

                                {/* Subtasks */}
                                <div>
                                    <label className="text-[10px] font-semibold uppercase tracking-wider block mb-2"
                                        style={{ color: 'var(--color-text-muted)' }}>
                                        <ChevronRight className="w-3 h-3 inline mr-1.5" />
                                        Subtasks {totalSubtasks > 0 && `(${completedSubtasks}/${totalSubtasks})`}
                                    </label>

                                    {/* Subtask List */}
                                    <div className="space-y-1.5 mb-3">
                                        {task.subtasks.map((st: SubTask) => (
                                            <motion.div
                                                key={st.id}
                                                layout
                                                className="flex items-center gap-2.5 group"
                                            >
                                                <button
                                                    onClick={() => onToggleSubtask(task.id, st.id)}
                                                    className="w-4 h-4 rounded-md flex items-center justify-center cursor-pointer shrink-0 transition-all"
                                                    style={{
                                                        background: st.completed ? 'var(--color-success)' : 'transparent',
                                                        border: st.completed ? 'none' : '2px solid var(--color-border)',
                                                    }}
                                                >
                                                    {st.completed && (
                                                        <CheckCircle2 className="w-3 h-3 text-white" />
                                                    )}
                                                </button>
                                                <span
                                                    className={`text-sm flex-1 ${st.completed ? 'line-through opacity-50' : ''}`}
                                                    style={{ color: 'var(--color-text-primary)' }}
                                                >
                                                    {st.title}
                                                </span>
                                            </motion.div>
                                        ))}
                                    </div>

                                    {/* Add Subtask */}
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newSubtask}
                                            onChange={e => setNewSubtask(e.target.value)}
                                            onKeyDown={e => e.key === 'Enter' && handleAddSubtask()}
                                            placeholder="Add subtask..."
                                            className="flex-1 px-3 py-2 rounded-lg text-xs outline-none"
                                            style={{
                                                background: 'var(--color-bg-elevated)',
                                                color: 'var(--color-text-primary)',
                                                border: '1px solid var(--color-border-subtle)',
                                            }}
                                        />
                                        <motion.button
                                            whileTap={{ scale: 0.95 }}
                                            onClick={handleAddSubtask}
                                            disabled={!newSubtask.trim()}
                                            className="px-3 py-2 rounded-lg cursor-pointer disabled:opacity-30"
                                            style={{
                                                background: 'var(--color-accent-subtle)',
                                                color: 'var(--color-accent-light)',
                                            }}
                                        >
                                            <Plus className="w-3.5 h-3.5" />
                                        </motion.button>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 mt-8 pt-6" style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
                                {task.column !== 'done' && (
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => { onComplete(task.id); onClose(); }}
                                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                                        style={{
                                            background: 'linear-gradient(135deg, var(--color-success), #00d2d3)',
                                            color: '#fff',
                                        }}
                                    >
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        Complete
                                    </motion.button>
                                )}
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => { onDelete(task.id); onClose(); }}
                                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                                    style={{
                                        background: 'rgba(255, 107, 107, 0.08)',
                                        color: 'var(--color-danger)',
                                        border: '1px solid rgba(255, 107, 107, 0.15)',
                                    }}
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    Delete
                                </motion.button>
                            </div>

                            {/* Meta */}
                            <p className="text-[10px] mt-4" style={{ color: 'var(--color-text-muted)' }}>
                                Created {new Date(task.createdAt).toLocaleDateString()}
                                {task.completedAt && ` · Completed ${new Date(task.completedAt).toLocaleDateString()}`}
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
