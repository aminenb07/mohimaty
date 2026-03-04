import { motion } from 'framer-motion';
import { Star, Target, Sparkles } from 'lucide-react';
import type { Task } from '../types';

interface HighlightOfTheDayProps {
    task: Task | undefined;
    onClear: () => void;
}

export default function HighlightOfTheDay({ task, onClear }: HighlightOfTheDayProps) {
    if (!task) {
        return (
            <div
                className="rounded-2xl p-4 flex items-center gap-3"
                style={{
                    background: 'var(--color-bg-secondary)',
                    border: '1px dashed var(--color-border)',
                }}
            >
                <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: 'var(--color-accent-subtle)' }}
                >
                    <Target className="w-4 h-4" style={{ color: 'var(--color-accent-light)' }} />
                </div>
                <div>
                    <p className="text-xs font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                        No highlight set
                    </p>
                    <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                        Click the ★ on any task to focus your day
                    </p>
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl p-5 relative overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, rgba(108, 92, 231, 0.1), rgba(162, 155, 254, 0.05))',
                border: '1px solid rgba(108, 92, 231, 0.15)',
            }}
        >
            {/* Glow */}
            <div
                className="absolute -top-16 -right-16 w-36 h-36 rounded-full opacity-25 blur-3xl"
                style={{ background: 'var(--color-accent)' }}
            />

            <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                    <motion.div
                        animate={{ rotate: [0, 12, -12, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4 }}
                        className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ background: 'rgba(253, 203, 110, 0.12)' }}
                    >
                        <Star className="w-4 h-4 fill-current" style={{ color: 'var(--color-warning)' }} />
                    </motion.div>
                    <div>
                        <div className="flex items-center gap-1.5 mb-0.5">
                            <Sparkles className="w-3 h-3" style={{ color: 'var(--color-accent-light)' }} />
                            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--color-accent-light)' }}>
                                Highlight of the Day
                            </p>
                        </div>
                        <p className="text-base font-bold" style={{ color: 'var(--color-text-primary)' }}>
                            {task.title}
                        </p>
                    </div>
                </div>
                <button
                    onClick={onClear}
                    className="text-[10px] font-semibold px-3 py-1.5 rounded-xl cursor-pointer transition-all hover:opacity-80"
                    style={{
                        background: 'rgba(108, 92, 231, 0.1)',
                        color: 'var(--color-accent-light)',
                        border: '1px solid rgba(108, 92, 231, 0.12)',
                    }}
                >
                    Clear
                </button>
            </div>
        </motion.div>
    );
}
