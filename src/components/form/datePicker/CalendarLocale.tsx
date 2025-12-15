import persian from 'react-date-object/calendars/persian'
import gregorian from 'react-date-object/calendars/gregorian'
import gregorian_en from 'react-date-object/locales/gregorian_en'
import { calendarDari, calendarPashto } from './calendarDariLocale'

export interface CalendarLocale {
    'fa-AF': 'fa' | 'en'
    ps: 'fa' | 'en'
    en: 'fa' | 'en'
}

export type CalendarLocaleKey = keyof CalendarLocale

export const getCalendarAndLocale = (lang: CalendarLocaleKey) => {
    switch (lang) {
        case 'fa-AF':
            return { calendar: persian, locale: calendarDari }
        case 'ps':
            return { calendar: persian, locale: calendarPashto }
        case 'en':
        default:
            return { calendar: gregorian, locale: gregorian_en }
    }
}
