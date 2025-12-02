import { cn } from '@/lib/utils'
import React, { useEffect, useRef, useState } from 'react'

type Props = {
    /** تاریخ پایان تخفیف — قابل قبول: ISO string یا Timestamp (ms) یا Date */
    endDate: string | number | Date
    /** کلاس‌های اضافی Tailwind برای کانتینر */
    className?: string
    classNameBadge?: string
    /** کال‌بک هنگام اتمام تایمر */
    onExpire?: () => void
    /** آیا روزها نمایش داده شوند */
    showDays?: boolean
    /** اگر true، ارقام را به ارقام فارسی تبدیل می‌کند */
    persianDigits?: boolean
    /** متن زمانی هنگام منقضی شدن */
    expiredText?: string
    /** стиль نمایش */
    style?: 'v1'
}

function toNumber(value: string | number | Date) {
    if (value instanceof Date) return value.getTime()
    if (typeof value === 'number') return value
    const parsed = Date.parse(value)
    return isNaN(parsed) ? Number(value) : parsed
}

function toPersianDigits(s: string) {
    const persianMap: Record<string, string> = {
        '0': '۰',
        '1': '۱',
        '2': '۲',
        '3': '۳',
        '4': '۴',
        '5': '۵',
        '6': '۶',
        '7': '۷',
        '8': '۸',
        '9': '۹',
    }
    return s.replace(/[0-9]/g, (d) => persianMap[d])
}

export default function DiscountCountdown({
    endDate,
    className,
    onExpire,
    showDays = true,
    persianDigits = false,
    expiredText = 'تخفیف به پایان رسید',
    style = 'v1',
    classNameBadge,
}: Props) {
    const endTs = toNumber(endDate)
    const [remaining, setRemaining] = useState(() =>
        Math.max(0, endTs - Date.now())
    )
    const expiredRef = useRef(false)

    useEffect(() => {
        // محافظت در برابر SSR
        if (typeof window === 'undefined') return

        const tick = () => {
            const rem = Math.max(0, endTs - Date.now())
            setRemaining(rem)
            if (rem === 0 && !expiredRef.current) {
                expiredRef.current = true
                onExpire?.()
            }
        }

        // initial tick to sync immediately
        tick()
        const id = window.setInterval(tick, 1000)
        return () => window.clearInterval(id)
    }, [endTs, onExpire])

    if (remaining <= 0) {
        return (
            <div
                className={
                    'inline-flex items-center gap-2 text-sm font-medium ' +
                    className
                }
                aria-live="polite"
            >
                <span className="rounded-md bg-gray-100 p-2 px-3 shadow-sm">
                    {expiredText}
                </span>
            </div>
        )
    }

    const totalSeconds = Math.floor(remaining / 1000)
    const days = Math.floor(totalSeconds / 86400)
    const hours = Math.floor((totalSeconds % 86400) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    const pad = (n: number) => String(n).padStart(2, '0')

    const parts: string[] = []
    if (showDays) parts.push(`${days} روز`)
    parts.push(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}`)

    let display = parts.join(' ')
    if (persianDigits) display = toPersianDigits(display)

    const Badge = ({ n }: { n: number }) => {
        return (
            <span
                className={cn(
                    'inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-white pt-1 font-semibold text-grayscale-950 max-lg:text-xs lg:h-[30px] lg:w-10',
                    classNameBadge
                )}
            >
                {String(n).padStart(2, '0')}
            </span>
        )
    }

    if (style === 'v1')
        return (
            <div
                className={cn('inline-flex items-center gap-0.5 text-base')}
                dir="ltr"
            >
                <Badge n={hours} />:
                <Badge n={minutes} />:
                <Badge n={seconds} />
            </div>
        )

    return (
        <div
            className={'inline-flex items-center gap-2 text-sm ' + className}
            aria-live="polite"
        >
            <div className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-yellow-50 to-yellow-100 p-2 shadow-sm">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4l3 3"
                    />
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 12A9 9 0 1 1 3 12a9 9 0 0 1 18 0z"
                    />
                </svg>
                <span className="font-semibold">{display}</span>
            </div>
        </div>
    )
}

/**
 * مثال استفاده:
 *
 * <DiscountCountdown
 *   endDate="2025-12-31T23:59:59Z"
 *   onExpire={() => console.log('expired')}
 *   showDays={true}
 *   persianDigits={true}
 *   className="text-sm"
 * />
 *
 * نکات:
 * - کامپوننت برای SSR محافظت شده (از اجرای setInterval در سرور جلوگیری می‌کند).
 * - endDate می‌تواند ISO string، عدد timestamp (ms) یا نمونه Date باشد.
 * - اگر بخواهید استایل دلخواه‌تری داشته باشید، می‌توانید کلا‌س‌های Tailwind را تغییر دهید.
 */
