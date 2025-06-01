import React, { Dispatch, SetStateAction, useMemo, useCallback } from 'react'
import {
    Calendar,
    CalendarProps,
    DayValue,
    Locale,
} from '@amir04lm26/react-modern-calendar-date-picker'
import { useParams } from 'next/navigation'
import moment from 'moment-jalaali'
import { calendarDari, calendarEN, calendarPS } from './calendarLocal'

interface CalendarLocale {
    'fa-AF': Locale
    ps: Locale
    en: Locale
}

const calendarLocale: CalendarLocale = {
    'fa-AF': calendarDari,
    ps: calendarPS,
    en: calendarEN,
}

type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

interface CustomCalendarProps
    extends Optional<CalendarProps<DayValue>, 'value'> {
    date?: string | undefined
    setDate?: Dispatch<SetStateAction<string | undefined>>
    dateFormat?: string
    minAge?: number
    maxAge?: number

    onError?: (error: Error) => void
    onDateChange?: (formattedDate: string) => void
}

export const CustomCalendar = React.memo(
    ({
        date,
        setDate,
        dateFormat = 'YYYY-MM-DD',
        minAge,
        maxAge,

        onError,
        onDateChange,
        ...props
    }: CustomCalendarProps) => {
        const { locale } = useParams()
        const isJalaali = locale === 'fa-AF' || locale === 'ps'

        const getDateObject = useCallback(
            (inputDate?: string): DayValue => {
                try {
                    const momentDate = inputDate ? moment(inputDate) : moment()
                    const defaultOffset = inputDate ? 0 : minAge ?? 0

                    return {
                        year: isJalaali
                            ? momentDate.jYear() - defaultOffset
                            : momentDate.year() - defaultOffset,
                        month: isJalaali
                            ? momentDate.jMonth() + 1
                            : momentDate.month() + 1,
                        day: isJalaali ? momentDate.jDate() : momentDate.date(),
                    }
                } catch (error) {
                    onError?.(
                        error instanceof Error
                            ? error
                            : new Error('Invalid date')
                    )
                    return {
                        year: isJalaali
                            ? Number(moment().format('jYYYY')) - (minAge ?? 0)
                            : moment().year() - (minAge ?? 0),
                        month: isJalaali
                            ? Number(moment().format('jMM'))
                            : moment().month() + 1,
                        day: isJalaali
                            ? Number(moment().format('jDD'))
                            : moment().date(),
                    }
                }
            },
            [isJalaali, minAge, onError]
        )

        const minimumDate = useMemo(
            () =>
                minAge
                    ? {
                          year: isJalaali
                              ? Number(moment().format('jYYYY')) - minAge
                              : moment().year() - minAge,
                          month: isJalaali
                              ? Number(moment().format('jMM'))
                              : moment().month() + 1,
                          day: isJalaali
                              ? Number(moment().format('jDD'))
                              : moment().date(),
                      }
                    : undefined,
            [isJalaali, minAge]
        )

        const maximumDate = useMemo(
            () =>
                maxAge && minimumDate
                    ? {
                          year: minimumDate.year + maxAge,
                          month: minimumDate.month,
                          day: minimumDate.day,
                      }
                    : undefined,
            [isJalaali, maxAge]
        )

        const handleDateChange = useCallback(
            (selectedDate: DayValue) => {
                try {
                    if (!selectedDate) return

                    const formattedDate = isJalaali
                        ? moment(
                              `${selectedDate.year}-${selectedDate.month}-${selectedDate.day}`,
                              'jYYYY-jM-jD'
                          ).format(dateFormat)
                        : moment(
                              `${selectedDate.year}-${selectedDate.month}-${selectedDate.day}`,
                              'YYYY-M-D'
                          ).format(dateFormat)

                    setDate?.(formattedDate)
                    onDateChange?.(formattedDate)
                } catch (error) {
                    onError?.(
                        error instanceof Error
                            ? error
                            : new Error('Date formatting error')
                    )
                }
            },
            [dateFormat, isJalaali]
        )

        return (
            <Calendar
                locale={
                    calendarLocale[locale as keyof CalendarLocale] || calendarEN
                }
                value={getDateObject(date as string)}
                onChange={handleDateChange}
                maximumDate={maximumDate}
                minimumDate={minimumDate}
                {...props}
            />
        )
    }
)

export default CustomCalendar
