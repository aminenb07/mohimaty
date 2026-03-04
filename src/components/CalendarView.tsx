import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { Task } from '../types';
import { PRIORITY_CONFIG } from '../types';

interface CalendarViewProps {
    tasks: Task[];
    onOpenTask: (task: Task) => void;
}

function getDaysInMonth(year: number, month: number): Date[] {
    const days: Date[] = [];
    const date = new Date(year, month, 1);
    while (date.getMonth() === month) {
        days.push(new Date(date));
        date.setDate(date.getDate() + 1);
    }
    return days;
}

const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];

const DAY_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarView({ tasks, onOpenTask }: CalendarViewProps) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const today = new Date().toISOString().split('T')[0];

    const days = useMemo(() => getDaysInMonth(year, month), [year, month]);
    const startDay = days[0].getDay();

    const tasksByDate = useMemo(() => {
        const map: Record<string, Task[]> = {};
        tasks.forEach(task => {
            if (task.dueDate) {
                if (!map[task.dueDate]) map[task.dueDate] = [];
                map[task.dueDate].push(task);
            }
        });
        // Also map by createdAt date for tasks without dueDate
        tasks.forEach(task => {
            if (!task.dueDate) {
                const dateKey = task.createdAt.split('T')[0];
                if (!map[dateKey]) map[dateKey] = [];
                map[dateKey].push(task);
            }
        });
        return map;
    }, [tasks]);

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
    const goToToday = () => setCurrentDate(new Date());

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                    <h3
                        className="text-lg font-bold"
                        style={{ color: 'var(--color-text-primary)' }}
                    >
                        {MONTH_NAMES[month]} {year}
                    </h3>
                    <button
                        onClick={goToToday}
                        className="text-[10px] font-medium px-2.5 py-1 rounded-lg cursor-pointer"
                        style={{
                            background: 'var(--color-accent-subtle)',
                            color: 'var(--color-accent-light)',
                        }}
                    >
                        Today
                    </button>
                </div>
                <div className="flex items-center gap-1">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={prevMonth}
                        className="p-1.5 rounded-lg cursor-pointer"
                        style={{ color: 'var(--color-text-secondary)', background: 'var(--color-bg-elevated)' }}
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={nextMonth}
                        className="p-1.5 rounded-lg cursor-pointer"
                        style={{ color: 'var(--color-text-secondary)', background: 'var(--color-bg-elevated)' }}
                    >
                        <ChevronRight className="w-4 h-4" />
                    </motion.button>
                </div>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-0.5 mb-1">
                {DAY_HEADERS.map(d => (
                    <div
                        key={d}
                        className="text-center text-[10px] font-semibold uppercase tracking-wider py-2"
                        style={{ color: 'var(--color-text-muted)' }}
                    >
                        {d}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-0.5">
                {/* Empty cells for offset */}
                {Array.from({ length: startDay }).map((_, i) => (
                    <div key={`empty-${i}`} className="min-h-[80px]" />
                ))}

                {days.map(day => {
                    const dateKey = day.toISOString().split('T')[0];
                    const isToday = dateKey === today;
                    const dayTasks = tasksByDate[dateKey] || [];

                    return (
                        <div
                            key={dateKey}
                            className="min-h-[80px] rounded-xl p-1.5 transition-all"
                            style={{
                                background: isToday ? 'var(--color-accent-subtle)' : 'var(--color-bg-secondary)',
                                border: `1px solid ${isToday ? 'rgba(108, 92, 231, 0.2)' : 'var(--color-border-subtle)'}`,
                            }}
                        >
                            <span
                                className={`text-[11px] font-semibold block mb-1 ${isToday ? 'text-center' : ''}`}
                                style={{
                                    color: isToday ? 'var(--color-accent-light)' : 'var(--color-text-secondary)',
                                }}
                            >
                                {isToday ? (
                                    <span
                                        className="inline-flex items-center justify-center w-5 h-5 rounded-full"
                                        style={{ background: 'var(--color-accent)', color: '#fff' }}
                                    >
                                        {day.getDate()}
                                    </span>
                                ) : (
                                    day.getDate()
                                )}
                            </span>
                            <div className="space-y-0.5">
                                {dayTasks.slice(0, 3).map(task => {
                                    const pCfg = PRIORITY_CONFIG[task.priority];
                                    return (
                                        <button
                                            key={task.id}
                                            onClick={() => onOpenTask(task)}
                                            className="w-full text-left text-[9px] font-medium px-1 py-0.5 rounded truncate cursor-pointer block"
                                            style={{
                                                color: task.column === 'done' ? 'var(--color-text-muted)' : 'var(--color-text-primary)',
                                                background: task.column === 'done' ? 'var(--color-bg-elevated)' : pCfg.bg || 'var(--color-bg-card)',
                                                textDecoration: task.column === 'done' ? 'line-through' : 'none',
                                            }}
                                        >
                                            {task.title}
                                        </button>
                                    );
                                })}
                                {dayTasks.length > 3 && (
                                    <span className="text-[8px] block" style={{ color: 'var(--color-text-muted)' }}>
                                        +{dayTasks.length - 3} more
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
