'use client'

import SearchInput from '@/components/form/SearchInput/SearchInput'
import { cn } from '@/lib/utils'
import { Add } from 'iconsax-react'
import { ChangeEvent, useEffect, useState } from 'react'
import { useDebounceValue } from 'usehooks-ts'
import { useRouter, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'

interface ISearch {
    className?: string
    queryName: string
}

export default function Search({ className, queryName }: ISearch) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const t = useTranslations()
    const initialValue = searchParams.get(queryName) ?? ''

    const [value, setValue] = useState(initialValue)
    const [debouncedValue] = useDebounceValue(value, 500)

    // sync URL -> input (when back/forward navigation happens)
    useEffect(() => {
        setValue(initialValue)
    }, [initialValue])

    // debounce -> URL
    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString())

        if (debouncedValue) {
            params.set(queryName, debouncedValue)
        } else {
            params.delete(queryName)
        }

        router.replace(`?${params.toString()}`, { scroll: false })
    }, [debouncedValue])

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setValue(e.currentTarget.value)
    }

    const clear = () => {
        setValue('')
    }

    return (
        <div className={cn('relative inline-block', className)}>
            <SearchInput
                className="w-[320px] border bg-transparent"
                value={value}
                onChange={handleChange}
                placeholder={t('search-placeholder-store')}
            />

            {value && (
                <button
                    type="button"
                    onClick={clear}
                    className="absolute end-3 top-5 z-10 -translate-y-1/2"
                >
                    <Add size={24} className="rotate-45" />
                </button>
            )}
        </div>
    )
}
