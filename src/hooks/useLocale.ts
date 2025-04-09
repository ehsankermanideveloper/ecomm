import useLanguages, {
    LanguagesResultType,
} from '@/queries/languages/useLanguages'
import Cookies from 'js-cookie'
import { useParams } from 'next/navigation'

export enum LocaleDirection {
    RTL = 'rtl',
    LTR = 'ltr',
}

export enum LocaleCode {
    EN = 'en',
    FA_AF = 'fa-AF',
    PS = 'ps',
}

export enum Flag {
    GB = 'GB',
    IR = 'IR',
    AF = 'AF',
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
    const params = useParams()
    const localeCode = ((Cookies.get('NEXT_LOCALE') || params?.locale) ??
        DEFAULT_LOCALE.locale) as LocaleCode

    const { data } = useLanguages()
    const locales: LanguagesResultType[] = data?.result ?? []

    const getLocaleByCode = (code: string): LanguagesResultType | undefined => {
        return locales.find((loc) => loc.localeCode === code)
    }

    const getSavedLocale = (): LocaleCode | null => {
        const saved = Cookies.get(LOCALE_COOKIE_NAME)
        return Object.values(LocaleCode).includes(saved as LocaleCode)
            ? (saved as LocaleCode)
            : null
    }

    return {
        locales,
        locale: getLocaleByCode(localeCode),
        getSavedLocale,
    }
}

export default useLocale
