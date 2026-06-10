'use client'

import useLocale from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { ArrowRight, CloseCircle, SearchNormal1 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

interface DashboardMobileHeaderProps {
    searchValue: string
    onSearchChange: (value: string) => void
    clearSearch: () => void
    title?: string
    searchPlaceholder?: string
    showSearchIcon?: boolean
    showBackButton?: boolean
}

export default function DashboardMobileHeader({
    searchValue,
    onSearchChange,
    clearSearch,
    title,
    searchPlaceholder,
    showSearchIcon = true,
    showBackButton = true,
}: DashboardMobileHeaderProps) {
    const {locale}=useLocale()
    const router = useRouter()
    const t = useTranslations()
    const [showSearch, setShowSearch] = useState(false)
    const isSearchVisible = showSearchIcon && showSearch

    useEffect(() => {
        if (!showSearchIcon) {
            setShowSearch(false)
        }
    }, [showSearchIcon])

    const handleBack = () => {
        router.back()
    }

    const toggleSearch = () => {
        setShowSearch(!showSearch)
        if (showSearch) {
            clearSearch()
        }
    }

    return (
        <div className={`flex w-full flex-col ${isSearchVisible ? 'gap-3' : ''}`}>
            <div className="flex w-full items-center justify-between gap-2">
                {showBackButton ? (
                    <button onClick={handleBack} aria-label="Go back" type="button">
                        <ArrowRight className={cn("text-grayscale-950", locale?.direction === 'ltr' && 'rotate-180')} size={20} />
                    </button>
                ) : (
                    <div className="w-5" />
                )}
                <h3 className="text-lg font-bold text-grayscale-950">
                    {title ?? t('order-history')}
                </h3>
                {showSearchIcon ? (
                    <button
                        onClick={toggleSearch}
                        aria-label="Toggle search"
                        type="button"
                    >
                        {isSearchVisible ? (
                            <CloseCircle
                                className="text-grayscale-950"
                                size={20}
                            />
                        ) : (
                            <SearchNormal1
                                className="text-grayscale-950"
                                size={20}
                            />
                        )}
                    </button>
                ) : (
                    <div className="w-5" />
                )}
            </div>

            {isSearchVisible && (
                <div className="flex w-full items-center gap-2 rounded-[0.5rem] bg-grayscale-50 px-3 py-1.5">
                    <SearchNormal1 className="text-grayscale-500" size={16} />
                    <input
                        className="h-8 w-full truncate bg-transparent text-sm placeholder:text-xs focus:outline-none"
                        placeholder={
                            searchPlaceholder ?? t('order-search-placeholder')
                        }
                        value={searchValue}
                        onChange={(e) => onSearchChange(e.target.value)}
                        autoFocus
                    />
                    {searchValue && (
                        <button
                            onClick={clearSearch}
                            className="text-grayscale-500 hover:text-grayscale-700"
                            type="button"
                        >
                            <CloseCircle size={14} />
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}
