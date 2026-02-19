import React, {
    useEffect,
    useImperativeHandle,
    forwardRef,
    useRef,
} from 'react'
import { useCountdown } from 'usehooks-ts'

interface TimerProps {
    initialSeconds?: number
    size?: number
    strokeWidth?: number
    primaryColor?: string
    onChange?: (remainingSeconds: number) => void
}

export interface CircularTimerRef {
    reset?: () => void
}

const CircularTimer = forwardRef<CircularTimerRef, TimerProps>(
    (
        {
            initialSeconds = 30,
            size = 150,
            strokeWidth = 3,
            primaryColor = '#d1d5db',
            onChange,
        },
        ref
    ) => {
        const [count, { startCountdown, stopCountdown, resetCountdown }] =
            useCountdown({
                countStart: initialSeconds,
                intervalMs: 1000,
            })

        const initialSecondsRef = useRef(initialSeconds)

        useImperativeHandle(
            ref,
            () => ({
                reset: () => {
                    resetCountdown()
                    startCountdown()
                },
            }),
            [resetCountdown, startCountdown]
        )

        useEffect(() => {
            if (onChange) {
                onChange(count)
            }
        }, [count, onChange])

        useEffect(() => {
            startCountdown()
            return () => stopCountdown()
        }, [startCountdown, stopCountdown])

        const dotRadius = strokeWidth * 1.5
        const padding = dotRadius + 2
        const radius = size / 2 - padding
        const circumference = radius * 2 * Math.PI

        // محاسبه درصد پیشرفت
        const progressPercentage = (count / initialSeconds) * 100

        // برای چرخش ساعت‌گرد، آفست را مستقیماً از درصد محاسبه می‌کنیم
        const offset = ((100 - progressPercentage) / 100) * circumference

        // محاسبه موقعیت نقطه (Indicator) به صورت ساعت‌گرد
        // زاویه شروع از -90 درجه (بالا) و حرکت به سمت مثبت (راست)
        const angle = ((100 - progressPercentage) * 3.6 - 90) * (Math.PI / 180)
        const dotX = size / 2 + radius * Math.cos(angle)
        const dotY = size / 2 + radius * Math.sin(angle)

        return (
            <div
                style={{
                    position: 'relative',
                    width: size,
                    height: size,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <svg
                    width={size}
                    height={size}
                    style={{ transform: 'scaleX(-1)' }}
                >
                    {/* scaleX(-1) باعث می‌شود پیشرفت دایره ساعت‌گرد به نظر برسد */}

                    {/* دایره پس‌زمینه */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="#f0f2f5"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        style={{
                            transform: 'scaleX(-1)',
                            transformOrigin: 'center',
                        }}
                    />

                    {/* دایره پیشرفت اصلی */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke={primaryColor}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        style={{
                            transition: 'stroke-dashoffset 1s linear',
                            transform: 'rotate(-90deg)',
                            transformOrigin: '50% 50%',
                        }}
                    />
                </svg>

                {/* نقطه کوچک (Dot) - جدا از SVG اصلی رندر می‌شود تا معکوس نشود */}
                <svg
                    width={size}
                    height={size}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        pointerEvents: 'none',
                    }}
                >
                    <circle
                        cx={dotX}
                        cy={dotY}
                        r={dotRadius}
                        fill="white"
                        stroke={primaryColor}
                        strokeWidth={2}
                        style={{ transition: 'all 1s linear' }}
                    />
                </svg>

                {/* نمایش ثانیه */}
                <div
                    style={{
                        position: 'absolute',
                        fontSize: size * 0.28,
                        color: '#9ca3af',
                        fontWeight: '300',
                        fontFamily: 'tabular-nums, sans-serif',
                    }}
                >
                    {count < 10 ? `0${count}` : count}
                </div>
            </div>
        )
    }
)

CircularTimer.displayName = 'CircularTimer'

export default CircularTimer
