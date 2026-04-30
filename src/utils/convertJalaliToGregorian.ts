import { DateType } from '@/_types/date'
import moment from 'moment-jalaali'

/**
 * تبدیل تاریخ شمسی (جلالی) به تاریخ میلادی (گرگوری)
 * @param year سال شمسی
 * @param month ماه شمسی (1-12)
 * @param day روز شمسی (1-31)
 * @returns تاریخ میلادی به فرمت YYYY-MM-DD
 */
export function convertJalaliToGregorian(
    year: number,
    month: number,
    day: number
): string {
    // استفاده از moment-jalaali برای تبدیل
    const jalaliDate = `${year}/${month.toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}`
    const gregorianDate = moment(jalaliDate, 'jYYYY/jMM/jDD').format(
        'YYYY-MM-DD'
    )
    return gregorianDate
}

/**
 * تبدیل تاریخ شمسی (جلالی) به تاریخ میلادی (گرگوری) با بازگرداندن آبجکت Date
 * @param year سال شمسی
 * @param month ماه شمسی (1-12)
 * @param day روز شمسی (1-31)
 * @returns آبجکت Date میلادی
 */
export function convertJalaliToGregorianDate(
    year: number,
    month: number,
    day: number
): Date {
    const jalaliDate = `${year}/${month.toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}`
    return moment(jalaliDate, 'jYYYY/jMM/jDD').toDate()
}

export default convertJalaliToGregorian

/**
 * `DateType` از دیت‌پیکر = قطعات تقویم جلالی — باید به میلادی تبدیل شود تا
 * `moment(...)` / `formatDateByLocale` آن را درست بخوانند (نه اینکه سال جلالی را به‌عنوان میلادی قالب کنیم).
 */
export const convertDateTypeToStandardDate = (date: DateType): string => {
    return convertJalaliToGregorian(date.year, date.month, date.day)
}
