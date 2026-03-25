
import { formatDateByLocale } from '@/lib/formatDate'

/**
 * Format date by locale with error handling:
 * - fa-AF / ps: Jalali 1404/05/21 (YYYY/MM/DD)
 * - en: Gregorian 2026/06/21 (YYYY/MM/DD)
 * - Returns original string on error
 */
export const formatDateSafe = (
    dateString?: string | null,
    locale?: string
): string => {
    try {
        return formatDateByLocale(dateString, locale)
    } catch {
        return dateString || ''
    }
}
