'use client'

import { defaultLocale } from '@/config'
import useLocale, { LocaleCode } from '@/hooks/useLocale'
import { cn } from '@/lib/utils'
import { usePathname, useRouter } from '@/navigation'
import { Global } from 'iconsax-react'
import { useParams } from 'next/navigation'
import { startTransition, useEffect, type FC } from 'react'

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
} from '../ui/select'
import Cookies from 'js-cookie'

interface SelectLanguageProps {
    variant?: 'secondary' | 'primary'
}

const SelectLanguage: FC<SelectLanguageProps> = ({ variant = 'primary' }) => {
    const { locales, locale } = useLocale()
    const { replace } = useRouter()
    const pathname = usePathname()
    const params = useParams()

    const handleChangeLocale = async (locale: LocaleCode) => {
        startTransition(() => {
            Cookies.set('NEXT_LOCALE', locale)
            replace(
                // @ts-expect-error
                { pathname: pathname + window.location.search, params },
                { locale }
            )
        })
    }

    useEffect(() => {
        if (locale) {
            document.documentElement.lang = locale?.localeCode || defaultLocale
            document.documentElement.dir = locale?.direction || 'ltr'
        }
    }, [locale])

    return (
        <>
            <Select
                defaultValue={defaultLocale}
                value={locale?.localeCode}
                onValueChange={handleChangeLocale}
            >
                <SelectTrigger
                    className={cn(
                        'w-max gap-1 bg-transparent focus:border-none focus:outline-none',
                        variant === 'secondary' && 'border-none'
                    )}
                >
                    <button type="button" className="flex items-center gap-2">
                        {variant === 'primary' && (
                            <img
                                src={`https://flagsapi.com/${locale?.countryCode}/flat/24.png`}
                                alt=""
                            />
                        )}

                        {variant === 'secondary' && (
                            <Global variant="Outline" size={20} />
                        )}

                        {locale?.localeName}
                    </button>
                </SelectTrigger>
                <SelectContent className="z-[99]">
                    <SelectGroup>
                        {locales?.map((language) => (
                            <SelectItem
                                key={language?.localeCode}
                                value={language?.localeCode}
                            >
                                <div className="flex items-center gap-1">
                                    <img
                                        src={`https://flagsapi.com/${language?.countryCode}/flat/24.png`}
                                        alt=""
                                    />
                                    {language?.localeName}
                                </div>
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Select>
                <SelectContent>
                    {locales?.map((language) => (
                        <SelectItem
                            key={language?.localeCode}
                            value={language?.localeCode}
                        >
                            <div className="flex items-center gap-1">
                                <img
                                    src={`https://flagsapi.com/${language?.countryCode}/flat/24.png`}
                                    alt=""
                                />
                                {language?.localeName}
                            </div>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </>
    )
}
export default SelectLanguage
