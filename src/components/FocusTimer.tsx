import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface FocusTimerProps {
    timeLeft: number;
    isRunning: boolean;
    timerMode: 'work' | 'break';
    progressPercent: number;
    onStart: () => void;
    onPause: () => void;
    onReset: () => void;
}

function formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export default function FocusTimer({
    timeLeft,
    isRunning,
    timerMode,
    progressPercent,
    onStart,
    onPause,
    onReset,
}: FocusTimerProps) {
    const radius = 90;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

    const isWork = timerMode === 'work';

    return (
        <div className="flex flex-col items-center">
            {/* Timer Ring */}
            <div className="relative w-56 h-56 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
                    {/* Background ring */}
                    <circle
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="6"
                    />
                    {/* Progress ring */}
                    <motion.circle
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="none"
                        stroke={isWork ? 'var(--color-accent)' : 'var(--color-success)'}
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                </svg>

                {/* Center Content */}
                <div className="text-center z-10">
                    <motion.p
                        key={timeLeft}
                        initial={{ scale: 1.05 }}
                        animate={{ scale: 1 }}
                        className="text-5xl font-bold tracking-tight tabular-nums"
                        style={{ color: 'var(--color-text-primary)' }}
                    >
                        {formatTime(timeLeft)}
                    </motion.p>
                    <p
                        className="text-xs font-medium mt-1 uppercase tracking-widest"
                        style={{ color: isWork ? 'var(--color-accent-light)' : 'var(--color-success)' }}
                    >
                        {isWork ? 'Focus' : 'Break'}
                    </p>
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4 mt-6">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onReset}
                    className="p-3 rounded-full cursor-pointer"
                    style={{
                        background: 'rgba(255,255,255,0.06)',
                        color: 'var(--color-text-secondary)',
                    }}
                    aria-label="Reset timer"
                >
                    <RotateCcw className="w-5 h-5" />
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={isRunning ? onPause : onStart}
                    className="p-5 rounded-full cursor-pointer"
                    style={{
                        background: isWork
                            ? 'linear-gradient(135deg, var(--color-accent), var(--color-accent-light))'
                            : 'linear-gradient(135deg, var(--color-success), #00d2d3)',
                        color: '#fff',
                        boxShadow: isWork
                            ? '0 8px 32px var(--color-accent-glow)'
                            : '0 8px 32px rgba(0, 184, 148, 0.3)',
                    }}
                    aria-label={isRunning ? 'Pause timer' : 'Start timer'}
                >
                    {isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                </motion.button>

                {/* Spacer for symmetry */}
                <div className="w-11" />
            </div>
        </div>
    );
}
