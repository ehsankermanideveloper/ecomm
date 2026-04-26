import moment from 'moment-jalaali'

/**
 * Format date to: dd / mm / yyyy (e.g., "09 / 05 / 2024")
 */
export const formatDate = (isoDate: string, locale: string): string => {
    const date = new Date(isoDate)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()

    return `${day} / ${month} / ${year}`
}

/**
 * Convert number to Persian digits
 */
export const toPersianDigits = (num: number | string): string => {
    const persianDigits = '۰۱۲۳۴۵۶۷۸۹'
    return String(num).replace(/\d/g, (d) => persianDigits[parseInt(d)])
}

/**
 * Format date by locale:
 * - fa-AF / ps: Jalali 1404/05/21 (YYYY/MM/DD)
 * - en: Gregorian 2026/06/21 (YYYY/MM/DD)
 */
export const formatDateByLocale = (
    dateString?: string | null,
    locale?: string
): string => {
    if (!dateString) return ''
    const m = moment(dateString)
    const isJalali = locale === 'fa-AF' || locale === 'ps'
    return isJalali ? m.format('jYYYY/jMM/jDD') : m.format('YYYY/MM/DD')
}

/**
 * تاریخ + ساعت بر اساس locale (۲۴ ساعته، محلی moment)
 * - fa-AF / ps: جلالی + HH:mm
 * - سایر: میلادی + HH:mm
 */
export const formatDateTimeByLocale = (
    dateString?: string | null,
    locale?: string
): string => {
    if (!dateString) return ''
    const m = moment(dateString)
    const isJalali = locale === 'fa-AF' || locale === 'ps'
    return isJalali
        ? m.format('HH:mm - jYYYY/jMM/jDD')
        : m.format('YYYY/MM/DD HH:mm')
}

/**
 * Format date to Persian abbreviated format (e.g., "۲۰۲۴/sep/۹")
 */
export const formatDateToPersian = (dateString?: string | null): string => {
    if (!dateString) return ''
    const date = new Date(dateString)
    const year = date.getFullYear()
    const day = date.getDate()
    const monthIndex = date.getMonth()

    // Month names (abbreviated)
    const months = [
        'jan',
        'feb',
        'mar',
        'apr',
        'may',
        'jun',
        'jul',
        'aug',
        'sep',
        'oct',
        'nov',
        'dec',
    ]

    return `${toPersianDigits(year)}/${months[monthIndex]}/${toPersianDigits(day)}`
}
