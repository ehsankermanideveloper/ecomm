import { Locale } from '@amir04lm26/react-modern-calendar-date-picker'
import moment from 'moment-jalaali'

export const calendarEN: Locale = {
    months: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
    ],

    weekDays: [
        {
            name: 'Sunday',
            short: 'S',
            isWeekend: true,
        },
        {
            name: 'Monday',
            short: 'M',
        },
        {
            name: 'Tuesday',
            short: 'T',
        },
        {
            name: 'Wednesday',
            short: 'W',
        },
        {
            name: 'Thursday',
            short: 'T',
        },
        {
            name: 'Friday',
            short: 'F',
        },
        {
            name: 'Saturday',
            short: 'S',
            isWeekend: true,
        },
    ],

    weekStartingIndex: 0,

    getToday(gregorainTodayObject) {
        return gregorainTodayObject
    },

    toNativeDate(date) {
        return new Date(date.year, date.month - 1, date.day)
    },

    getMonthLength(date) {
        return new Date(date.year, date.month, 0).getDate()
    },

    transformDigit(digit) {
        return digit
    },

    nextMonth: 'Next Month',
    previousMonth: 'Previous Month',
    openMonthSelector: 'Open Month Selector',
    openYearSelector: 'Open Year Selector',
    closeMonthSelector: 'Close Month Selector',
    closeYearSelector: 'Close Year Selector',
    defaultPlaceholder: 'Select...',

    from: 'from',
    to: 'to',

    digitSeparator: ',',

    yearLetterSkip: 0,

    isRtl: false,
}

export const calendarDari: Locale = {
    months: [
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
    ],

    weekDays: [
        {
            name: 'شنبه',
            short: 'ش',
            isWeekend: true,
        },
        {
            name: 'یک‌شنبه',
            short: 'ی',
        },
        {
            name: 'دوشنبه',
            short: 'د',
        },
        {
            name: 'سه‌شنبه',
            short: 'س',
        },
        {
            name: 'چهارشنبه',
            short: 'چ',
        },
        {
            name: 'پنج‌شنبه',
            short: 'پ',
        },
        {
            name: 'جمعه',
            short: 'ج',
            isWeekend: true,
        },
    ],

    weekStartingIndex: 0,

    getToday(gregorianTodayObject) {
        const jalaaliDate = moment(gregorianTodayObject).format('jYYYY/jMM/jDD')
        const [year, month, day] = jalaaliDate.split('/').map(Number)
        return { year, month, day }
    },

    toNativeDate(date) {
        return moment(
            `${date.year}-${date.month}-${date.day}`,
            'jYYYY-jMM-jDD'
        ).toDate()
    },

    getMonthLength(date) {
        return moment.jDaysInMonth(date.year, date.month - 1)
    },

    transformDigit(digit) {
        return digit
    },

    nextMonth: 'ماه بعدی',
    previousMonth: 'ماه قبلی',
    openMonthSelector: 'انتخاب ماه',
    openYearSelector: 'انتخاب سال',
    closeMonthSelector: 'بستن انتخاب ماه',
    closeYearSelector: 'بستن انتخاب سال',
    defaultPlaceholder: 'انتخاب کنید...',

    from: 'از',
    to: 'تا',

    digitSeparator: '،',

    yearLetterSkip: 0,

    isRtl: true,
}

export const calendarPS: Locale = {
    months: [
        'وری',
        'غويی',
        'غبرګولی',
        'چنګاښ',
        'زمری',
        'وږی',
        'تله',
        'لړم',
        'لیندی',
        'مرغومی',
        'سلواغه',
        'کب',
    ],

    weekDays: [
        {
            name: 'شنبې',
            short: 'ش',
            isWeekend: true,
        },
        {
            name: 'يکشنبې',
            short: 'ی',
            isWeekend: false,
        },
        {
            name: 'دوشنبې',
            short: 'د',
        },
        {
            name: 'سې شنبې',
            short: 'س',
        },
        {
            name: 'چهارشنبې',
            short: 'چ',
        },
        {
            name: 'پنجشنبې',
            short: 'پ',
        },
        {
            name: 'جمعه',
            short: 'ج',
            isWeekend: true,
        },
    ],

    weekStartingIndex: 0,

    getToday(gregorianTodayObject) {
        const jalaaliDate = moment(gregorianTodayObject).format('jYYYY/jMM/jDD')
        const [year, month, day] = jalaaliDate.split('/').map(Number)
        return { year, month, day }
    },

    toNativeDate(date) {
        return moment(
            `${date.year}-${date.month}-${date.day}`,
            'jYYYY-jMM-jDD'
        ).toDate()
    },

    getMonthLength(date) {
        return moment.jDaysInMonth(date.year, date.month - 1)
    },

    transformDigit(digit) {
        return digit
    },

    nextMonth: 'راتلونکې میاشت',
    previousMonth: 'تېره میاشت',
    openMonthSelector: 'میاشت غوره کړئ',
    openYearSelector: 'کال غوره کړئ',
    closeMonthSelector: 'د میاشتې انتخاب بند کړئ',
    closeYearSelector: 'د کال انتخاب بند کړئ',
    defaultPlaceholder: 'غوره کړئ...',

    from: 'له',
    to: 'تر',

    digitSeparator: '،',

    yearLetterSkip: 0,

    isRtl: true,
}
