'use client'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import useLocale from '@/hooks/useLocale'
import { SortOptionItem } from '@/queries/productList/getProductList'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'

interface SortByProps {
    sortOptions?: SortOptionItem[]
    value?: string
    onSelect?: (value: string) => void
}

const SortBy: FC<SortByProps> = ({ value, sortOptions, onSelect }) => {
    const { locale } = useLocale()
    const t = useTranslations()
    return (
        <div className="flex min-w-[16.875rem] flex-row items-center justify-start gap-4">
            <span className="text-sm font-medium text-[#000] lg:text-base">
                {t('sortBy')}:
            </span>

            <Select
                dir={locale?.direction}
                value={String(value)}
                onValueChange={onSelect}
            >
                <SelectTrigger className="w-[11.25rem]">
                    <SelectValue placeholder={t('sortBy')} />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {sortOptions?.map((item) => (
                            <SelectItem value={String(item?.id)}>
                                {item?.name}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    )
}
export default SortBy
