import { motion } from 'framer-motion';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Star, Trash2, CheckCircle2, Focus, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { Task } from '../types';
import { TAG_STYLES, PRIORITY_CONFIG } from '../types';

interface TaskCardProps {
    task: Task;
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
    onHighlight: (id: string) => void;
    onFocus: (id: string) => void;
    onOpen?: (task: Task) => void;
}

function fireConfetti() {
    confetti({
        particleCount: 80,
        spread: 55,
        origin: { y: 0.65 },
        zIndex: 9999,
        colors: ['#6c5ce7', '#a29bfe', '#00b894', '#fdcb6e', '#ff6b6b'],
    });
}

export default function TaskCard({ task, onComplete, onDelete, onHighlight, onFocus, onOpen }: TaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id, data: { column: task.column } });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
    };

    const handleComplete = (e: React.MouseEvent) => {
        e.stopPropagation();
        fireConfetti();
        onComplete(task.id);
    };

    const priorityCfg = PRIORITY_CONFIG[task.priority];
    const isDone = task.column === 'done';
    const completedSubs = task.subtasks.filter(s => s.completed).length;
    const totalSubs = task.subtasks.length;

    return (
        <motion.div
            ref={setNodeRef}
            layout
            initial={{ opacity: 0, y: 15, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85, y: -8 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="group rounded-2xl p-3.5 mb-2 cursor-pointer"
            {...attributes}
            role="listitem"
            tabIndex={0}
            aria-label={`Task: ${task.title}`}
            id={`task-${task.id}`}
            onClick={() => onOpen?.(task)}
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    if (isDone) onOpen?.(task);
                    else handleComplete(e as unknown as React.MouseEvent);
                }
            }}
            style={{
                ...style,
                background: 'var(--color-bg-card)',
                border: `1px solid ${task.isHighlight ? 'rgba(108, 92, 231, 0.25)' : 'var(--color-border-subtle)'}`,
                boxShadow: task.isHighlight ? '0 0 24px rgba(108, 92, 231, 0.06)' : 'none',
            }}
        >
            <div className="flex items-start gap-2.5">
                {/* Drag Handle */}
                <button
                    {...listeners}
                    className="mt-0.5 opacity-0 group-hover:opacity-40 hover:!opacity-80 transition-opacity cursor-grab active:cursor-grabbing"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-label="Drag to reorder"
                    onClick={e => e.stopPropagation()}
                >
                    <GripVertical className="w-3.5 h-3.5" />
                </button>

                {/* Priority indicator */}
                {task.priority !== 'none' && (
                    <div
                        className="w-1 h-8 rounded-full shrink-0 mt-0.5"
                        style={{ background: priorityCfg.color }}
                    />
                )}

                <div className="flex-1 min-w-0">
                    {/* Title */}
                    <p
                        className={`text-sm font-medium leading-snug ${isDone ? 'line-through opacity-40' : ''}`}
                        style={{ color: 'var(--color-text-primary)' }}
                    >
                        {task.title}
                    </p>

                    {/* Meta row */}
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        {/* Tags */}
                        {task.tags.map(tag => {
                            const st = TAG_STYLES[tag] || { color: 'var(--color-text-secondary)', bg: 'var(--color-bg-elevated)' };
                            return (
                                <span
                                    key={tag}
                                    className="text-[9px] font-semibold px-2 py-0.5 rounded-md"
                                    style={{ color: st.color, background: st.bg }}
                                >
                                    {tag}
                                </span>
                            );
                        })}

                        {/* Subtask progress */}
                        {totalSubs > 0 && (
                            <span
                                className="text-[9px] font-medium flex items-center gap-0.5"
                                style={{ color: 'var(--color-text-muted)' }}
                            >
                                <ChevronRight className="w-2.5 h-2.5" />
                                {completedSubs}/{totalSubs}
                            </span>
                        )}
                    </div>
                </div>

                {/* Actions */}
                <div
                    className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                    onClick={e => e.stopPropagation()}
                >
                    {!isDone && (
                        <>
                            <button
                                onClick={(e) => { e.stopPropagation(); onHighlight(task.id); }}
                                className="p-1 rounded-lg transition-colors cursor-pointer hover:opacity-80"
                                style={{
                                    color: task.isHighlight ? 'var(--color-warning)' : 'var(--color-text-muted)',
                                }}
                                title="Set as Highlight"
                                aria-label="Set as highlight of the day"
                            >
                                <Star className={`w-3.5 h-3.5 ${task.isHighlight ? 'fill-current' : ''}`} />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); onFocus(task.id); }}
                                className="p-1 rounded-lg transition-colors cursor-pointer hover:opacity-80"
                                style={{ color: 'var(--color-accent-light)' }}
                                title="Focus on this task"
                                aria-label="Focus on this task"
                            >
                                <Focus className="w-3.5 h-3.5" />
                            </button>
                            <button
                                onClick={handleComplete}
                                className="p-1 rounded-lg transition-colors cursor-pointer hover:opacity-80"
                                style={{ color: 'var(--color-success)' }}
                                title="Complete"
                                aria-label="Mark task as complete"
                            >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                            </button>
                        </>
                    )}
                    <button
                        onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
                        className="p-1 rounded-lg transition-colors cursor-pointer hover:opacity-80"
                        style={{ color: 'var(--color-danger)' }}
                        title="Delete"
                        aria-label="Delete task"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
