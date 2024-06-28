import type { FC } from 'react'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '../ui/select'

interface SelectLanguageProps {}

const SelectLanguage: FC<SelectLanguageProps> = ({}) => {
    const lang = [
        { locale: 'en', flag: 'GB', title: 'English' },
        { locale: 'fa', flag: 'IR', title: 'Persian' },
    ]

    return (
        <Select defaultValue="en">
            <SelectTrigger className="w-max gap-1 bg-transparent focus:outline-none focus:border-none">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {lang.map((language) => (
                        <SelectItem
                            key={language.locale}
                            value={language?.locale}
                            className="flex flex-row"
                        >
                            <div className="flex flex-row items-center gap-1">
                                <img
                                    src={`https://flagsapi.com/${language?.flag}/flat/24.png`}
                                />
                                {language?.title}
                            </div>
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
export default SelectLanguage
