import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CountdownTimerProps {
    timeLeft: number
    seconds: number
    className?: string
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({
    seconds,
    className,
    timeLeft,
}) => {
    // const [timeLeft, setTimeLeft] = useState(seconds)

    // useEffect(() => {
    //     if (timeLeft <= 0) return

    //     const timer = setInterval(() => {
    //         setTimeLeft((prev) => prev - 1)
    //     }, 1000)

    //     return () => clearInterval(timer)
    // }, [timeLeft])

    const progress = (timeLeft / seconds) * 100

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60)
        const seconds = time % 60
        return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    }

    return (
        <div
            className={cn(
                'relative flex h-20 w-20 items-center justify-center',
                className
            )}
        >
            <svg className="h-full w-full" viewBox="0 0 100 100">
                <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#3570db"
                    strokeWidth="4"
                />

                <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#c9d0d8"
                    strokeWidth="4"
                    strokeDasharray="283"
                    strokeDashoffset={(progress / 100) * 283}
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: 283 }}
                    animate={{ strokeDashoffset: (progress / 100) * 283 }}
                    transition={{ duration: 1, ease: 'linear' }}
                />
            </svg>
            <span
                className={cn(
                    'absolute text-lg font-semibold text-gray-950',
                    timeLeft === 0 && 'text-grayscale-300'
                )}
            >
                {formatTime(timeLeft)}
            </span>
        </div>
    )
}

export default CountdownTimer
