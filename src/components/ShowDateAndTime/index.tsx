import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import moment from 'moment-jalaali'
import { useLocale } from 'next-intl'
import React from 'react'
export type ShowDateAndTimeProps = {
    className?: string
    showTime?: boolean
    showDate?: boolean
    date?: Date | string
}
export default function ShowDateAndTime({
    className,
    date,
    showDate,
    showTime,
}: ShowDateAndTimeProps) {
    const locale = useLocale()
    if (!date) return null
    if (showDate && showTime)
        return (
            <span className={cn('', className)} dir="ltr">
                {moment(date).format(
                    locale === 'ps' || locale === 'fa-AF'
                        ? 'jYYYY/jMM/jDD - hh:mm A'
                        : 'YYYY/MMM/DD - hh:mm A'
                )}
            </span>
        )
    if (showDate)
        return (
            <span className={cn('', className)} dir="ltr">
                {moment(date).format(
                    locale === 'ps' || locale === 'fa-AF'
                        ? 'jYYYY/jMM/jDD'
                        : 'YYYY/MMM/DD'
                )}
            </span>
        )
    if (showTime)
        return (
            <span className={cn('', className)} dir="ltr">
                {moment(date).format('hh:mm A')}
            </span>
        )
}
