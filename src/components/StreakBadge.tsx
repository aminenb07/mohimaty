import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

interface StreakBadgeProps {
    count: number;
}

export default function StreakBadge({ count }: StreakBadgeProps) {
    const active = count > 0;

    return (
        <motion.div
            whileHover={{ scale: 1.06 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
            style={{
                background: active ? 'rgba(253, 150, 68, 0.1)' : 'var(--color-bg-elevated)',
                border: `1px solid ${active ? 'rgba(253, 150, 68, 0.15)' : 'var(--color-border-subtle)'}`,
            }}
        >
            <motion.div
                animate={active ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
            >
                <Flame
                    className="w-3.5 h-3.5"
                    style={{ color: active ? 'var(--color-fire)' : 'var(--color-text-muted)' }}
                />
            </motion.div>
            <span
                className="text-xs font-bold tabular-nums"
                style={{ color: active ? 'var(--color-fire)' : 'var(--color-text-muted)' }}
            >
                {count}
            </span>
        </motion.div>
    );
}
