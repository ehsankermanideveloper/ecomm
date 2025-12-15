'use client'
import gregorian from 'react-date-object/calendars/gregorian'
import persian from 'react-date-object/calendars/persian'
import gregorian_en from 'react-date-object/locales/gregorian_en'
import DatePicker, { DateObject } from 'react-multi-date-picker'

import { CalendarLocaleKey, getCalendarAndLocale } from './CalendarLocale'
import { cn } from '@/lib/utils'

type FaEnDatePickerProps = {
    value?: string // "YYYY-MM-DD" میلادی
    onChange: (value: string) => void
    lang: CalendarLocaleKey // "fa-AF" | "ps" | "en"
    minDate?: string // optional "YYYY-MM-DD" (gregorian)
    maxDate?: string
    label?: string
    className?: string
    error?: string
}

export default function FaEnDatePicker({
    value,
    onChange,
    lang = 'fa-AF',
    maxDate,
    minDate,
    error,
    label,
    className,
}: FaEnDatePickerProps) {
    const { calendar, locale } = getCalendarAndLocale(lang)


    const pickerValue = value
        ? new DateObject({
              date: value,
              format: 'YYYY-MM-DD',
              calendar: gregorian,
          }).convert(calendar)
        : null

    const handleChange = (date: DateObject | null) => {
        if (!date) {
            onChange('')
            return
        }

        const g = date.convert(gregorian, gregorian_en)
        const formatted = g.format('YYYY-MM-DD')
        onChange(formatted)
    }
    const pickerMin = minDate
        ? new DateObject({
              date: minDate,
              format: 'YYYY-MM-DD',
              calendar: gregorian,
          }).convert(persian)
        : undefined

    const pickerMax = maxDate
        ? new DateObject({
              date: maxDate,
              format: 'YYYY-MM-DD',
              calendar: gregorian,
          }).convert(persian)
        : undefined

    const currentDate = pickerMax ?? undefined

    return (
        <div className="flex w-full flex-col items-start justify-start gap-0">
            <span className="text-sm font-medium text-grayscale-700">
                {label}
            </span>
            <DatePicker
                value={pickerValue}
                onChange={handleChange}
                calendar={calendar}
                autoFocus={false}
                locale={locale}
                format="YYYY/MM/DD"
                style={{
                    direction: lang === 'en' ? 'ltr' : 'rtl',
                    width: '100%',
                }}
                inputClass={cn(
                    'w-full border px-3 rounded-[8px] border-grayscale-300 h-10',
                    className
                )}
                containerStyle={{ width: '100%' }}
                minDate={pickerMin}
                maxDate={pickerMax}
                currentDate={currentDate}
            />
            {error && <span className={cn('text-red-500')}>{error}</span>}
        </div>
    )
}
