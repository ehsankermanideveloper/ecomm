'use client'
const defaultLocale = process.env.NEXT_PUBLIC_DEFAULT_LOCALE

import useLocale, { LocaleCode } from '@/hooks/useLocale'
import { usePathname } from '@/navigation'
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
import { Global } from 'iconsax-react'
import { cn } from '@/lib/utils'

interface SelectLanguageProps {
    variant?: 'footer' | 'default'
}

const SelectLanguage: FC<SelectLanguageProps> = ({ variant = 'default' }) => {
    const { locales, locale } = useLocale()
    const { push } = useRouter()
    const pathname = usePathname()

    const handleChangeLocale = async (locale: LocaleCode) => {
        push(`/${locale}/${pathname}`)
    }

    useEffect(() => {
        document.documentElement.lang =
            locale?.localeCode ?? defaultLocale ?? 'fa-Af'
        document.documentElement.dir = locale?.direction ?? 'ltr'
    }, [locale])

    return (
        <>
            <Select
                defaultValue="en"
                value={locale?.localeCode}
                onValueChange={handleChangeLocale}
            >
                <SelectTrigger
                    className={cn(
                        'w-max gap-1 bg-transparent focus:border-none focus:outline-none',
                        variant === 'footer' && 'border-none'
                    )}
                >
                    <button type="button" className="flex items-center gap-2">
                        {variant === 'default' && (
                            <img
                                src={`https://flagsapi.com/${locale?.countryCode}/flat/24.png`}
                                alt=""
                            />
                        )}

                        {variant === 'footer' && (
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
