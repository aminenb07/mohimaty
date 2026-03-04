import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

interface ProgressBarProps {
    progress: number;
    completed: number;
    total: number;
}

export default function ProgressBar({ progress, completed, total }: ProgressBarProps) {
    const isAllDone = total > 0 && completed === total;

    return (
        <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl p-4"
            style={{
                background: isAllDone
                    ? 'linear-gradient(135deg, rgba(0, 184, 148, 0.08), rgba(0, 210, 211, 0.04))'
                    : 'var(--color-bg-secondary)',
                border: `1px solid ${isAllDone ? 'rgba(0, 184, 148, 0.15)' : 'var(--color-border-subtle)'}`,
            }}
        >
            <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                    {isAllDone && (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            <Trophy className="w-4 h-4" style={{ color: 'var(--color-success)' }} />
                        </motion.div>
                    )}
                    <span className="text-xs font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                        {isAllDone ? 'All tasks completed! 🎉' : "Today's Progress"}
                    </span>
                </div>
                <span
                    className="text-xs font-bold tabular-nums"
                    style={{ color: isAllDone ? 'var(--color-success)' : 'var(--color-accent-light)' }}
                >
                    {completed}/{total} · {progress}%
                </span>
            </div>
            <div
                className="w-full h-2 rounded-full overflow-hidden"
                style={{ background: 'var(--color-bg-elevated)' }}
            >
                <motion.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ type: 'spring', stiffness: 80, damping: 18 }}
                    style={{
                        background: isAllDone
                            ? 'linear-gradient(90deg, var(--color-success), #00d2d3)'
                            : 'linear-gradient(90deg, var(--color-accent), var(--color-accent-light))',
                        boxShadow: progress > 0
                            ? `0 0 12px ${isAllDone ? 'var(--color-success-glow)' : 'var(--color-accent-glow)'}`
                            : 'none',
                    }}
                />
            </div>
        </motion.div>
    );
}
