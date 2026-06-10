import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { formatDateByLocale, formatDateTimeByLocale } from './formatDate'

export function cn(...inputs: Array<ClassValue>) {
    return twMerge(clsx(inputs))
}

export const formatDateStandard = (dateString: string, locale: string) => {
    try {
        return formatDateByLocale(dateString, locale)
    } catch {
        return dateString
    }
}

export const formatDateTimeStandard = (dateString: string, locale: string) => {
    try {
        return formatDateTimeByLocale(dateString, locale)
    } catch {
        return dateString
    }
}
