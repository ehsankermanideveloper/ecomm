import React from 'react'

import { formatInTimeZone } from 'date-fns-tz'

import { format } from 'date-fns'
import { format as formatJalali } from 'date-fns-jalali'
import { cn } from '@/lib/utils'

interface LocaleDateFormatterProps {
    isoDate: string
    locale: 'en' | 'fa' | string
    showTime?: boolean
    className?: string
}

const LocaleDateFormatter: React.FC<LocaleDateFormatterProps> = ({
    isoDate,
    locale,
    showTime = false,
    className,
}) => {
    const timeZone = 'Asia/Kabul'

    let formattedDate: string
    let calendarSystem: string

    try {
        if (locale === 'en') {
            calendarSystem = 'Gregorian Calendar (Georgian)'

            formattedDate = format(isoDate, 'MMM dd, yyyy')
        } else {
            calendarSystem = 'Solar Hijri Calendar (Persian)'
            const dateObj = new Date(isoDate)
            const localTimeInBerlin = formatInTimeZone(
                isoDate,
                timeZone,
                'HH:mm:ss'
            )
            const jalaliDatePart = formatJalali(dateObj, 'yyyy/MM/dd')

            formattedDate = showTime
                ? `${jalaliDatePart} - ${localTimeInBerlin}`
                : `${jalaliDatePart}`
        }

        return <span className={cn('', className)}>{formattedDate}</span>
    } catch (error) {
        console.error('Error formatting date:', error)
        return <div>Invalid date provided.</div>
    }
}

export default LocaleDateFormatter
