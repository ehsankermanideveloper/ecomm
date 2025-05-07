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
import useUserData from '@/queries/user/useUserData'

interface SelectLanguageProps {
    variant?: 'secondary' | 'primary'
}

const SelectLanguage: FC<SelectLanguageProps> = ({ variant = 'primary' }) => {
    // console.log('hello')
    const { locales, locale } = useLocale()
    const { replace } = useRouter()
    const pathname = usePathname()
    const params = useParams()
    const { user, changeLanguage } = useUserData()

    const handleChangeLocale = async (thisLocale: LocaleCode) => {
        if (thisLocale)
            startTransition(() => {
                replace(
                    // @ts-expect-error
                    { pathname: pathname + window.location.search, params },
                    { locale: thisLocale }
                )
            })
    }
    const handleChange = (language: LocaleCode) => {
        if (
            user?.user?.defaultLanguage &&
            user?.user?.defaultLanguage !== language
        ) {
            changeLanguage.mutate(language)
        } else if (language !== locale?.localeCode) {
            handleChangeLocale(language)
        } else return
    }

    useEffect(() => {
        if (
            user?.user?.defaultLanguage &&
            user?.user?.defaultLanguage !== locale?.localeCode
        )
            handleChangeLocale(user.user.defaultLanguage)
    }, [user?.user?.defaultLanguage])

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
                onValueChange={handleChange}
            >
                <SelectTrigger
                    className={cn(
                        'flex w-max items-center gap-2 bg-transparent focus:border-none focus:outline-none',
                        variant === 'secondary' && 'border-none'
                    )}
                >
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
                </SelectTrigger>

                <SelectContent className="z-[61]">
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
                                    <span id="language-text">
                                        {language?.localeName}
                                    </span>
                                </div>
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
        </>
    )
}
export default SelectLanguage
