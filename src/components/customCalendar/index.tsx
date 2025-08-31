import {
    Calendar,
    CalendarProps,
    DayValue,
    Locale,
} from '@amir04lm26/react-modern-calendar-date-picker'
import moment from 'moment-jalaali'
import { useParams } from 'next/navigation'
import { Dispatch, SetStateAction, useCallback } from 'react'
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
    minAge?: number // Year value like 2010
    maxAge?: number // Year value like 2020

    onError?: (error: Error) => void
    onDateChange?: (formattedDate: string) => void
}
const CustomCalendar = ({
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

    const localeCalendar =
        calendarLocale[locale as keyof CalendarLocale] || calendarEN

    const minimumDate = minAge ? { year: minAge, month: 1, day: 1 } : undefined

    const maximumDate = maxAge
        ? { year: maxAge, month: 12, day: 31 }
        : undefined

    const getDateObject = useCallback(
        (inputDate?: string): DayValue => {
            try {
                const momentDate = inputDate ? moment(inputDate) : moment()
                return {
                    year: momentDate.year(),
                    month: momentDate.month() + 1,
                    day: momentDate.date(),
                }
            } catch (error) {
                onError?.(
                    error instanceof Error ? error : new Error('Invalid date')
                )
                const now = moment()
                return {
                    year: isJalaali ? now.jYear() : now.year(),
                    month: isJalaali ? now.jMonth() + 1 : now.month() + 1,
                    day: isJalaali ? now.jDate() : now.date(),
                }
            }
        },
        [isJalaali, onError, dateFormat]
    )

    const handleDateChange = useCallback(
        (selectedDate: DayValue) => {
            if (!selectedDate) return
            try {
                const formattedDate = isJalaali
                    ? moment(
                          `${selectedDate.year}-${selectedDate.month}-${selectedDate.day}`,
                          'jYYYY-jM-jD'
                      ).format('YYYY-MM-DD') // همیشه میلادی
                    : moment(
                          `${selectedDate.year}-${selectedDate.month}-${selectedDate.day}`,
                          'YYYY-M-D'
                      ).format('YYYY-MM-DD')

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
        [isJalaali]
    )

    return (
        <Calendar
            locale={localeCalendar}
            value={getDateObject(date)}
            onChange={handleDateChange}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
            {...props}
        />
    )
}

export default CustomCalendar
