import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
    action?: { label: string; onClick: () => void };
}

export default function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center py-12 px-6 text-center"
        >
            <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'var(--color-accent-subtle)' }}
            >
                <Icon className="w-6 h-6" style={{ color: 'var(--color-accent-light)' }} />
            </div>
            <h3
                className="text-sm font-semibold mb-1.5"
                style={{ color: 'var(--color-text-secondary)' }}
            >
                {title}
            </h3>
            <p
                className="text-xs max-w-[240px] leading-relaxed"
                style={{ color: 'var(--color-text-muted)' }}
            >
                {description}
            </p>
            {action && (
                <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={action.onClick}
                    className="mt-4 px-4 py-2 rounded-xl text-xs font-medium cursor-pointer"
                    style={{
                        background: 'var(--color-accent-subtle)',
                        color: 'var(--color-accent-light)',
                        border: '1px solid rgba(108, 92, 231, 0.15)',
                    }}
                >
                    {action.label}
                </motion.button>
            )}
        </motion.div>
    );
}
