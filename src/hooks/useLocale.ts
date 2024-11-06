import { redirect } from 'next/navigation'
import Cookies from 'js-cookie'
import { useState, useEffect } from 'react'

export enum LocaleDirection {
    RTL = 'rtl',
    LTR = 'ltr',
}

export enum LocaleCode {
    EN = 'en',
    FA = 'fa',
    DA = 'da',
}

export enum Flag {
    'GB' = 'GB',
    'IR' = 'IR',
    'AF' = 'AF',
}

export enum LocaleName {
    ENGLISH = 'english',
    PERSIAN = 'persian',
    DARI = 'dari',
}

export type Locale = {
    status: boolean
    direction: LocaleDirection
    locale: LocaleCode
    name: LocaleName
    isDefault: boolean
    flag: Flag
}

const DEFAULT_LOCALE: Locale = {
    direction: LocaleDirection.LTR,
    locale: LocaleCode.EN,
    name: LocaleName.ENGLISH,
    status: true,
    isDefault: true,
    flag: Flag.GB,
}

const LOCALE_COOKIE_NAME = 'NEXT_LOCALE'

const useLocale = () => {
    const [currentLocale, setCurrentLocale] = useState<Locale>(DEFAULT_LOCALE)

    useEffect(() => {
        const savedLocaleCode = Cookies.get(LOCALE_COOKIE_NAME) as LocaleCode
        if (savedLocaleCode) {
            const locale = getLocaleByCode(savedLocaleCode)
            if (locale) {
                setCurrentLocale(locale)
            }
        }
    }, [])

    const locales: Locale[] = [
        {
            direction: LocaleDirection.LTR,
            locale: LocaleCode.EN,
            name: LocaleName.ENGLISH,
            status: true,
            isDefault: true,
            flag: Flag.GB,
        },
        {
            direction: LocaleDirection.RTL,
            locale: LocaleCode.FA,
            name: LocaleName.PERSIAN,
            status: true,
            isDefault: false,
            flag: Flag.IR,
        },
        {
            direction: LocaleDirection.RTL,
            locale: LocaleCode.DA,
            name: LocaleName.DARI,
            status: true,
            isDefault: false,
            flag: Flag.AF,
        },
    ]

    const getLocaleByCode = (code: LocaleCode): Locale | undefined => {
        return locales.find((loc) => loc.locale === code)
    }

    const changeLocale = (localeCode: LocaleCode) => {
        const newLocale = getLocaleByCode(localeCode)
        if (newLocale) {
            console.log('hello', { newLocale })
            setCurrentLocale(newLocale)
            Cookies.set(LOCALE_COOKIE_NAME, localeCode, { expires: 365 })
        }
    }

    const getSavedLocale = (): LocaleCode | null => {
        return Cookies.get(LOCALE_COOKIE_NAME) as LocaleCode | null
    }

    return { locales, currentLocale, changeLocale, getSavedLocale }
}

export default useLocale
