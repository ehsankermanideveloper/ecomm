import { Locale } from 'date-fns'
import { faIR, enUS } from 'date-fns/locale'

const dariLocale: Locale = {
    ...faIR,
    code: 'fa-AF',
    localize: {
        ...faIR.localize,
        month: (n: number) =>
            [
                'حمل',
                'ثور',
                'جوزا',
                'سرطان',
                'اسد',
                'سنبله',
                'میزان',
                'عقرب',
                'قوس',
                'جدی',
                'دلو',
                'حوت',
            ][n],
    },
    options: {
        ...faIR.options,
        weekStartsOn: 6,
    },
}

const pashtoLocale: Locale = {
    ...faIR,
    code: 'ps',
    localize: {
        ...faIR.localize,
        // day: (n: number) =>
        //     [
        //         'شنبه',
        //         'یک‌شنبه',
        //         'دوشنبه',
        //         'سې‌شنبه',
        //         'چهارشنبه',
        //         'جمعه',
        //         'پنج‌شنبه',
        //     ][n],
        month: (n: number) =>
            [
                'وری',
                'غویی',
                'غبرګولی',
                'چنګاښ',
                'زمری',
                'وږی',
                'تله',
                'لړم',
                'لیندی',
                'مرغومی',
                'سلواغه',
                'كب',
            ][n],
        ordinalNumber: (n: number) => `${n}م`, // مثال: 1م
        era: (n: number) => ['له میلاد څخه وړاندې', 'له میلاد وروسته'][n], // قبل و بعد از میلاد
    },
    formatLong: {
        ...faIR.formatLong,
        date: () => 'yyyy/MM/dd', // فرمت تاریخ: ۱۴۰۴/۰۲/۰۸
    },
    options: {
        ...faIR.options,
        weekStartsOn: 6, // شنبه به‌عنوان اولین روز هفته
    },
}

export default {
    'fa-AF': dariLocale,
    ps: pashtoLocale,
    en: enUS,
}
