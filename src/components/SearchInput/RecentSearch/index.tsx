import Image from 'next/image'

import { Button } from '@/components/ui/button'
import useSearchAutocomplete from '@/queries/search/useSearchAutocomplete'
import useSearchDeleteHistory from '@/queries/search/useSearchDeleteHistory'
import { Loader } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCallback } from 'react'

type RecentSearchType = {
    keyword: string
    selectRecentSearch?: () => void
}

export default function RecentSearch({
    keyword,
    selectRecentSearch,
}: RecentSearchType) {
    const { mutateAsync, isPending } = useSearchDeleteHistory()
    const { refetch } = useSearchAutocomplete()

    const t = useTranslations()

    const handleDelete = useCallback(() => {
        if (keyword) {
            mutateAsync(keyword).then(async (res) => {
                if (res.success) {
                    await refetch()
                }
            })
        }
    }, [keyword])

    return (
        <div className="flex flex-row items-center justify-between rounded-xl text-base font-normal">
            <span
                className="flex cursor-pointer flex-row items-center gap-2"
                onClick={selectRecentSearch}
            >
                 <Image
                   loading="lazy"
                    alt="time"
                    width={14}
                    priority={false}
                    height={14}
                    className="h-[0.875rem] w-[0.875rem]"
                    src={'/icons/time.svg'}
                />
                {keyword}
            </span>
            <Button type="button" onClick={handleDelete} variant="ghost">
                {isPending ? <Loader /> : t('remove')}
            </Button>
        </div>
    )
}
