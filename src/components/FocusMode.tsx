import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Coffee, Zap } from 'lucide-react';
import FocusTimer from './FocusTimer';
import confetti from 'canvas-confetti';
import type { Task } from '../types';

interface FocusModeProps {
    isActive: boolean;
    task: Task | undefined;
    timeLeft: number;
    isRunning: boolean;
    timerMode: 'work' | 'break';
    progressPercent: number;
    sessionCount: number;
    onStart: () => void;
    onPause: () => void;
    onReset: () => void;
    onComplete: () => void;
    onBreak: () => void;
    onExit: () => void;
}

const MOTIVATIONAL = [
    'Deep work, deep results.',
    'One thing at a time.',
    'Stay in the flow.',
    'You\'re making progress.',
    'Focus is your superpower.',
    'Small steps, big impact.',
];

export default function FocusMode({
    isActive,
    task,
    timeLeft,
    isRunning,
    timerMode,
    progressPercent,
    sessionCount,
    onStart,
    onPause,
    onReset,
    onComplete,
    onBreak,
    onExit,
}: FocusModeProps) {
    const handleComplete = () => {
        confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.55 },
            zIndex: 10000,
            colors: ['#6c5ce7', '#a29bfe', '#00b894', '#fdcb6e', '#ff6b6b', '#55efc4'],
        });
        onComplete();
    };

    const motivation = MOTIVATIONAL[Math.floor(Math.random() * MOTIVATIONAL.length)];

    return (
        <AnimatePresence>
            {isActive && task && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="fixed inset-0 z-[100] flex items-center justify-center"
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 glass-strong" />

                    {/* Ambient Orbs */}
                    <motion.div
                        animate={{
                            x: [0, 40, -30, 0],
                            y: [0, -30, 40, 0],
                            scale: [1, 1.1, 0.9, 1],
                        }}
                        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                        className="absolute top-[20%] left-[15%] w-80 h-80 rounded-full blur-[140px] opacity-15"
                        style={{ background: timerMode === 'work' ? 'var(--color-accent)' : 'var(--color-success)' }}
                    />
                    <motion.div
                        animate={{
                            x: [0, -40, 30, 0],
                            y: [0, 30, -40, 0],
                            scale: [1, 0.9, 1.1, 1],
                        }}
                        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                        className="absolute bottom-[20%] right-[15%] w-60 h-60 rounded-full blur-[120px] opacity-12"
                        style={{ background: timerMode === 'work' ? 'var(--color-accent-light)' : '#00d2d3' }}
                    />
                    <motion.div
                        animate={{
                            x: [0, 20, -15, 0],
                            y: [0, -20, 25, 0],
                        }}
                        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                        className="absolute top-[50%] left-[60%] w-40 h-40 rounded-full blur-[100px] opacity-8"
                        style={{ background: 'var(--color-warning)' }}
                    />

                    {/* Content Card */}
                    <motion.div
                        initial={{ scale: 0.88, y: 40, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.88, y: 40, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.1 }}
                        className="relative z-10 flex flex-col items-center px-6 sm:px-12 py-10 max-w-lg w-full mx-4 rounded-3xl"
                        style={{
                            background: 'rgba(16, 19, 29, 0.5)',
                            backdropFilter: 'blur(60px)',
                            border: '1px solid rgba(255,255,255,0.06)',
                        }}
                    >
                        {/* Exit Button */}
                        <button
                            onClick={onExit}
                            className="absolute top-4 right-4 p-2 rounded-xl cursor-pointer transition-all hover:opacity-100 opacity-40"
                            style={{
                                color: 'var(--color-text-secondary)',
                                background: 'rgba(255,255,255,0.04)',
                            }}
                            aria-label="Exit focus mode"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Mode Label */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center gap-2 mb-2"
                        >
                            <div
                                className="w-2 h-2 rounded-full animate-pulse"
                                style={{ background: timerMode === 'work' ? 'var(--color-accent)' : 'var(--color-success)' }}
                            />
                            <span
                                className="text-[10px] font-bold uppercase tracking-[0.25em]"
                                style={{
                                    color: timerMode === 'work' ? 'var(--color-accent-light)' : 'var(--color-success)',
                                }}
                            >
                                {timerMode === 'work' ? 'Deep Focus' : 'Break Time'}
                            </span>
                        </motion.div>

                        {/* Task Title */}
                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-xl sm:text-2xl font-bold text-center mb-2 leading-snug"
                            style={{ color: 'var(--color-text-primary)' }}
                        >
                            {task.title}
                        </motion.h2>

                        {/* Motivational Text */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-xs mb-8 italic"
                            style={{ color: 'var(--color-text-muted)' }}
                        >
                            "{motivation}"
                        </motion.p>

                        {/* Timer */}
                        <FocusTimer
                            timeLeft={timeLeft}
                            isRunning={isRunning}
                            timerMode={timerMode}
                            progressPercent={progressPercent}
                            onStart={onStart}
                            onPause={onPause}
                            onReset={onReset}
                        />

                        {/* Session Count */}
                        {sessionCount > 0 && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex items-center gap-1.5 mt-4"
                            >
                                <Zap className="w-3 h-3" style={{ color: 'var(--color-warning)' }} />
                                <span className="text-[11px] font-medium" style={{ color: 'var(--color-text-muted)' }}>
                                    {sessionCount} session{sessionCount > 1 ? 's' : ''} completed
                                </span>
                            </motion.div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex items-center gap-3 mt-8">
                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={handleComplete}
                                className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold cursor-pointer"
                                style={{
                                    background: 'linear-gradient(135deg, var(--color-success), #00d2d3)',
                                    color: '#fff',
                                    boxShadow: '0 8px 24px var(--color-success-glow)',
                                }}
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                Complete
                            </motion.button>

                            {timerMode === 'work' && (
                                <motion.button
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.96 }}
                                    onClick={onBreak}
                                    className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-medium cursor-pointer"
                                    style={{
                                        background: 'rgba(255,255,255,0.05)',
                                        color: 'var(--color-text-secondary)',
                                        border: '1px solid var(--color-border)',
                                    }}
                                >
                                    <Coffee className="w-4 h-4" />
                                    Break
                                </motion.button>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
