'use client'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import useQueryParamsNoReload from '@/hooks/useQueryParams'
import { EnumFilterNames, useFilters } from '@/queries/fitlers'
import { useLocale, useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'

export default function SortComment() {
    const t = useTranslations()
    const locale = useLocale()
    const { setParam } = useQueryParamsNoReload()
    const search = useSearchParams()
    const sort = search.get('sort')

    const { data: filters } = useFilters({
        filterName: EnumFilterNames.REVIEW_LIST,
    })

    return (
        <div className="flex items-center gap-2">
            <span>{t('sortBy')}:</span>
            <Select
                dir={locale === 'en' ? 'ltr' : 'rtl'}
                onValueChange={(value) => {
                    setParam([{ name: 'sort', value }])
                }}
                value={sort ?? '40'}
            >
                <SelectTrigger className="w-40">
                    <SelectValue placeholder={t('select')} />
                </SelectTrigger>
                <SelectContent>
                    {filters?.result?.sorts?.map((sort) => (
                        <SelectItem
                            key={sort.value}
                            value={sort.value.toString()}
                        >
                            {sort.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}
