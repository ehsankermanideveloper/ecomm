import {
    Calendar,
    CalendarProps,
    DayValue,
    Locale,
} from '@amir04lm26/react-modern-calendar-date-picker'
import moment from 'moment-jalaali'
import { useParams } from 'next/navigation'
import { Dispatch, SetStateAction, useCallback, useEffect } from 'react'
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

    const minimumDate = minAge
        ? {
              year: isJalaali
                  ? moment(`${minAge}-01-01`, 'YYYY-MM-DD').jYear()
                  : minAge,
              month: 1,
              day: 1,
          }
        : undefined

    const maximumDate = maxAge
        ? {
              year: isJalaali
                  ? moment(`${maxAge}-12-31`, 'YYYY-MM-DD').jYear()
                  : maxAge,
              month: 12,
              day: 31,
          }
        : undefined

    const getDateObject = useCallback(
        (inputDate?: string): DayValue => {
            try {
                const momentDate = inputDate ? moment(inputDate) : moment()

                return {
                    year: isJalaali ? momentDate.jYear() : momentDate.year(),
                    month: isJalaali
                        ? momentDate.jMonth() + 1
                        : momentDate.month() + 1,
                    day: isJalaali ? momentDate.jDate() : momentDate.date(),
                }
            } catch (error) {
                onError?.(
                    error instanceof Error ? error : new Error('Invalid date')
                )
                return {
                    year: isJalaali
                        ? Number(moment().format('jYYYY'))
                        : moment().year(),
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
