import { motion } from 'framer-motion';
import { CheckCircle2, Target, Flame, TrendingUp } from 'lucide-react';

interface StatsOverviewProps {
    todayCompleted: number;
    todayTotal: number;
    streak: number;
    habitsCompletedToday: number;
    totalHabits: number;
}

export default function StatsOverview({
    todayCompleted,
    todayTotal,
    streak,
    habitsCompletedToday,
    totalHabits,
}: StatsOverviewProps) {
    const completionRate = todayTotal > 0 ? Math.round((todayCompleted / todayTotal) * 100) : 0;

    const stats = [
        {
            label: 'Completed',
            value: `${todayCompleted}/${todayTotal}`,
            icon: CheckCircle2,
            color: 'var(--color-success)',
            bg: 'var(--color-success-glow)',
        },
        {
            label: 'Streak',
            value: `${streak} day${streak !== 1 ? 's' : ''}`,
            icon: Flame,
            color: 'var(--color-fire)',
            bg: 'rgba(253, 150, 68, 0.1)',
        },
        {
            label: 'Habits',
            value: `${habitsCompletedToday}/${totalHabits}`,
            icon: Target,
            color: 'var(--color-accent-light)',
            bg: 'var(--color-accent-subtle)',
        },
        {
            label: 'Rate',
            value: `${completionRate}%`,
            icon: TrendingUp,
            color: 'var(--color-warning)',
            bg: 'rgba(253, 203, 110, 0.1)',
        },
    ];

    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="rounded-2xl p-4"
                        style={{
                            background: 'var(--color-bg-secondary)',
                            border: '1px solid var(--color-border-subtle)',
                        }}
                    >
                        <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center mb-3"
                            style={{ background: stat.bg }}
                        >
                            <Icon className="w-4 h-4" style={{ color: stat.color }} />
                        </div>
                        <p
                            className="text-lg font-bold tracking-tight"
                            style={{ color: 'var(--color-text-primary)' }}
                        >
                            {stat.value}
                        </p>
                        <p
                            className="text-[11px] font-medium mt-0.5"
                            style={{ color: 'var(--color-text-muted)' }}
                        >
                            {stat.label}
                        </p>
                    </motion.div>
                );
            })}
        </div>
    );
}
