import { cn } from '@/lib/utils'
import moment from 'moment-jalaali'
import { useLocale } from 'next-intl'
import React from 'react'
export type ShowDateAndTimeProps = {
    className?: string
    ShowTime?: boolean
    ShowDate?: boolean
    date?: Date | string
}
export default function ShowDateAndTime({
    className,
    date,
    ShowDate,
    ShowTime,
}: ShowDateAndTimeProps) {
    const locale = useLocale()
    if (!date) return null
    if (ShowDate && ShowTime)
        return (
            <span className={cn('', className)} dir="ltr">
                {moment(date).format(
                    locale === 'en'
                        ? 'YYYY/MMM/DD - HH:mm A'
                        : 'jYYYY/jMM/jDD - HH:mm A'
                )}
            </span>
        )
    if (ShowDate)
        return (
            <span className={cn('', className)} dir="ltr">
                {moment(date).format(
                    locale === 'en' ? 'YYYY/MMM/DD' : 'jYYYY/jMM/jDD'
                )}
            </span>
        )
    if (ShowTime)
        return (
            <span className={cn('', className)} dir="ltr">
                {moment(date).format('HH:mm A')}
            </span>
        )
}
