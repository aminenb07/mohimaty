import { useEffect } from 'react';

interface ShortcutActions {
    onCommandPalette: () => void;
    onNewTask: () => void;
    onEscape: () => void;
    onToggleTheme: () => void;
}

export function useKeyboardShortcuts(actions: ShortcutActions) {
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            const isInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(
                (e.target as HTMLElement)?.tagName
            );

            // Ctrl/Cmd + K — Command Palette
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                actions.onCommandPalette();
                return;
            }

            // Ctrl/Cmd + N — New Task (only when not in input)
            if ((e.ctrlKey || e.metaKey) && e.key === 'n' && !isInput) {
                e.preventDefault();
                actions.onNewTask();
                return;
            }

            // Ctrl/Cmd + D — Toggle Theme
            if ((e.ctrlKey || e.metaKey) && e.key === 'd' && !isInput) {
                e.preventDefault();
                actions.onToggleTheme();
                return;
            }

            // Escape
            if (e.key === 'Escape') {
                actions.onEscape();
                return;
            }
        };

        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [actions]);
}
