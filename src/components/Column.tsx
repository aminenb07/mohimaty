import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { AnimatePresence } from 'framer-motion';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';
import type { Task, Column as ColumnType } from '../types';
import { Inbox, CalendarCheck, CheckCircle } from 'lucide-react';

interface ColumnProps {
    id: ColumnType;
    title: string;
    tasks: Task[];
    accentColor: string;
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
    onHighlight: (id: string) => void;
    onFocus: (id: string) => void;
    onOpenTask: (task: Task) => void;
}

const EMPTY_CONFIG: Record<ColumnType, { icon: typeof Inbox; title: string; desc: string }> = {
    backlog: { icon: Inbox, title: 'Backlog is clear', desc: 'Add tasks you want to tackle later.' },
    today: { icon: CalendarCheck, title: 'Nothing for today', desc: 'Move tasks here when you\'re ready to focus.' },
    done: { icon: CheckCircle, title: 'No completed tasks', desc: 'Complete tasks to see them here.' },
};

export default function Column({
    id,
    title,
    tasks,
    accentColor,
    onComplete,
    onDelete,
    onHighlight,
    onFocus,
    onOpenTask,
}: ColumnProps) {
    const { setNodeRef, isOver } = useDroppable({ id, data: { column: id } });

    return (
        <div
            ref={setNodeRef}
            className="flex-1 min-w-[280px] rounded-2xl p-3.5 transition-all duration-200"
            style={{
                background: isOver ? 'var(--color-accent-subtle)' : 'var(--color-bg-secondary)',
                border: `1px solid ${isOver ? 'rgba(108, 92, 231, 0.2)' : 'var(--color-border-subtle)'}`,
            }}
            id={`column-${id}`}
        >
            {/* Column Header */}
            <div className="flex items-center gap-2 mb-3 px-1">
                <div className="w-2 h-2 rounded-full" style={{ background: accentColor }} />
                <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>
                    {title}
                </h3>
                <span
                    className="text-[10px] font-medium px-1.5 py-0.5 rounded-lg ml-auto"
                    style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-text-muted)' }}
                >
                    {tasks.length}
                </span>
            </div>

            {/* Tasks List */}
            <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                <div className="min-h-[60px]">
                    {tasks.length === 0 ? (
                        <EmptyState
                            icon={EMPTY_CONFIG[id].icon}
                            title={EMPTY_CONFIG[id].title}
                            description={EMPTY_CONFIG[id].desc}
                        />
                    ) : (
                        <AnimatePresence mode="popLayout">
                            {tasks.map(task => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onComplete={onComplete}
                                    onDelete={onDelete}
                                    onHighlight={onHighlight}
                                    onFocus={onFocus}
                                    onOpen={onOpenTask}
                                />
                            ))}
                        </AnimatePresence>
                    )}
                </div>
            </SortableContext>
        </div>
    );
}
