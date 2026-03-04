import { motion } from 'framer-motion';
import { Check, Flame, Trash2 } from 'lucide-react';

interface HabitCardProps {
    habit: {
        id: string;
        title: string;
        color: string;
        streak: number;
        completedToday: boolean;
        completedDates: string[];
    };
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

function getLast7Days(): string[] {
    const days: string[] = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        days.push(d.toISOString().split('T')[0]);
    }
    return days;
}

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function HabitCard({ habit, onToggle, onDelete }: HabitCardProps) {
    const last7 = getLast7Days();

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="group rounded-2xl p-4 transition-all"
            style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border-subtle)',
            }}
        >
            <div className="flex items-center gap-3">
                {/* Completion Toggle */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onToggle(habit.id)}
                    className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer shrink-0 transition-all"
                    style={{
                        background: habit.completedToday ? habit.color : 'transparent',
                        border: habit.completedToday ? 'none' : `2px solid ${habit.color}44`,
                    }}
                    aria-label={habit.completedToday ? 'Unmark habit' : 'Complete habit for today'}
                >
                    {habit.completedToday && <Check className="w-4 h-4 text-white" />}
                </motion.button>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <p
                        className={`text-sm font-medium ${habit.completedToday ? 'opacity-60' : ''}`}
                        style={{ color: 'var(--color-text-primary)' }}
                    >
                        {habit.title}
                    </p>

                    {/* Weekly Dots */}
                    <div className="flex items-center gap-1 mt-1.5">
                        {last7.map((day) => {
                            const completed = habit.completedDates.includes(day);
                            const dayOfWeek = new Date(day).getDay();
                            return (
                                <div key={day} className="flex flex-col items-center gap-0.5">
                                    <div
                                        className="w-4 h-4 rounded-md transition-all"
                                        style={{
                                            background: completed ? habit.color : 'var(--color-bg-elevated)',
                                            opacity: completed ? 1 : 0.4,
                                        }}
                                    />
                                    <span className="text-[8px]" style={{ color: 'var(--color-text-muted)' }}>
                                        {DAY_LABELS[dayOfWeek]}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Streak & Actions */}
                <div className="flex items-center gap-2">
                    {habit.streak > 0 && (
                        <div className="flex items-center gap-1">
                            <Flame className="w-3 h-3" style={{ color: 'var(--color-fire)' }} />
                            <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--color-fire)' }}>
                                {habit.streak}
                            </span>
                        </div>
                    )}
                    <button
                        onClick={() => onDelete(habit.id)}
                        className="p-1 rounded-lg opacity-0 group-hover:opacity-60 hover:!opacity-100 cursor-pointer transition-opacity"
                        style={{ color: 'var(--color-danger)' }}
                        aria-label="Delete habit"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
