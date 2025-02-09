import Image from '@/components/image'
import { Button } from '@/components/ui/button'
import useSearchDeleteHistory from '@/queries/search/useSearchDeleteHistory'
import { useQueryClient } from '@tanstack/react-query'
import { Loader } from 'lucide-react'
import { useTranslations } from 'next-intl'
import React, { useEffect, useState } from 'react'

type RecentSearchType = {
    keyword: string
    selectRecentSearch?: () => void
}

export default function RecentSearch({
    keyword,
    selectRecentSearch,
}: RecentSearchType) {
    const queryClient = useQueryClient()
    const { mutateAsync, isPending } = useSearchDeleteHistory()

    const t = useTranslations('header.search')

    const [deleteKey, setDeleteKey] = useState<string | null>()

    useEffect(() => {
        if (deleteKey) {
            mutateAsync(deleteKey).then((res) => {
                if (res.success) {
                    queryClient.refetchQueries({
                        queryKey: ['search-autocomplete', {}],
                    })
                }
            })
        }
    }, [deleteKey])

    return (
        <div className="flex flex-row items-center justify-between rounded-xl text-base font-normal">
            <span
                className="flex cursor-pointer flex-row items-center gap-2"
                onClick={selectRecentSearch}
            >
                <Image
                    alt="time"
                    width={14}
                    priority={false}
                    height={14}
                    className="h-[0.875rem] w-[0.875rem]"
                    src={'/icons/time.svg'}
                />
                {keyword}
            </span>
            <Button onClick={(e) => setDeleteKey(keyword)} variant="ghost">
                {isPending ? <Loader /> : t('remove')}
            </Button>
        </div>
    )
}
