import useLocale, { LocaleCode } from '@/hooks/useLocale'
import Link from 'next/link'
import { useEffect, type FC } from 'react'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../ui/select'
import { useRouter } from 'next/navigation'
import { usePathname } from '@/navigation'

interface SelectLanguageProps {}

const SelectLanguage: FC<SelectLanguageProps> = ({}) => {
    const { locales, locale } = useLocale()
    const { push } = useRouter()
    const pathname = usePathname()

    const handleChangeLocale = async (locale: LocaleCode) => {
        push(`/${locale}/${pathname}`)
        document.documentElement.lang = locale
    }

    return (
        <Select
            defaultValue="en"
            value={locale.locale}
            onValueChange={handleChangeLocale}
        >
            <SelectTrigger className="w-max gap-1 bg-transparent focus:border-none focus:outline-none">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {locales?.map((language) => (
                        <SelectItem
                            key={language.locale}
                            value={language?.locale}
                            className="flex flex-row"
                        >
                            <Link href={`/${language.locale}`}>
                                <div className="flex flex-row items-center gap-1">
                                    <img
                                        src={`https://flagsapi.com/${language?.flag}/flat/24.png`}
                                        alt=""
                                    />
                                    {language?.name}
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
