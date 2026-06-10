import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { ShowTimeToMinutes } from './ShowTimeToMinutes'

interface CountdownTimerProps {
    timeLeft: number
    seconds: number
    className?: string
    showSlider?: boolean
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({
    seconds,
    className,
    timeLeft,
    showSlider = true,
}) => {
    const progress = (timeLeft / seconds) * 100

    return (
        <div
            className={cn(
                'relative flex h-20 w-20 items-center justify-center',
                className
            )}
        >
            {showSlider && (
                <svg className="h-full w-full" viewBox="0 0 100 100">
                    <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="#3C44FF"
                        strokeWidth="4"
                    />

                    <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="#D3D3D3"
                        strokeWidth="4"
                        strokeDasharray="283"
                        strokeDashoffset={(progress / 100) * 283}
                        strokeLinecap="round"
                        initial={{ strokeDashoffset: 283 }}
                        animate={{ strokeDashoffset: (progress / 100) * 283 }}
                        transition={{ duration: 1, ease: 'linear' }}
                    />
                </svg>
            )}
            <span
                className={cn(
                    'absolute text-lg font-semibold text-gray-950',
                    timeLeft === 0 && 'text-grayscale-300'
                )}
            >
                {ShowTimeToMinutes(timeLeft)}
            </span>
        </div>
    )
}

export default CountdownTimer
