'use client'
import DatePicker, { DateObject } from 'react-multi-date-picker'
import persian from 'react-date-object/calendars/persian'
import gregorian from 'react-date-object/calendars/gregorian'
import gregorian_en from 'react-date-object/locales/gregorian_en'
import { calendarDari } from './calendarDariLocale'

type FaEnDatePickerProps = {
    value?: string // "2000-10-01"
    onChange: (value: string) => void // returns "YYYY-MM-DD"
}

export default function FaEnDatePicker({
    value,
    onChange,
}: FaEnDatePickerProps) {
    const pickerValue = value
        ? new DateObject({
              date: value,
              format: 'YYYY-MM-DD',
              calendar: gregorian,
          }).convert(persian)
        : null

    const handleChange = (date: DateObject | null) => {
        if (!date) {
            onChange('')
            return
        }

        const gregorianDate = date.convert(gregorian, gregorian_en)
        const formatted = gregorianDate.format('YYYY-MM-DD')

        onChange(formatted)
    }

    return (
        <DatePicker
            value={pickerValue}
            onChange={handleChange}
            calendar={persian}
            locale={calendarDari}
            style={{ direction: 'rtl' }}
            format="YYYY/MM/DD"
        />
    )
}
