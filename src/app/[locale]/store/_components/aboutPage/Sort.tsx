'use client'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { useRouter } from '@/navigation'
import { EnumFilterNames, useFilters } from '@/queries/fitlers'
import { useLocale, useTranslations } from 'next-intl'
import { useParams, useSearchParams } from 'next/navigation'

export default function SortComment() {
    const t = useTranslations()
    const locale = useLocale()
    const router = useRouter()
    const routeParams = useParams()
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
                    const params = new URLSearchParams(search.toString())
                    params.set('sort', value)
                    const storeSlug = routeParams.storeSlug
                    const href = {
                        pathname: '/store/[storeSlug]' as const,
                        params: { storeSlug: String(storeSlug) },
                        query: Object.fromEntries(params.entries()),
                    }
                    router.push(href, {
                        scroll: false,
                    })
                }}
                value={sort ?? '50'}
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
