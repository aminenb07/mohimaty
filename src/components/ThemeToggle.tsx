import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';

interface ThemeToggleProps {
    theme: Theme;
    onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={onToggle}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
            style={{
                background: 'var(--color-bg-elevated)',
                border: '1px solid var(--color-border-subtle)',
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
            <motion.div
                initial={false}
                animate={{ rotate: theme === 'dark' ? 0 : 180, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
                {theme === 'dark' ? (
                    <Moon className="w-4 h-4" style={{ color: 'var(--color-accent-light)' }} />
                ) : (
                    <Sun className="w-4 h-4" style={{ color: 'var(--color-warning)' }} />
                )}
            </motion.div>
        </motion.button>
    );
}
