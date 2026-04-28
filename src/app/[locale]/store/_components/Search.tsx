'use client'
import SearchInput from '@/components/form/SearchInput/SearchInput'
import useQueryParamsNoReload from '@/hooks/useQueryParams'
import { cn } from '@/lib/utils'
import { Add } from 'iconsax-react'
import { ChangeEvent } from 'react'

interface ISearch {
    className?: string
    queryName: string
}

export default function Search({ className, queryName }: ISearch) {
    const { setParam, param, clear } = useQueryParamsNoReload()

    const searchValue = param(queryName) ?? ''

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const search = { name: queryName, value: e.currentTarget.value }
        if (search.value) setParam([search])
        else clear(queryName)
    }

    return (
        <div className={cn('relative inline-block', className)}>
            <SearchInput
                className="w-[320px] border bg-transparent"
                value={searchValue}
                onChange={handleChange}
                placeholder="جستجو در تمام آیتم‌ها ..."
            />
            {searchValue && (
                <button
                    type="button"
                    onClick={() => clear(queryName)}
                    className="absolute end-3 top-5 z-10 -translate-y-1/2"
                >
                    <Add size={24} className="rotate-45" />
                </button>
            )}
        </div>
    )
}
