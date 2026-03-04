import {
    DndContext,
    DragOverlay,
    closestCorners,
    PointerSensor,
    useSensor,
    useSensors,
    type DragStartEvent,
    type DragEndEvent,
    type DragOverEvent,
} from '@dnd-kit/core';
import { useState } from 'react';
import Column from './Column';
import type { Task, Column as ColumnType } from '../types';

interface KanbanBoardProps {
    backlogTasks: Task[];
    todayTasks: Task[];
    doneTasks: Task[];
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
    onHighlight: (id: string) => void;
    onFocus: (id: string) => void;
    onMoveTask: (id: string, toColumn: ColumnType) => void;
    onReorder: (activeId: string, overId: string, overColumn: ColumnType) => void;
    onOpenTask: (task: Task) => void;
    allTasks: Task[];
}

const columns: { id: ColumnType; title: string; color: string }[] = [
    { id: 'backlog', title: 'Backlog', color: 'var(--color-text-muted)' },
    { id: 'today', title: 'Today', color: 'var(--color-accent)' },
    { id: 'done', title: 'Done', color: 'var(--color-success)' },
];

export default function KanbanBoard({
    backlogTasks,
    todayTasks,
    doneTasks,
    onComplete,
    onDelete,
    onHighlight,
    onFocus,
    onMoveTask,
    onReorder,
    onOpenTask,
    allTasks,
}: KanbanBoardProps) {
    const [activeTask, setActiveTask] = useState<Task | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 5 },
        })
    );

    const tasksByColumn: Record<ColumnType, Task[]> = {
        backlog: backlogTasks,
        today: todayTasks,
        done: doneTasks,
    };

    const handleDragStart = (event: DragStartEvent) => {
        const { active } = event;
        const task = allTasks.find(t => t.id === active.id);
        if (task) setActiveTask(task);
    };

    const handleDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id as string;
        const overId = over.id as string;

        const overColumn = (over.data?.current?.column as ColumnType) ||
            (columns.find(c => c.id === overId)?.id);

        if (!overColumn) return;

        const activeTask = allTasks.find(t => t.id === activeId);
        if (activeTask && activeTask.column !== overColumn) {
            onMoveTask(activeId, overColumn);
        }
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveTask(null);

        if (!over) return;

        const activeId = active.id as string;
        const overId = over.id as string;

        if (activeId === overId) return;

        const overColumn = (over.data?.current?.column as ColumnType) ||
            (columns.find(c => c.id === overId)?.id);

        if (overColumn) {
            onReorder(activeId, overId, overColumn);
        }
    };

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
        >
            <div className="flex flex-col lg:flex-row gap-4">
                {columns.map(col => (
                    <Column
                        key={col.id}
                        id={col.id}
                        title={col.title}
                        tasks={tasksByColumn[col.id]}
                        accentColor={col.color}
                        onComplete={onComplete}
                        onDelete={onDelete}
                        onHighlight={onHighlight}
                        onFocus={onFocus}
                        onOpenTask={onOpenTask}
                    />
                ))}
            </div>

            <DragOverlay>
                {activeTask ? (
                    <div
                        className="rounded-2xl p-3.5 shadow-2xl"
                        style={{
                            background: 'var(--color-bg-card)',
                            border: '1px solid var(--color-accent)',
                            opacity: 0.92,
                            transform: 'rotate(2deg)',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                        }}
                    >
                        <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                            {activeTask.title}
                        </p>
                    </div>
                ) : null}
            </DragOverlay>
        </DndContext>
    );
}
