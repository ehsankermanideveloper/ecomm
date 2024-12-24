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
    DA = 'fa-AF',
    PS = 'ps',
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
    const params = useParams()
    const localeCode = params?.locale ?? LocaleCode.DA

    const { data } = useLanguages()

    // const locales: Locale[] = [
    //     {
    //         direction: LocaleDirection.LTR,
    //         locale: LocaleCode.EN,
    //         name: LocaleName.ENGLISH,
    //         status: true,
    //         isDefault: true,
    //         flag: Flag.GB,
    //     },
    //     {
    //         direction: LocaleDirection.RTL,
    //         locale: LocaleCode.FA,
    //         name: LocaleName.PERSIAN,
    //         status: true,
    //         isDefault: false,
    //         flag: Flag.IR,
    //     },
    //     {
    //         direction: LocaleDirection.RTL,
    //         locale: LocaleCode.DA,
    //         name: LocaleName.DARI,
    //         status: true,
    //         isDefault: false,
    //         flag: Flag.AF,
    //     },
    // ]

    const locales: LanguagesResultType[] | undefined = data?.result

    const getLocaleByCode = (code: string): LanguagesResultType | undefined => {
        return locales?.find((loc) => loc.localeCode === code)
    }

    const getSavedLocale = (): LocaleCode | null => {
        return Cookies.get(LOCALE_COOKIE_NAME) as LocaleCode | null
    }

    return {
        locales,
        locale: getLocaleByCode(localeCode as LocaleCode),
        getSavedLocale,
    }
}

export default useLocale
