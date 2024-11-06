import type { FC } from 'react'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../ui/select'
import useLocale from '@/hooks/useLocale'

interface SelectLanguageProps {}

const SelectLanguage: FC<SelectLanguageProps> = ({}) => {
    const { locales, changeLocale } = useLocale()

    return (
        <Select defaultValue="en" onValueChange={changeLocale}>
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
                            <div className="flex flex-row items-center gap-1">
                                <img
                                    src={`https://flagsapi.com/${language?.flag}/flat/24.png`}
                                />
                                {language?.name}
                            </div>
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
export default SelectLanguage
