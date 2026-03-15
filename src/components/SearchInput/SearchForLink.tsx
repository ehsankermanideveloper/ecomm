'use client'

import { type ComponentProps, type FC } from 'react'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import HighlightedSearchTerm from './HighlightedSearchTerm'

export type SearchForLinkProps = {
    searchKey: string
    href: ComponentProps<typeof Link>['href']
    onNavigate?: () => void
    className?: string
}

const SearchForLink: FC<SearchForLinkProps> = ({
    searchKey,
    href,
    onNavigate,
    className = '',
}) => {
    const t = useTranslations()

    return (
        <Link
            href={href}
            onClick={onNavigate}
            className={`cursor-pointer rounded-lg px-3 py-2 transition-all hover:bg-gray-50 ${className}`.trim()}
        >
            <p className="text-sm">
                {t('search-for')}{' '}
                <HighlightedSearchTerm term={searchKey} />
            </p>
        </Link>
    )
}

export default SearchForLink
