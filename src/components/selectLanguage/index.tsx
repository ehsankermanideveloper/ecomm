'use client'

import { defaultLocale } from '@/config'
import useLocale, { LocaleCode } from '@/hooks/useLocale'
import { cn } from '@/lib/utils'
import { usePathname, useRouter } from '@/navigation'
import { ArrowLeft2, Global } from 'iconsax-react'
import { useEffect, useState, useTransition, type FC } from 'react'

import Image from '@/components/image'
import useDir from '@/hooks/useDir'
import useUserData from '@/queries/user/useUserData'
import { useParams, useSearchParams } from 'next/navigation'
import ResponsiveModal from '../modals/responsive-modal'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
} from '../ui/select'
import { useTranslations } from 'next-intl'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'
import { Label } from '../ui/label'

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
    const t = useTranslations()
    const { replace } = useRouter()
    const pathname = usePathname()
    const params = useParams()
    const searchParams = useSearchParams()
    const { user, changeLanguage, refetch } = useUserData()
    const [selectedLanguage, setSelectedLanguage] = useState<LocaleCode | null>(
        null
    )
    const [isLocalePending, startLocaleTransition] = useTransition()
    const isChangingLanguage = changeLanguage.isPending || isLocalePending

    const handleChangeLocale = async (thisLocale: LocaleCode) => {
        if (thisLocale)
            startLocaleTransition(() => {
                const queryString = searchParams.toString()
                const hrefWithQuery = queryString
                    ? `${pathname}?${queryString}`
                    : pathname

                replace(hrefWithQuery as any, { locale: thisLocale })
            })
    }
    const handleChange = (language: LocaleCode) => {
        if (isChangingLanguage) return
        setSelectedLanguage(language)

        if (user?.user?.defaultLanguage) {
            if (user?.user?.defaultLanguage !== language) {
                changeLanguage.mutate(language, {
                    onSuccess: ({ success }) => {
                        if (success) {
                            // handleChangeLocale(language)
                            refetch()
                        }
                    },
                    onSettled: () => {
                        setSelectedLanguage(null)
                    },
                })
            } else {
                setSelectedLanguage(null)
            }
        } else if (language !== locale?.localeCode) {
            handleChangeLocale(language)
        } else {
            setSelectedLanguage(null)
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
                    modalName={t('select-language')}
                >
                    <RadioGroup
                        value={locale?.localeCode}
                        onValueChange={handleChange}
                        className="grid grid-cols-1 gap-4"
                        dir={dir}
                    >
                        {locales?.map((language) => (
                            <Label
                                key={language?.localeCode}
                                className="flex w-full cursor-pointer items-center justify-between"
                            >
                                <div className="flex flex-col items-start text-start text-sm">
                                    {/*  <Image
                   loading="lazy"
                                        height={20}
                                        width={20}
                                        unoptimized
                                        src={language?.flagUrl as string}
                                        alt={language?.localeName || ''}
                                    /> */}
                                    <span className="font-medium text-grayscale-950">
                                        {language?.localeCode === 'fa-AF' &&
                                            'Dari'}
                                        {language?.localeCode === 'en' &&
                                            'English'}
                                        {language?.localeCode === 'ps' &&
                                            'Pashto'}
                                    </span>
                                    <span id="language-text !text-grayscale-700 font-medium">
                                        {language?.localeName}
                                    </span>
                                </div>
                                <RadioGroupItem
                                    value={language?.localeCode}
                                    id={`lang-radio-${language?.localeCode}`}
                                    disabled={isChangingLanguage}
                                />
                                {isChangingLanguage &&
                                    selectedLanguage ===
                                        language?.localeCode && (
                                        <span
                                            className="size-4 animate-spin rounded-full border-2 border-grayscale-300 border-t-grayscale-900"
                                            aria-label="loading"
                                        />
                                    )}
                            </Label>
                        ))}
                    </RadioGroup>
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
                disabled={isChangingLanguage}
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
                            loading="lazy"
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
                    {isChangingLanguage && (
                        <span
                            className="size-4 animate-spin rounded-full border-2 border-grayscale-300 border-t-grayscale-900"
                            aria-label="loading"
                        />
                    )}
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
                                        loading="lazy"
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
