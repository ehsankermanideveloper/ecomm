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
            primaryColor = '#3c44ff',
            onChange,
        },
        ref
    ) => {
        const [count, { startCountdown, stopCountdown, resetCountdown }] =
            useCountdown({
                countStart: initialSeconds,
                intervalMs: 1000,
            })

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

        // محاسبه درصد زمان باقی‌مانده
        const remainingPercentage = (count / initialSeconds) * 100

        // برای چرخش خلاف ساعت‌گرد: از صفر شروع می‌شود و به سمت circumference می‌رود
        // وقتی زمان کامل است (100%)، offset = 0
        // وقتی زمان تمام می‌شود (0%)، offset = circumference
        const offset = ((100 - remainingPercentage) / 100) * circumference

        // محاسبه موقعیت نقطه - خلاف ساعت‌گرد (از راست به چپ)
        // خلاف ساعت‌گرد یعنی زاویه کاهشی می‌شود
        const angle = (remainingPercentage * 3.6 - 90) * (Math.PI / 180)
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
                <svg width={size} height={size}>
                    {/* دایره پس‌زمینه */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="#f0f2f5"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                    />

                    {/* دایره پیشرفت - خلاف ساعت‌گرد */}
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

                {/* نقطه کوچک (Dot) */}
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
                        stroke={count > 0 ? primaryColor : '#f0f2f5'}
                        strokeWidth={2}
                        style={{ transition: 'all 1s linear' }}
                    />
                </svg>

                {/* نمایش ثانیه */}
                <div
                    style={{
                        position: 'absolute',
                        fontSize: size * 0.28,
                        color: count > 0 ? primaryColor : '#f0f2f5',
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
