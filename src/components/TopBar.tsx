import { motion } from 'framer-motion';
import { Sparkles, Plus, Focus, Search } from 'lucide-react';
import StreakBadge from './StreakBadge';
import ViewSwitcher from './ViewSwitcher';
import ThemeToggle from './ThemeToggle';
import type { ViewMode } from '../types';
import type { Theme } from '../hooks/useTheme';

interface TopBarProps {
    streak: number;
    currentView: ViewMode;
    onViewChange: (view: ViewMode) => void;
    theme: Theme;
    onToggleTheme: () => void;
    onAddTask: () => void;
    onEnterFocus: () => void;
    onOpenCommandPalette: () => void;
    hasFocusTarget: boolean;
}

export default function TopBar({
    streak,
    currentView,
    onViewChange,
    theme,
    onToggleTheme,
    onAddTask,
    onEnterFocus,
    onOpenCommandPalette,
    hasFocusTarget,
}: TopBarProps) {
    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col gap-4 px-4 sm:px-8 py-5"
        >
            {/* Top row: Brand + Actions */}
            <div className="flex items-center justify-between">
                {/* Brand */}
                <div className="flex items-center gap-3">
                    <motion.div
                        whileHover={{ rotate: 12, scale: 1.08 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg"
                        style={{
                            background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-light))',
                            boxShadow: '0 4px 20px var(--color-accent-glow)',
                        }}
                    >
                        <Sparkles className="w-5 h-5 text-white" />
                    </motion.div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
                            Mohimaty <span className="opacity-40 font-light text-sm ml-1">مهمتي</span>
                        </h1>
                        <p className="text-[10px] font-medium" style={{ color: 'var(--color-text-muted)' }}>
                            Your focused productivity space
                        </p>
                    </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-2">
                    <StreakBadge count={streak} />

                    {/* Search Shortcut */}
                    <motion.button
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={onOpenCommandPalette}
                        className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl cursor-pointer"
                        style={{
                            background: 'var(--color-bg-elevated)',
                            border: '1px solid var(--color-border-subtle)',
                            color: 'var(--color-text-muted)',
                        }}
                        aria-label="Open command palette"
                    >
                        <Search className="w-3.5 h-3.5" />
                        <span className="text-xs">Search</span>
                        <kbd
                            className="text-[9px] px-1.5 py-0.5 rounded ml-1"
                            style={{
                                background: 'var(--color-bg-card)',
                                border: '1px solid var(--color-border)',
                            }}
                        >
                            ⌘K
                        </kbd>
                    </motion.button>

                    <ThemeToggle theme={theme} onToggle={onToggleTheme} />

                    {/* Focus */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onEnterFocus}
                        disabled={!hasFocusTarget}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{
                            background: hasFocusTarget
                                ? 'linear-gradient(135deg, var(--color-accent), var(--color-accent-light))'
                                : 'var(--color-bg-elevated)',
                            color: hasFocusTarget ? '#fff' : 'var(--color-text-secondary)',
                            boxShadow: hasFocusTarget ? '0 4px 16px var(--color-accent-glow)' : 'none',
                        }}
                        aria-label="Enter focus mode"
                    >
                        <Focus className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Focus</span>
                    </motion.button>

                    {/* Add Task */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onAddTask}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                        style={{
                            background: 'var(--color-bg-elevated)',
                            color: 'var(--color-text-primary)',
                            border: '1px solid var(--color-border)',
                        }}
                        aria-label="Add new task"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">New</span>
                    </motion.button>
                </div>
            </div>

            {/* Bottom row: View Switcher + Filters slot */}
            <div className="flex items-center justify-between">
                <ViewSwitcher currentView={currentView} onViewChange={onViewChange} />
            </div>
        </motion.header>
    );
}
