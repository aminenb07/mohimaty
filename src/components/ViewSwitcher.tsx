import { motion } from 'framer-motion';
import { LayoutGrid, List, Calendar } from 'lucide-react';
import type { ViewMode } from '../types';

interface ViewSwitcherProps {
    currentView: ViewMode;
    onViewChange: (view: ViewMode) => void;
}

const views: { id: ViewMode; icon: typeof LayoutGrid; label: string }[] = [
    { id: 'kanban', icon: LayoutGrid, label: 'Board' },
    { id: 'list', icon: List, label: 'List' },
    { id: 'calendar', icon: Calendar, label: 'Calendar' },
];

export default function ViewSwitcher({ currentView, onViewChange }: ViewSwitcherProps) {
    return (
        <div
            className="relative flex items-center gap-0.5 p-1 rounded-xl"
            style={{
                background: 'var(--color-bg-elevated)',
                border: '1px solid var(--color-border-subtle)',
            }}
        >
            {views.map(view => {
                const isActive = currentView === view.id;
                const Icon = view.icon;

                return (
                    <button
                        key={view.id}
                        onClick={() => onViewChange(view.id)}
                        className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer z-10 transition-colors"
                        style={{
                            color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                        }}
                        aria-label={`Switch to ${view.label} view`}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="view-pill"
                                className="absolute inset-0 rounded-lg"
                                style={{
                                    background: 'var(--color-bg-card)',
                                    border: '1px solid var(--color-border)',
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                                }}
                                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                            <Icon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{view.label}</span>
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
