import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Star, Focus, Trash2, ChevronRight } from 'lucide-react';
import type { Task } from '../types';
import { TAG_STYLES, PRIORITY_CONFIG } from '../types';
import EmptyState from './EmptyState';
import { Inbox } from 'lucide-react';

interface ListViewProps {
    todayTasks: Task[];
    backlogTasks: Task[];
    doneTasks: Task[];
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
    onHighlight: (id: string) => void;
    onFocus: (id: string) => void;
    onOpenTask: (task: Task) => void;
}

function TaskRow({
    task,
    onComplete,
    onDelete,
    onHighlight,
    onFocus,
    onOpenTask,
}: {
    task: Task;
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
    onHighlight: (id: string) => void;
    onFocus: (id: string) => void;
    onOpenTask: (task: Task) => void;
}) {
    const priorityCfg = PRIORITY_CONFIG[task.priority];
    const isDone = task.column === 'done';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            className="group flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all"
            style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border-subtle)',
            }}
            onClick={() => onOpenTask(task)}
        >
            {/* Priority Dot */}
            {task.priority !== 'none' && (
                <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: priorityCfg.color }}
                />
            )}

            {/* Highlight Star */}
            {task.isHighlight && (
                <Star className="w-3.5 h-3.5 fill-current shrink-0" style={{ color: 'var(--color-warning)' }} />
            )}

            {/* Title */}
            <span
                className={`text-sm font-medium flex-1 truncate ${isDone ? 'line-through opacity-40' : ''}`}
                style={{ color: 'var(--color-text-primary)' }}
            >
                {task.title}
            </span>

            {/* Tags */}
            <div className="hidden sm:flex items-center gap-1">
                {task.tags.slice(0, 2).map(tag => {
                    const st = TAG_STYLES[tag] || { color: 'var(--color-text-secondary)', bg: 'var(--color-bg-elevated)' };
                    return (
                        <span
                            key={tag}
                            className="text-[9px] font-medium px-1.5 py-0.5 rounded"
                            style={{ color: st.color, background: st.bg }}
                        >
                            {tag}
                        </span>
                    );
                })}
            </div>

            {/* Subtask count */}
            {task.subtasks.length > 0 && (
                <span className="text-[10px] flex items-center gap-0.5" style={{ color: 'var(--color-text-muted)' }}>
                    <ChevronRight className="w-3 h-3" />
                    {task.subtasks.filter(s => s.completed).length}/{task.subtasks.length}
                </span>
            )}

            {/* Actions */}
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
                {!isDone && (
                    <>
                        <button
                            onClick={() => onHighlight(task.id)}
                            className="p-1 rounded cursor-pointer hover:opacity-80"
                            style={{ color: task.isHighlight ? 'var(--color-warning)' : 'var(--color-text-muted)' }}
                        >
                            <Star className={`w-3.5 h-3.5 ${task.isHighlight ? 'fill-current' : ''}`} />
                        </button>
                        <button
                            onClick={() => onFocus(task.id)}
                            className="p-1 rounded cursor-pointer hover:opacity-80"
                            style={{ color: 'var(--color-accent-light)' }}
                        >
                            <Focus className="w-3.5 h-3.5" />
                        </button>
                        <button
                            onClick={() => onComplete(task.id)}
                            className="p-1 rounded cursor-pointer hover:opacity-80"
                            style={{ color: 'var(--color-success)' }}
                        >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                    </>
                )}
                <button
                    onClick={() => onDelete(task.id)}
                    className="p-1 rounded cursor-pointer hover:opacity-80"
                    style={{ color: 'var(--color-danger)' }}
                >
                    <Trash2 className="w-3.5 h-3.5" />
                </button>
            </div>
        </motion.div>
    );
}

function Section({ title, count, children, color }: { title: string; count: number; children: React.ReactNode; color: string }) {
    return (
        <div className="mb-6">
            <div className="flex items-center gap-2 mb-2 px-1">
                <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                <h4 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>
                    {title}
                </h4>
                <span
                    className="text-[10px] font-medium px-1.5 py-0.5 rounded-md"
                    style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-text-muted)' }}
                >
                    {count}
                </span>
            </div>
            <div className="space-y-1.5">
                {children}
            </div>
        </div>
    );
}

export default function ListView({
    todayTasks,
    backlogTasks,
    doneTasks,
    onComplete,
    onDelete,
    onHighlight,
    onFocus,
    onOpenTask,
}: ListViewProps) {
    const allEmpty = todayTasks.length === 0 && backlogTasks.length === 0 && doneTasks.length === 0;

    if (allEmpty) {
        return (
            <EmptyState
                icon={Inbox}
                title="No tasks yet"
                description="Create your first task to get started on your productive journey."
            />
        );
    }

    return (
        <div>
            {todayTasks.length > 0 && (
                <Section title="Today" count={todayTasks.length} color="var(--color-accent)">
                    <AnimatePresence mode="popLayout">
                        {todayTasks.map(task => (
                            <TaskRow key={task.id} task={task} onComplete={onComplete} onDelete={onDelete} onHighlight={onHighlight} onFocus={onFocus} onOpenTask={onOpenTask} />
                        ))}
                    </AnimatePresence>
                </Section>
            )}
            {backlogTasks.length > 0 && (
                <Section title="Backlog" count={backlogTasks.length} color="var(--color-text-muted)">
                    <AnimatePresence mode="popLayout">
                        {backlogTasks.map(task => (
                            <TaskRow key={task.id} task={task} onComplete={onComplete} onDelete={onDelete} onHighlight={onHighlight} onFocus={onFocus} onOpenTask={onOpenTask} />
                        ))}
                    </AnimatePresence>
                </Section>
            )}
            {doneTasks.length > 0 && (
                <Section title="Done" count={doneTasks.length} color="var(--color-success)">
                    <AnimatePresence mode="popLayout">
                        {doneTasks.map(task => (
                            <TaskRow key={task.id} task={task} onComplete={onComplete} onDelete={onDelete} onHighlight={onHighlight} onFocus={onFocus} onOpenTask={onOpenTask} />
                        ))}
                    </AnimatePresence>
                </Section>
            )}
        </div>
    );
}
