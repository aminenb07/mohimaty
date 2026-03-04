import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Target } from 'lucide-react';
import HabitCard from './HabitCard';
import EmptyState from './EmptyState';
import { HABIT_COLORS } from '../types';

interface HabitWithStreak {
    id: string;
    title: string;
    color: string;
    completedDates: string[];
    streak: number;
    completedToday: boolean;
    createdAt: string;
}

interface HabitSectionProps {
    habits: HabitWithStreak[];
    onToggle: (id: string) => void;
    onAdd: (title: string, color: string) => void;
    onDelete: (id: string) => void;
}

export default function HabitSection({ habits, onToggle, onAdd, onDelete }: HabitSectionProps) {
    const [isAdding, setIsAdding] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [selectedColor, setSelectedColor] = useState(HABIT_COLORS[0]);

    const handleAdd = () => {
        if (!newTitle.trim()) return;
        onAdd(newTitle.trim(), selectedColor);
        setNewTitle('');
        setSelectedColor(HABIT_COLORS[0]);
        setIsAdding(false);
    };

    return (
        <div
            className="rounded-2xl p-5"
            style={{
                background: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border-subtle)',
            }}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Target className="w-4 h-4" style={{ color: 'var(--color-accent-light)' }} />
                    <h3
                        className="text-sm font-semibold"
                        style={{ color: 'var(--color-text-primary)' }}
                    >
                        Daily Habits
                    </h3>
                    <span
                        className="text-[10px] font-medium px-1.5 py-0.5 rounded-md"
                        style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-text-muted)' }}
                    >
                        {habits.filter(h => h.completedToday).length}/{habits.length}
                    </span>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsAdding(!isAdding)}
                    className="p-1.5 rounded-lg cursor-pointer"
                    style={{
                        background: 'var(--color-accent-subtle)',
                        color: 'var(--color-accent-light)',
                    }}
                    aria-label="Add habit"
                >
                    <Plus className="w-3.5 h-3.5" />
                </motion.button>
            </div>

            {/* Add Form */}
            <AnimatePresence>
                {isAdding && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden mb-3"
                    >
                        <div
                            className="rounded-xl p-3 space-y-3"
                            style={{
                                background: 'var(--color-bg-elevated)',
                                border: '1px solid var(--color-border-subtle)',
                            }}
                        >
                            <input
                                type="text"
                                value={newTitle}
                                onChange={e => setNewTitle(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleAdd()}
                                placeholder="New habit..."
                                className="w-full px-3 py-2 rounded-lg text-sm bg-transparent outline-none"
                                style={{
                                    color: 'var(--color-text-primary)',
                                    border: '1px solid var(--color-border)',
                                }}
                                autoFocus
                            />
                            <div className="flex items-center gap-1.5">
                                {HABIT_COLORS.map(c => (
                                    <button
                                        key={c}
                                        onClick={() => setSelectedColor(c)}
                                        className="w-5 h-5 rounded-full cursor-pointer transition-transform"
                                        style={{
                                            background: c,
                                            transform: selectedColor === c ? 'scale(1.3)' : 'scale(1)',
                                            boxShadow: selectedColor === c ? `0 0 0 2px var(--color-bg-elevated), 0 0 0 3px ${c}` : 'none',
                                        }}
                                    />
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleAdd}
                                    disabled={!newTitle.trim()}
                                    className="flex-1 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-30"
                                    style={{
                                        background: selectedColor,
                                        color: '#fff',
                                    }}
                                >
                                    Add Habit
                                </motion.button>
                                <button
                                    onClick={() => setIsAdding(false)}
                                    className="px-4 py-2 rounded-lg text-xs font-medium cursor-pointer"
                                    style={{
                                        color: 'var(--color-text-muted)',
                                        background: 'var(--color-bg-card)',
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Habit List */}
            {habits.length === 0 ? (
                <EmptyState
                    icon={Target}
                    title="No habits yet"
                    description="Build consistency by tracking daily habits. Start small."
                    action={{ label: 'Add habit', onClick: () => setIsAdding(true) }}
                />
            ) : (
                <div className="space-y-2">
                    <AnimatePresence mode="popLayout">
                        {habits.map(habit => (
                            <HabitCard
                                key={habit.id}
                                habit={habit}
                                onToggle={onToggle}
                                onDelete={onDelete}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
