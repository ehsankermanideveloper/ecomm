'use client'
import useLocale, { LocaleCode } from '@/hooks/useLocale'
import { usePathname } from '@/navigation'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, type FC } from 'react'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../ui/select'

interface SelectLanguageProps {}

const SelectLanguage: FC<SelectLanguageProps> = ({}) => {
    const { locales, locale } = useLocale()
    const { push } = useRouter()
    const pathname = usePathname()

    const handleChangeLocale = async (locale: LocaleCode) => {
        push(`/${locale}/${pathname}`)
    }

    useEffect(() => {
        document.documentElement.lang = locale?.localeCode ?? 'en'
        document.documentElement.dir = locale?.direction ?? 'ltr'
    }, [locale])

    return (
        <Select
            defaultValue="en"
            value={locale?.localeCode}
            onValueChange={handleChangeLocale}
        >
            <SelectTrigger className="w-max gap-1 bg-transparent focus:border-none focus:outline-none">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {locales?.map((language) => (
                        <SelectItem
                            key={language?.localeCode}
                            value={language?.localeCode}
                            className="flex flex-row"
                        >
                            <Link href={`/${language?.localeCode}`}>
                                <div className="flex items-center gap-1">
                                    <img
                                        src={`https://flagsapi.com/${language?.countryCode}/flat/24.png`}
                                        alt=""
                                    />
                                    {language?.localeName}
                                </div>
                            </Link>
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
export default SelectLanguage
