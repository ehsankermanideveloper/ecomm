'use client'

import { defaultLocale } from '@/config'
import useLocale, { LocaleCode } from '@/hooks/useLocale'
import { cn } from '@/lib/utils'
import { usePathname, useRouter } from '@/navigation'
import { ArrowLeft2, Global } from 'iconsax-react'
import { startTransition, useEffect, type FC } from 'react'

import Image from '@/components/image'
import useDir from '@/hooks/useDir'
import useUserData from '@/queries/user/useUserData'
import { useParams } from 'next/navigation'
import ResponsiveModal from '../modals/responsive-modal'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
} from '../ui/select'

interface SelectLanguageProps {
    variant?: 'secondary' | 'primary' | 'tertiary'
    className?: string
    isFlag?: boolean
}

const SelectLanguage: FC<SelectLanguageProps> = ({
    variant = 'primary',
    className,
    isFlag = true,
}) => {
    const { locales, locale } = useLocale()
    const dir = useDir()
    const { replace } = useRouter()
    const pathname = usePathname()
    const params = useParams()
    const { user, changeLanguage, refetch } = useUserData()

    const handleChangeLocale = async (thisLocale: LocaleCode) => {
        if (thisLocale)
            startTransition(() => {
                replace({ pathname, params } as any, { locale: thisLocale })
            })
    }
    const handleChange = (language: LocaleCode) => {
        if (user?.user?.defaultLanguage) {
            if (user?.user?.defaultLanguage !== language) {
                changeLanguage.mutate(language, {
                    onSuccess: ({ success }) => {
                        if (success) {
                            refetch()
                            // handleChangeLocale(language)
                        }
                    },
                })
            }
        } else if (language !== locale?.localeCode) {
            handleChangeLocale(language)
        }
    }

    useEffect(() => {
        if (user?.user?.defaultLanguage)
            if (user?.user?.defaultLanguage !== locale?.localeCode)
                handleChangeLocale(user.user.defaultLanguage)
    }, [user?.user?.defaultLanguage])

    useEffect(() => {
        if (locale) {
            document.documentElement.lang = locale?.localeCode || defaultLocale
            document.documentElement.dir = locale?.direction || 'ltr'
        }
    }, [locale])

    if (variant === 'tertiary') {
        return (
            <div className="flex w-full items-center justify-between text-grayscale-950">
                <span className="text-sm text-grayscale-950">
                    {locale?.localeName}
                </span>
                <ResponsiveModal
                    trigger={
                        <button type="button">
                            <ArrowLeft2
                                variant="Outline"
                                size={18}
                                className="ltr:rotate-180 rtl:rotate-0"
                            />
                        </button>
                    }
                    modalName={locale?.localeName}
                >
                    <div className="grid grid-cols-1 gap-2">
                        {locales?.map((language) => (
                            <div key={language?.localeCode}>
                                <button
                                    type="button"
                                    onClick={() =>
                                        handleChange(
                                            language?.localeCode as LocaleCode
                                        )
                                    }
                                    className="flex items-center gap-1"
                                >
                                    <Image
                                        height={20}
                                        width={20}
                                        unoptimized
                                        src={language?.flagUrl as string}
                                        alt=""
                                    />
                                    <span id="language-text">
                                        {language?.localeName}
                                    </span>
                                </button>
                            </div>
                        ))}
                    </div>
                </ResponsiveModal>
            </div>
        )
    }

    return (
        <>
            <Select
                defaultValue={defaultLocale}
                value={locale?.localeCode}
                dir={dir}
                onValueChange={handleChange}
            >
                <SelectTrigger
                    className={cn(
                        'flex w-max items-center gap-2 bg-transparent focus:border-none focus:outline-none',
                        variant === 'secondary' && 'border-none',
                        className
                    )}
                >
                    {isFlag && variant === 'primary' && (
                        <Image
                            width={20}
                            height={20}
                            unoptimized
                            src={locale?.flagUrl as string}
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
                                    <Image
                                        height={20}
                                        width={20}
                                        unoptimized
                                        src={language?.flagUrl as string}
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
